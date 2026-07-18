from pydantic import BaseModel
from typing import List, Optional, Tuple
from datetime import datetime

class ProgressData(BaseModel):
    cigarettes_avoided: int
    money_saved: float
    current_streak: int
    longest_streak: int

class StatsData(BaseModel):
    total_cravings: int
    resisted: int
    success_rate: float
    avg_intensity: float
    top_triggers: List[Tuple[str, int]]
    progress: Optional[ProgressData] = None
