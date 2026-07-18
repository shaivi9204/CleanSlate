from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ChatMessageBase(BaseModel):
    user_id: str
    message: str
    role: str  # 'user' or 'assistant'

class ChatMessageCreate(ChatMessageBase):
    pass

class ChatMessage(ChatMessageBase):
    id: int
    timestamp: datetime
    
    class Config:
        orm_mode = True

class ChatHistoryCreate(BaseModel):
    user_id: str
    messages: List[dict]
    timestamp: str

class ChatHistoryResponse(BaseModel):
    messages: List[ChatMessage]
