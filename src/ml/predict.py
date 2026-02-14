#!/usr/bin/env python3
"""
Prediction module for spending forecast.

Provides load_model() and predict_weekly_spend() for use by API or scripts.
Confidence band uses ±15% heuristic.

Run from project root: python -m src.ml.predict
"""

import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import numpy as np
import pandas as pd
import joblib


def load_model(path: str | Path = "models/forecast_model.joblib") -> dict:
    """
    Load the trained forecast model from disk.

    Args:
        path: Path to joblib file (relative to project root or absolute).

    Returns:
        Dict with keys: model, encoders, feature_cols, model_name.
    """
    p = Path(path)
    if not p.is_absolute():
        p = PROJECT_ROOT / p
    if not p.exists():
        raise FileNotFoundError(f"Model not found: {p}")
    return joblib.load(p)


def predict_weekly_spend(
    model_bundle: dict,
    features_dict: dict,
    confidence_pct: float = 0.15,
) -> dict:
    """
    Predict weekly spend with confidence interval.

    Args:
        model_bundle: Result of load_model().
        features_dict: Dict with keys like day_of_week, day_of_month, month,
                       is_weekend, category, Branch, City, etc.
        confidence_pct: Fraction for ± band (default 15%).

    Returns:
        Dict with predicted_total, confidence_lower, confidence_upper.
    """
    model = model_bundle["model"]
    feature_cols = model_bundle["feature_cols"]
    encoders = model_bundle.get("encoders", {})

    # Build feature vector in correct order
    row = {}
    for col in feature_cols:
        if col.endswith("_encoded"):
            orig = col.replace("_encoded", "")
            key = next(
                (k for k in features_dict if orig.lower().replace(" ", "_") in str(k).lower().replace(" ", "_")),
                orig,
            )
            val = features_dict.get(col, features_dict.get(key, features_dict.get(orig, 0)))
            if isinstance(val, str) and orig in encoders:
                try:
                    row[col] = encoders[orig].transform([val])[0]
                except Exception:
                    row[col] = 0
            else:
                row[col] = int(val) if isinstance(val, (int, float)) else 0
        else:
            row[col] = features_dict.get(col, 0)

    X = pd.DataFrame([row])[feature_cols]
    predicted_total = float(model.predict(X)[0])

    margin = predicted_total * confidence_pct
    confidence_lower = max(0, predicted_total - margin)
    confidence_upper = predicted_total + margin

    return {
        "predicted_total": round(predicted_total, 2),
        "confidence_lower": round(confidence_lower, 2),
        "confidence_upper": round(confidence_upper, 2),
    }


def main() -> None:
    """Demonstrate usage with sample input."""
    try:
        bundle = load_model()
        print(f"Loaded model: {bundle.get('model_name', 'unknown')}")

        # Sample features (numeric only for simplicity; trained model may have encoders)
        sample = {
            "day_of_week": 2,
            "day_of_month": 14,
            "month": 2,
            "is_weekend": 0,
        }

        # Add default encoded values if model expects them
        for col in bundle.get("feature_cols", []):
            if col not in sample and col.endswith("_encoded"):
                sample[col] = 0

        result = predict_weekly_spend(bundle, sample)
        print("\nSample prediction:")
        print(f"  Predicted total: ${result['predicted_total']:.2f}")
        print(f"  Confidence: ${result['confidence_lower']:.2f} - ${result['confidence_upper']:.2f}")
    except FileNotFoundError as e:
        print(f"Error: {e}")
        print("Run train_forecast_model.py first to create the model.")


if __name__ == "__main__":
    main()
