#!/usr/bin/env python3
"""
Frequent itemsets and product recommendations from order data.

Loads Instacart data (orders, products, order_products__prior) or uses
built-in demo dataset. Builds co-occurrence matrix, computes support/lift,
provides get_recommendations(item_name, top_n).

Run from project root: python -m src.recs.frequent_itemsets
"""

import json
import sys
from pathlib import Path
from collections import Counter

import pandas as pd

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

DATA_DIR = PROJECT_ROOT / "data"

# ---------------------------------------------------------------------------
# Built-in demo dataset (used when Instacart files not found)
# ---------------------------------------------------------------------------
DEMO_PRODUCTS = [
    {"product_id": 1, "product_name": "Bananas"},
    {"product_id": 2, "product_name": "Whole Milk"},
    {"product_id": 3, "product_name": "Bread"},
    {"product_id": 4, "product_name": "Organic Eggs"},
    {"product_id": 5, "product_name": "Chicken Breast"},
    {"product_id": 6, "product_name": "Strawberries"},
    {"product_id": 7, "product_name": "Butter"},
    {"product_id": 8, "product_name": "Greek Yogurt"},
    {"product_id": 9, "product_name": "Avocado"},
    {"product_id": 10, "product_name": "Baby Spinach"},
    {"product_id": 11, "product_name": "Almond Milk"},
    {"product_id": 12, "product_name": "Rice"},
    {"product_id": 13, "product_name": "Broccoli"},
    {"product_id": 14, "product_name": "Cheese"},
    {"product_id": 15, "product_name": "Tomatoes"},
    {"product_id": 16, "product_name": "Olive Oil"},
    {"product_id": 17, "product_name": "Pasta"},
    {"product_id": 18, "product_name": "Coffee"},
    {"product_id": 19, "product_name": "Peanut Butter"},
    {"product_id": 20, "product_name": "Honey"},
]

# order_id -> [product_ids] (co-occurrences)
DEMO_ORDERS = {
    1: [1, 2, 3, 6, 9],
    2: [2, 3, 4, 7, 14],
    3: [1, 6, 9, 10, 11],
    4: [4, 3, 7, 15, 16],
    5: [5, 12, 13, 16, 17],
    6: [1, 2, 8, 9, 10],
    7: [2, 3, 7, 14, 18],
    8: [1, 6, 10, 19, 20],
    9: [3, 4, 7, 15, 14],
    10: [5, 12, 13, 16, 15],
    11: [1, 2, 6, 9, 11],
    12: [2, 4, 8, 14, 18],
    13: [1, 3, 6, 10, 19],
    14: [4, 7, 14, 15, 16],
    15: [5, 12, 13, 17, 16],
    16: [1, 2, 9, 10, 20],
    17: [2, 3, 4, 7, 8],
    18: [1, 6, 9, 11, 19],
    19: [3, 4, 14, 15, 18],
    20: [5, 12, 16, 17, 15],
    21: [1, 2, 6, 8, 9],
    22: [2, 4, 7, 14, 18],
    23: [1, 3, 10, 19, 20],
    24: [4, 7, 15, 16, 14],
    25: [5, 13, 16, 17, 12],
    26: [1, 2, 6, 9, 11],
    27: [2, 3, 8, 14, 18],
    28: [1, 6, 10, 19, 20],
    29: [3, 4, 7, 15, 16],
    30: [5, 12, 13, 17, 16],
}

# ---------------------------------------------------------------------------
# Data loading
# ---------------------------------------------------------------------------


def load_instacart_data() -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame] | None:
    """
    Load Instacart data from data/ folder.
    Returns (orders, products, order_products) or None if files not found.
    """
    orders_path = DATA_DIR / "orders.csv"
    products_path = DATA_DIR / "products.csv"
    order_products_path = DATA_DIR / "order_products__prior.csv"

    if not all(p.exists() for p in [orders_path, products_path, order_products_path]):
        return None

    orders = pd.read_csv(orders_path)
    products = pd.read_csv(products_path)
    order_products = pd.read_csv(order_products_path)
    # Ensure required columns exist
    if "order_id" not in order_products.columns or "product_id" not in order_products.columns:
        return None
    return orders, products, order_products


def load_demo_data() -> tuple[pd.DataFrame, dict[int, list[int]]]:
    """Load built-in demo products and orders."""
    products_df = pd.DataFrame(DEMO_PRODUCTS)
    return products_df, DEMO_ORDERS


# ---------------------------------------------------------------------------
# Co-occurrence and recommendations
# ---------------------------------------------------------------------------

# Module-level cache
_product_names: dict[int, str] = {}
_pair_counts: Counter = Counter()
_item_counts: Counter = Counter()
_total_orders: int = 0


