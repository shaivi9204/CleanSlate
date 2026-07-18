from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models.chat_history import ChatHistory
from schemas.chat import ChatMessage, ChatMessageCreate, ChatHistoryResponse
import your_chatbot_module  # Import your existing chatbot

router = APIRouter(prefix="/chat", tags=["chat"])

@router.post("/", response_model=ChatMessage)
def create_chat_message(message: ChatMessageCreate, db: Session = Depends(get_db)):
    # Save user message
    db_message = ChatHistory(
        user_id=message.user_id,
        message=message.message,
        role="user"
    )
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    
    # Generate response using your existing chatbot
    response_text = your_chatbot_module.generate_response(message.message, message.user_id)
    
    # Save bot response
    bot_message = ChatHistory(
        user_id=message.user_id,
        message=response_text,
        role="assistant"
    )
    db.add(bot_message)
    db.commit()
    db.refresh(bot_message)
    
    return bot_message

@router.get("/history/{user_id}", response_model=ChatHistoryResponse)
def get_chat_history(user_id: str, limit: int = 50, db: Session = Depends(get_db)):
    messages = db.query(ChatHistory).filter(
        ChatHistory.user_id == user_id
    ).order_by(ChatHistory.timestamp.desc()).limit(limit).all()
    
    return {"messages": messages}

@router.delete("/history/{user_id}")
def clear_chat_history(user_id: str, db: Session = Depends(get_db)):
    db.query(ChatHistory).filter(
        ChatHistory.user_id == user_id
    ).delete()
    
    db.commit()
    
    return {"message": "Chat history cleared successfully"}
