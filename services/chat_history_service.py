from sqlalchemy.orm import Session
from datetime import datetime
from typing import List, Dict, Optional
from models.chat_history import ChatHistory, UserSession, ChatMessageCreate, SessionUpdate

class ChatHistoryService:
    def __init__(self, db_session: Session):
        self.db = db_session

    def add_message(self, message: ChatMessageCreate) -> ChatHistory:
        db_message = ChatHistory(
            user_id=message.user_id,
            message=message.message,
            role=message.role,
            timestamp=datetime.utcnow()
        )
        self.db.add(db_message)
        self.db.commit()
        self.db.refresh(db_message)
        return db_message

    def get_user_history(self, user_id: str, limit: int = 50) -> List[ChatHistory]:
        return (
            self.db.query(ChatHistory)
            .filter(ChatHistory.user_id == user_id)
            .order_by(ChatHistory.timestamp.desc())
            .limit(limit)
            .all()
        )

    def clear_user_history(self, user_id: str) -> None:
        self.db.query(ChatHistory).filter(ChatHistory.user_id == user_id).delete()
        self.db.commit()

class SessionService:
    def __init__(self, db_session: Session):
        self.db = db_session

    def get_session(self, user_id: str) -> Optional[Dict]:
        session = (
            self.db.query(UserSession)
            .filter(UserSession.user_id == user_id)
            .first()
        )
        return session.session_data if session else None

    def update_session(self, session_update: SessionUpdate) -> UserSession:
        session = (
            self.db.query(UserSession)
            .filter(UserSession.user_id == session_update.user_id)
            .first()
        )
        
        if session:
            session.session_data = session_update.session_data
            session.last_updated = datetime.utcnow()
        else:
            session = UserSession(
                user_id=session_update.user_id,
                session_data=session_update.session_data,
                last_updated=datetime.utcnow()
            )
            self.db.add(session)
        
        self.db.commit()
        self.db.refresh(session)
        return session

    def clear_session(self, user_id: str) -> None:
        self.db.query(UserSession).filter(UserSession.user_id == user_id).delete()
        self.db.commit() 