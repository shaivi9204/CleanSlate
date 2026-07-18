import pytest
from services.calculator_service import NicotineCalculator

def test_reduction_plan_calculation():
    calculator = NicotineCalculator()
    plan = calculator.calculate_reduction_plan(
        current_nicotine=12,
        target_reduction=50,
        timeline_days=30
    )
    assert "daily_reduction" in plan
    assert "weekly_targets" in plan 