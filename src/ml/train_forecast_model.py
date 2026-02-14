#!/usr/bin/env python3
"""
Train spending forecast model on Supermarket Sales data.

Loads CSV, creates features, trains Ridge and RandomForest models,
evaluates on validation set, saves best model and residual plot.

Run from project root: python -m src.ml.train_forecast_model
"""

import sys
from pathlib import Path

# Ensure project root is on path when run as module
PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import joblib
from sklearn.linear_model import Ridge
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score

RANDOM_SEED = 42
np.random.seed(RANDOM_SEED)


def load_data(data_dir: Path) -> pd.DataFrame:
    """
    Load Supermarket Sales CSV from data/supermarket_sales.csv or
    data/sample_supermarket.csv as fallback.
    """
    for filename in ["supermarket_sales.csv", "sample_supermarket.csv"]:
        path = data_dir / filename
        if path.exists():
            df = pd.read_csv(path)
            print(f"Loaded {path.name}: {len(df)} rows")
            return df
    raise FileNotFoundError(
        "No supermarket CSV found. Expected data/supermarket_sales.csv or data/sample_supermarket.csv"
    )


def prepare_features(df: pd.DataFrame) -> tuple[pd.DataFrame, pd.Series, dict]:
    """
    Parse dates, create features, encode categoricals.
    Returns (X, y, encoders_dict) for use in predict.py.
    """
    df = df.copy()

    # Parse date (format: 1/5/2019 or M/D/YYYY)
    try:
        df["Date"] = pd.to_datetime(df["Date"], format="mixed")
    except (ValueError, TypeError):
        df["Date"] = pd.to_datetime(df["Date"], format="%m/%d/%Y")

    # Time-based features
    df["day_of_week"] = df["Date"].dt.dayofweek
    df["day_of_month"] = df["Date"].dt.day
    df["month"] = df["Date"].dt.month
    df["is_weekend"] = (df["day_of_week"] >= 5).astype(int)

    # Encode categoricals
    cat_cols = ["Branch", "City", "Customer type", "Gender", "Product line", "Payment"]
    encoders = {}

    for col in cat_cols:
        if col in df.columns:
            le = LabelEncoder()
            df[f"{col}_encoded"] = le.fit_transform(df[col].astype(str))
            encoders[col] = le

    # Feature columns
    feature_cols = ["day_of_week", "day_of_month", "month", "is_weekend"]
    feature_cols += [c for c in df.columns if c.endswith("_encoded")]

    X = df[feature_cols].copy()
    y = df["Total"]

    return X, y, encoders


def main() -> None:
    """Train, evaluate, and save the forecast model."""
    data_dir = PROJECT_ROOT / "data"
    models_dir = PROJECT_ROOT / "models"
    reports_dir = PROJECT_ROOT / "reports"

    models_dir.mkdir(exist_ok=True)
    reports_dir.mkdir(exist_ok=True)

    # 1. Load data
    df = load_data(data_dir)

    # 2. Prepare features
    X, y, encoders = prepare_features(df)

    # 3. Time-based split: first 80% train, last 20% validation
    n = len(X)
    split_idx = int(n * 0.8)
    X_train, X_val = X.iloc[:split_idx], X.iloc[split_idx:]
    y_train, y_val = y.iloc[:split_idx], y.iloc[split_idx:]

    print(f"\nTrain: {len(X_train)} samples, Validation: {len(X_val)} samples")

    # 4. Train models
    ridge = Ridge(alpha=1.0, random_state=RANDOM_SEED)
    ridge.fit(X_train, y_train)

    rf = RandomForestRegressor(n_estimators=100, random_state=RANDOM_SEED)
    rf.fit(X_train, y_train)

    # 5. Evaluate
    def eval_model(name: str, model, X_v, y_v) -> dict:
        pred = model.predict(X_v)
        return {
            "model": name,
            "RMSE": np.sqrt(mean_squared_error(y_v, pred)),
            "MAE": mean_absolute_error(y_v, pred),
            "R2": r2_score(y_v, pred),
            "predictions": pred,
        }

    ridge_results = eval_model("Ridge", ridge, X_val, y_val)
    rf_results = eval_model("RandomForest", rf, X_val, y_val)

    # 6. Print comparison table
    print("\n--- Model Comparison (Validation Set) ---")
    print(f"{'Model':<15} {'RMSE':>10} {'MAE':>10} {'R²':>10}")
    print("-" * 47)
    for r in [ridge_results, rf_results]:
        print(f"{r['model']:<15} {r['RMSE']:>10.2f} {r['MAE']:>10.2f} {r['R2']:>10.4f}")

    # 7. Pick best by R²
    best = rf_results if rf_results["R2"] >= ridge_results["R2"] else ridge_results
    best_model = rf if best["model"] == "RandomForest" else ridge
    best_pred = best["predictions"]

    print(f"\nBest model: {best['model']} (R² = {best['R2']:.4f})")

    # 8. Save best model and metadata
    model_path = models_dir / "forecast_model.joblib"
    joblib.dump(
        {
            "model": best_model,
            "encoders": encoders,
            "feature_cols": list(X.columns),
            "model_name": best["model"],
        },
        model_path,
    )
    print(f"Saved model to {model_path}")

    # 9. Save residual plot
    residuals = y_val.values - best_pred
    fig, ax = plt.subplots(figsize=(8, 6))
    ax.scatter(best_pred, residuals, alpha=0.5, s=20)
    ax.axhline(y=0, color="r", linestyle="--")
    ax.set_xlabel("Predicted Total")
    ax.set_ylabel("Residual")
    ax.set_title(f"Residual Plot — {best['model']} (Validation Set)")
    plt.tight_layout()
    plot_path = reports_dir / "residuals.png"
    plt.savefig(plot_path, dpi=150)
    plt.close()
    print(f"Saved residual plot to {plot_path}")


if __name__ == "__main__":
    main()
