from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CravingLogBase(BaseModel):
    user_id: str
    craving_intensity: int
    trigger: str
    resisted: bool
    notes: Optional[str] = None

class CravingLogCreate(CravingLogBase):
    pass

class CravingLog(CravingLogBase):
    id: int
    timestamp: datetime
    
    class Config:
        orm_mode = True
