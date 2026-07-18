from sqlalchemy import Column, Integer, String, JSON, DateTime, ForeignKey
from datetime import datetime
from typing import Dict, List, Optional
from pydantic import BaseModel

# Import Base from your database module instead of creating a new one
from database import Base

class ChatMessage(BaseModel):
    role: str
    content: str
    timestamp: datetime
    
    class Config:
        from_attributes = True  # For Pydantic v2 (use orm_mode = True for Pydantic v1)

class ChatHistory(Base):
    __tablename__ = "user_chat_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(50), index=True)  # Specify length for MySQL compatibility
    message = Column(String(1000))  # Specify length for MySQL compatibility
    role = Column(String(20))  # 'user' or 'assistant'
    timestamp = Column(DateTime, default=datetime.utcnow)

class UserSession(Base):
    __tablename__ = "user_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String(50), index=True)  # Specify length for MySQL compatibility
    session_data = Column(JSON)  # Stores the current session state
    last_updated = Column(DateTime, default=datetime.utcnow)

# Pydantic models for API
class ChatMessageCreate(BaseModel):
    user_id: str
    message: str
    role: str = "user"
    
    class Config:
        from_attributes = True  # For Pydantic v2 (use orm_mode = True for Pydantic v1)

class ChatMessageResponse(BaseModel):
    id: int
    user_id: str
    message: str
    role: str
    timestamp: datetime
    
    class Config:
        from_attributes = True  # For Pydantic v2 (use orm_mode = True for Pydantic v1)

class ChatHistoryResponse(BaseModel):
    messages: List[ChatMessageResponse]
    
    class Config:
        from_attributes = True  # For Pydantic v2 (use orm_mode = True for Pydantic v1)

class SessionUpdate(BaseModel):
    user_id: str
    session_data: Dict
    
    class Config:
        from_attributes = True  # For Pydantic v2 (use orm_mode = True for Pydantic v1)

class SessionResponse(BaseModel):
    id: int
    user_id: str
    session_data: Dict
    last_updated: datetime
    
    class Config:
        from_attributes = True  # For Pydantic v2 (use orm_mode = True for Pydantic v1)
