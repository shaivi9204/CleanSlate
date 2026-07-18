from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
from models.smoking_tracker import SmokingLog, Progress, SmokingLogCreate, SmokingLogResponse, ProgressResponse
import logging

# Configure logging
logger = logging.getLogger(__name__)

class SmokingTrackerService:
    def __init__(self, db_session: Session):
        self.db = db_session
        
    def log_craving(self, log_data: SmokingLogCreate) -> SmokingLog:
        """Record a smoking craving instance"""
        db_log = SmokingLog(
            user_id=log_data.user_id,
            craving_intensity=log_data.craving_intensity,
            trigger=log_data.trigger,
            resisted=log_data.resisted,
            notes=log_data.notes,
            timestamp=datetime.utcnow()
        )
        self.db.add(db_log)
        self.db.commit()
        self.db.refresh(db_log)
        
        # Update user progress if craving was resisted
        if db_log.resisted:
            self._update_progress(db_log.user_id)
            
        return db_log
        
    def get_user_logs(self, user_id: str, limit: int = 50) -> List[SmokingLog]:
        """Get the most recent smoking logs for a user"""
        return (
            self.db.query(SmokingLog)
            .filter(SmokingLog.user_id == user_id)
            .order_by(SmokingLog.timestamp.desc())
            .limit(limit)
            .all()
        )
        
    def get_user_progress(self, user_id: str) -> Optional[Progress]:
        """Get the user's current progress"""
        return (
            self.db.query(Progress)
            .filter(Progress.user_id == user_id)
            .order_by(Progress.date.desc())
            .first()
        )
    
    def _create_default_progress(self, user_id: str) -> Progress:
        """Create a default progress entry for a new user"""
        logger.info(f"Creating default progress for user: {user_id}")
        progress = Progress(
            user_id=user_id,
            cigarettes_avoided=0,
            money_saved=0.0,
            current_streak=0,
            longest_streak=0,
            date=datetime.utcnow()
        )
        self.db.add(progress)
        self.db.commit()
        self.db.refresh(progress)
        return progress
        
    def _update_progress(self, user_id: str, cigarette_price: float = 0.50) -> Progress:
        """Update the user's progress metrics"""
        # Get current progress or create new
        progress = self.get_user_progress(user_id)
        
        if not progress:
            progress = Progress(
                user_id=user_id,
                cigarettes_avoided=1,
                money_saved=cigarette_price,
                current_streak=1,
                longest_streak=1
            )
            self.db.add(progress)
        else:
            # Update metrics
            progress.cigarettes_avoided += 1
            progress.money_saved += cigarette_price
            progress.current_streak += 1
            
            # Update longest streak if needed
            if progress.current_streak > progress.longest_streak:
                progress.longest_streak = progress.current_streak
                
        self.db.commit()
        self.db.refresh(progress)
        return progress
        
    def reset_streak(self, user_id: str) -> Progress:
        """Reset a user's current streak if they failed to resist"""
        progress = self.get_user_progress(user_id)
        if progress:
            progress.current_streak = 0
            self.db.commit()
            self.db.refresh(progress)
        return progress
        
    def get_user_stats(self, user_id: str, days: int = 30) -> dict:
        """Get statistical data for the user's smoking habits"""
        since_date = datetime.utcnow() - timedelta(days=days)
        
        # Get logs for the time period
        logs = (
            self.db.query(SmokingLog)
            .filter(SmokingLog.user_id == user_id)
            .filter(SmokingLog.timestamp >= since_date)
            .all()
        )
        
        # Calculate statistics
        total_cravings = len(logs)
        resisted = sum(1 for log in logs if log.resisted)
        successes = resisted / total_cravings if total_cravings > 0 else 0
        
        # Get average intensity
        avg_intensity = sum(log.craving_intensity for log in logs) / total_cravings if total_cravings > 0 else 0
        
        # Get common triggers
        triggers = {}
        for log in logs:
            triggers[log.trigger] = triggers.get(log.trigger, 0) + 1
            
        # Sort triggers by frequency
        sorted_triggers = sorted(triggers.items(), key=lambda x: x[1], reverse=True)
        top_triggers = sorted_triggers[:3] if sorted_triggers else []
        
        return {
            "total_cravings": total_cravings,
            "resisted": resisted,
            "success_rate": successes,
            "avg_intensity": avg_intensity,
            "top_triggers": top_triggers,
            "progress": self.get_user_progress(user_id)
        } 