"""Tests for utility functions."""
import pytest
from utils import calculate_score, normalize_data, merge_configs


def test_calculate_score_empty():
    assert calculate_score([]) == 0.0


def test_calculate_score_simple():
    assert calculate_score([1.0, 2.0, 3.0]) == 2.0


def test_calculate_score_weighted():
    result = calculate_score([1.0, 3.0], [1.0, 3.0])
    assert result == 2.5  # (1*1 + 3*3) / 4 = 10/4


def test_normalize_empty():
    assert normalize_data([]) == []


def test_normalize_single():
    assert normalize_data([5.0]) == [0.5]


def test_normalize_range():
    result = normalize_data([0.0, 50.0, 100.0])
    assert result == [0.0, 0.5, 1.0]


def test_merge_configs_simple():
    base = {"a": 1, "b": 2}
    override = {"b": 3, "c": 4}
    result = merge_configs(base, override)
    assert result == {"a": 1, "b": 3, "c": 4}


def test_merge_configs_nested():
    base = {"x": {"y": 1, "z": 2}}
    override = {"x": {"z": 3}}
    result = merge_configs(base, override)
    assert result == {"x": {"y": 1, "z": 3}}
