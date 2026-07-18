# Create models/progress.py with:
from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from database import Base

class Progress(Base):
    __tablename__ = "progress"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(50), index=True)
    date = Column(DateTime(timezone=True), server_default=func.now())
    cigarettes_avoided = Column(Integer, default=0)
    money_saved = Column(Float, default=0.0)
    current_streak = Column(Integer, default=0)
    longest_streak = Column(Integer, default=0)
