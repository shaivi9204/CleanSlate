# models/smoking_log.py
from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func
from database import Base

class SmokingLog(Base):
    __tablename__ = "smoking_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(50), index=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    brand = Column(String(100))
    quantity = Column(Integer, default=1)
    nicotine_content = Column(Float)
    notes = Column(Text, nullable=True)