def build_cooccurrence(
    products_df: pd.DataFrame,
    order_products: pd.DataFrame | dict,
    orders_df: pd.DataFrame | None = None,  # Unused for Instacart; kept for API compatibility
) -> None:
    """
    Build co-occurrence matrix from order-product data.
    Updates module-level _pair_counts, _item_counts, _total_orders.
    """
    global _product_names, _pair_counts, _item_counts, _total_orders
    _pair_counts = Counter()
    _item_counts = Counter()
    _total_orders = 0

    # Build product_id -> name map
    if "product_name" in products_df.columns:
        _product_names = dict(zip(products_df["product_id"], products_df["product_name"]))
    elif "product" in products_df.columns:
        _product_names = dict(zip(products_df["product_id"], products_df["product"]))
    else:
        _product_names = {r["product_id"]: str(r["product_id"]) for _, r in products_df.iterrows()}

    if isinstance(order_products, dict):
        # Demo format: {order_id: [product_ids]}
        for order_id, product_ids in order_products.items():
            _total_orders += 1
            for pid in product_ids:
                _item_counts[pid] += 1
            for i, a in enumerate(product_ids):
                for b in product_ids[i + 1 :]:
                    _pair_counts[(min(a, b), max(a, b))] += 1
    else:
        # Instacart format: order_products has order_id, product_id
        order_groups = order_products.groupby("order_id")["product_id"].apply(list)
        _total_orders = len(order_groups)
        for product_ids in order_groups:
            for pid in product_ids:
                _item_counts[pid] += 1
            for i, a in enumerate(product_ids):
                for b in product_ids[i + 1 :]:
                    _pair_counts[(min(a, b), max(a, b))] += 1


def get_recommendations(item_name: str, top_n: int = 10) -> list[dict]:
    """
    Get product recommendations for a given item based on co-occurrence.

    Args:
        item_name: Product name (case-insensitive, partial match).
        top_n: Number of recommendations to return.

    Returns:
        List of dicts: [{name, confidence, count}, ...]
    """
    item_lower = item_name.strip().lower()
    # Find product_id by name
    pid = None
    for prod_id, name in _product_names.items():
        if item_lower in str(name).lower():
            pid = prod_id
            break

    if pid is None:
        return []

    recs = []
    for (a, b), count in _pair_counts.items():
        other = b if a == pid else (a if b == pid else None)
        if other is None:
            continue
        support_pair = count / max(1, _total_orders)
        support_a = _item_counts[a] / max(1, _total_orders)
        support_b = _item_counts[b] / max(1, _total_orders)
        lift = support_pair / max(1e-9, support_a * support_b)
        confidence = count / max(1, _item_counts[pid])
        recs.append(
            {
                "name": _product_names.get(other, str(other)),
                "confidence": round(min(1.0, confidence), 2),
                "count": count,
                "lift": round(lift, 2),
            }
        )

    recs.sort(key=lambda x: (-x["confidence"], -x["count"]))
    return [{"name": r["name"], "confidence": r["confidence"], "count": r["count"]} for r in recs[:top_n]]


def get_top_pairs(limit: int = 50) -> list[dict]:
    """Get top co-occurrence pairs by count for saving to JSON."""
    pairs = []
    for (a, b), count in _pair_counts.most_common(limit):
        pairs.append(
            {
                "product_a": _product_names.get(a, str(a)),
                "product_b": _product_names.get(b, str(b)),
                "count": count,
                "support": round(count / max(1, _total_orders), 4),
            }
        )
    return pairs


def main() -> None:
    """Load data, build co-occurrence, demonstrate recommendations, save JSON."""
    print("Loading data...")
    instacart = load_instacart_data()

    if instacart:
        orders_df, products_df, order_products_df = instacart
        build_cooccurrence(products_df, order_products_df)
        print("Using Instacart data")
    else:
        products_df, demo_orders = load_demo_data()
        build_cooccurrence(products_df, demo_orders)
        print("Using built-in demo data (Instacart files not found)")

    print(f"Total orders: {_total_orders}, Products: {len(_product_names)}")

    # Demonstrate with example items
    examples = ["Bananas", "Whole Milk", "Bread", "Chicken Breast"]
    for item in examples:
        recs = get_recommendations(item, top_n=5)
        print(f"\nRecommendations for '{item}':")
        for r in recs:
            print(f"  - {r['name']} (confidence: {r['confidence']}, count: {r['count']})")

    # Save top pairs to data/recommendations.json
    DATA_DIR.mkdir(exist_ok=True)
    out_path = DATA_DIR / "recommendations.json"
    top_pairs = get_top_pairs(limit=50)
    with open(out_path, "w") as f:
        json.dump({"top_pairs": top_pairs, "total_orders": _total_orders}, f, indent=2)
    print(f"\nSaved top co-occurrence pairs to {out_path}")


if __name__ == "__main__":
    main()
