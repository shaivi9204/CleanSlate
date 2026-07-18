from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class SmokingLogBase(BaseModel):
    user_id: str
    brand: str
    quantity: int = 1
    nicotine_content: float
    notes: Optional[str] = None

class SmokingLogCreate(SmokingLogBase):
    pass

class SmokingLog(SmokingLogBase):
    id: int
    timestamp: datetime
    
    class Config:
        orm_mode = True
