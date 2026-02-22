"""Utility functions for chaos testing."""

def calculate_score(values: list[float], weights: list[float] | None = None) -> float:
    """Calculate weighted average score."""
    if not values:
        return 0.0
    if weights is None:
        weights = [1.0] * len(values)
    total = sum(v * w for v, w in zip(values, weights))
    return total / sum(weights)


def normalize_data(data: list[float]) -> list[float]:
    """Normalize values to 0-1 range."""
    if not data:
        return []
    min_val, max_val = min(data), max(data)
    if min_val == max_val:
        return [0.5] * len(data)
    return [(x - min_val) / (max_val - min_val) for x in data]


def merge_configs(base: dict, override: dict) -> dict:
    """Deep merge two config dictionaries."""
    result = base.copy()
    for key, value in override.items():
        if key in result and isinstance(result[key], dict) and isinstance(value, dict):
            result[key] = merge_configs(result[key], value)
        else:
            result[key] = value
    return result
