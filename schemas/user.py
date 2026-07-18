from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    username: str
    email: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    
    class Config:
        orm_mode = True

class UserProfile(BaseModel):
    user_id: str
    nicotine_per_cigarette: float
    reduction_goal: int
    target_timeline_days: int = 30


