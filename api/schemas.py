from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime

class CigaretteType(BaseModel):
    name: str
    nicotine_content: float
    brand: str
    category: str

class UserBase(BaseModel):
    age: int = Field(..., description="User's age")
    gender: str = Field(..., description="User's gender")
    years_smoking: int = Field(..., description="Years of smoking")
    cigarettes_per_day: int = Field(..., description="Number of cigarettes per day")
    cigarette_type: str = Field(..., description="Name of the cigarette type")

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    created_at: datetime
    current_week: int = 0
    target_amount: float = Field(..., description="Current target nicotine amount")

    class Config:
        from_attributes = True

class ChatMessage(BaseModel):
    message: str
    user_id: Optional[int] = None

class ChatResponse(BaseModel):
    response: str
    session_state: Dict = Field(default_factory=dict)
    metadata: Optional[Dict] = None
    risk_assessment: Optional[Dict] = None
    support_strategies: Optional[Dict] = None
    plan: Optional[Dict] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "response": "Here's your personalized reduction plan...",
                "session_state": {"state": "plan_created", "user_data": {}},
                "metadata": {"type": "reduction_plan", "week": 1},
                "plan": {
                    "current_cigarettes": 20,
                    "target": 15,
                    "duration_weeks": 8,
                    "weekly_targets": [18, 16, 14, 12, 10, 8, 6, 4]
                }
            }
        }