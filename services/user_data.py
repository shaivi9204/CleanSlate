from dataclasses import dataclass
from typing import Optional

@dataclass
class UserData:
    """Class to store user data for nicotine tracking."""
    daily_cigarettes: Optional[int] = None
    nicotine_content: Optional[float] = None
    wake_up_time: Optional[str] = None
    sleep_time: Optional[str] = None
    reduction_goal: Optional[int] = None
    target_timeline_days: int = 30
    current_week: int = 0
    plan_type: str = "moderate"  # gentle, moderate, or aggressive

    def __init__(self):
        self.age: int = 0
        self.years_smoking: int = 0
        self.cigarette_type: str = ""
        self.daily_cigarettes: int = 0
        self.wake_up_time: str = ""
        self.sleep_time: str = ""
        self.reduction_goal: int = 0
        self.target_timeline_days: int = 30  # Default 30-day timeline 