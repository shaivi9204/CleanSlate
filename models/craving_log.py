# models/craving_log.py
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text
from sqlalchemy.sql import func
from database import Base

class CravingLog(Base):
    __tablename__ = "craving_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(50), index=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    craving_intensity = Column(Integer)
    trigger = Column(String(100))
    resisted = Column(Boolean, default=True)
    notes = Column(Text, nullable=True)
