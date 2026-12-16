"""
Baseline forecasting models for UrbanLens.
Uses only the Python standard library (math) for zero-dependency portability.
"""
import math
from typing import List, Dict, Optional, Any
from forecasting.metrics import mae, rmse


def _std(values: List[float], ddof: int = 0) -> float:
    """Computes sample/population standard deviation using pure Python."""
    n = len(values)
    if n == 0 or n - ddof <= 0:
        return 0.0
    mean = sum(values) / n
    variance = sum((v - mean) ** 2 for v in values) / (n - ddof)
    return math.sqrt(variance)


def naive_last_value(series: List[float], horizon: int) -> Dict[str, Any]:
    """
    Naive last-observation forecast.
    Prediction = last observed value, repeated horizon times.
    No prediction interval (lower_bounds=None, upper_bounds=None).
    """
    if not series:
        raise ValueError("series must not be empty")
    if horizon < 1:
        raise ValueError("horizon must be at least 1")

    last_val = float(series[-1])
    point_forecasts = [last_val] * horizon

    if len(series) < 2:
        residuals = []
        metrics = {"MAE": 0.0, "RMSE": 0.0}
    else:
        actuals = [float(x) for x in series[1:]]
        preds = [float(x) for x in series[:-1]]
        residuals = [float(a - p) for a, p in zip(actuals, preds)]
        metrics = {
            "MAE": round(mae(actuals, preds), 4),
            "RMSE": round(rmse(actuals, preds), 4),
        }

    return {
        "model_name": "naive_last_value",
        "model_version": "1.0",
        "point_forecasts": point_forecasts,
        "lower_bounds": None,
        "upper_bounds": None,
        "residuals": residuals,
        "metrics": metrics,
    }


def seasonal_naive(series: List[float], horizon: int, period: int = 4) -> Dict[str, Any]:
    """
    Seasonal naive forecast:
    forecast[h] = series[-period + (h % period)]
    Valid only when len(series) >= period.
    Prediction intervals computed as ±1.96 * std(residuals).
    """
    if not series:
        raise ValueError("series must not be empty")
    if len(series) < period:
        raise ValueError(
            f"Series length ({len(series)}) must be at least seasonal period ({period})"
        )
    if horizon < 1:
        raise ValueError("horizon must be at least 1")

    point_forecasts = [
        float(series[-period + (h % period)]) for h in range(horizon)
    ]

    if len(series) > period:
        actuals = [float(series[t]) for t in range(period, len(series))]
        preds = [float(series[t - period]) for t in range(period, len(series))]
        residuals = [float(a - p) for a, p in zip(actuals, preds)]
        metrics = {
            "MAE": round(mae(actuals, preds), 4),
            "RMSE": round(rmse(actuals, preds), 4),
        }
        res_std = _std(residuals, ddof=1) if len(residuals) > 1 else _std(residuals, ddof=0)
    else:
        residuals = []
        metrics = {"MAE": 0.0, "RMSE": 0.0}
        res_std = 0.0

    lower_bounds = [round(p - 1.96 * res_std, 4) for p in point_forecasts]
    upper_bounds = [round(p + 1.96 * res_std, 4) for p in point_forecasts]

    return {
        "model_name": "seasonal_naive",
        "model_version": "1.0",
        "point_forecasts": point_forecasts,
        "lower_bounds": lower_bounds,
        "upper_bounds": upper_bounds,
        "residuals": residuals,
        "metrics": metrics,
    }


def linear_trend(series: List[float], horizon: int) -> Dict[str, Any]:
    """
    Fit OLS linear regression on index vs value.
    Extrapolate for horizon steps.
    Include prediction interval from regression residual std (±1.96 * std(residuals)).
    """
    if not series:
        raise ValueError("series must not be empty")
    if len(series) < 2:
        raise ValueError(
            f"Series length ({len(series)}) must be at least 2 for linear trend"
        )
    if horizon < 1:
        raise ValueError("horizon must be at least 1")

    n = len(series)
    x = [float(i) for i in range(n)]
    y = [float(v) for v in series]

    x_mean = (n - 1) / 2.0
    y_mean = sum(y) / n
    denom = sum((xi - x_mean) ** 2 for xi in x)
    slope = sum((xi - x_mean) * (yi - y_mean) for xi, yi in zip(x, y)) / denom if denom > 0 else 0.0
    intercept = y_mean - slope * x_mean

    fitted = [slope * xi + intercept for xi in x]
    residuals = [float(yi - fi) for yi, fi in zip(y, fitted)]

    metrics = {
        "MAE": round(mae(y, fitted), 4),
        "RMSE": round(rmse(y, fitted), 4),
    }

    res_std = _std(residuals, ddof=2) if len(residuals) > 2 else _std(residuals, ddof=0)

    future_x = [float(i) for i in range(n, n + horizon)]
    point_forecasts = [
        round(float(slope * xi + intercept), 4) for xi in future_x
    ]
    lower_bounds = [round(float(p - 1.96 * res_std), 4) for p in point_forecasts]
    upper_bounds = [round(float(p + 1.96 * res_std), 4) for p in point_forecasts]

    return {
        "model_name": "linear_trend",
        "model_version": "1.0",
        "point_forecasts": point_forecasts,
        "lower_bounds": lower_bounds,
        "upper_bounds": upper_bounds,
        "residuals": residuals,
        "metrics": metrics,
        "metadata": {
            "slope": float(slope),
            "intercept": float(intercept),
        },
    }
