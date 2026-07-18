from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from typing import List, Dict
from database import get_db
from .schemas import UserCreate, ChatMessage, ChatResponse
from models.chat_history import ChatMessageCreate, SessionUpdate, ChatHistory, UserSession
from services.chat_history_service import ChatHistoryService, SessionService
from services.chatbot_service import NicotineTrackingChatbot
from pydantic import BaseModel

# Load the Mixtral model and tokenizer
# model_name = "meta-llama/llama-4-scout-17b-16e-instruct"
# model = AutoModelForCausalLM.from_pretrained(model_name)
# tokenizer = AutoTokenizer.from_pretrained(model_name)





# This file defines all the routes/http methods so that the api calls from frontend to backend 
# work perfectly, make sure to abide by these calls and develop front accordingly
router = APIRouter()
chatbot = NicotineTrackingChatbot()

class UserMessage(BaseModel):
    message: str

@router.get("/")
async def root():
    return {"message": "Welcome to Nicotine Tracker API"}

@router.get("/cigarette-types")
async def get_cigarette_types():
    """Get list of available cigarette types"""
    return {"cigarette_types": chatbot.get_cigarette_types()}

@router.post("/setup", response_model=dict)
async def setup_user(user_data: UserCreate):
    """Initialize user data and create reduction plan"""
    try:
        return await chatbot.handle_initial_setup(user_data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/welcome")
async def get_welcome_message():
    """Get the welcome message from the chatbot."""
    return {"message": chatbot.get_welcome_message()}

@router.post("/chat", response_model=Dict)
async def chat(
    message: ChatMessageCreate,
    db: Session = Depends(get_db)
):
    try:
        # Initialize services
        chat_service = ChatHistoryService(db)
        session_service = SessionService(db)

        # Store user message
        chat_service.add_message(message)

        # Get current session or create new one
        session = session_service.get_session(message.user_id)
        if not session:
            session = {"state": "initial", "user_data": {}}

        # Get chat history
        history = chat_service.get_user_history(message.user_id)
        
        # Generate response using chatbot
        bot_response = await chatbot.get_response(message.message, history, session)
        
        # Store bot response
        bot_message = ChatMessageCreate(
            user_id=message.user_id,
            message=bot_response["response"],
            role="assistant"
        )
        chat_service.add_message(bot_message)

        # Update session
        session_update = SessionUpdate(
            user_id=message.user_id,
            session_data=bot_response["session_state"]
        )
        session_service.update_session(session_update)

        return bot_response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/chat/history/{user_id}", response_model=List[Dict])
async def get_chat_history(
    user_id: str,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    chat_service = ChatHistoryService(db)
    history = chat_service.get_user_history(user_id, limit)
    return [{"role": h.role, "content": h.message, "timestamp": h.timestamp} for h in history][::-1]

@router.delete("/chat/history/{user_id}")
async def clear_chat_history(
    user_id: str,
    db: Session = Depends(get_db)
):
    chat_service = ChatHistoryService(db)
    chat_service.clear_user_history(user_id)
    return {"status": "success", "message": "Chat history cleared"}

@router.get("/session/{user_id}")
async def get_user_session(
    user_id: str,
    db: Session = Depends(get_db)
):
    session_service = SessionService(db)
    session = session_service.get_session(user_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    return session

@router.post("/session/update")
async def update_user_session(
    session_update: SessionUpdate,
    db: Session = Depends(get_db)
):
    session_service = SessionService(db)
    session = session_service.update_session(session_update)
    return session.session_data
