from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta

from database import get_db
from models.smoking_log import SmokingLog
from models.craving_log import CravingLog
from schemas.smoking import SmokingLog as SmokingLogSchema, SmokingLogCreate
from schemas.craving import CravingLog as CravingLogSchema, CravingLogCreate
from schemas.progress import ProgressData, StatsData

router = APIRouter(prefix="/api/tracking", tags=["tracking"])

@router.post("/log", response_model=SmokingLogSchema)
def log_smoking(log: SmokingLogCreate, db: Session = Depends(get_db)):
    db_log = SmokingLog(
        user_id=log.user_id,
        brand=log.brand,
        quantity=log.quantity,
        nicotine_content=log.nicotine_content,
        notes=log.notes
    )
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log

@router.get("/logs", response_model=List[SmokingLogSchema])
def get_smoking_logs(limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(SmokingLog).order_by(SmokingLog.timestamp.desc()).limit(limit).all()
    return logs

@router.post("/craving", response_model=CravingLogSchema)
def log_craving(log: CravingLogCreate, db: Session = Depends(get_db)):
    db_log = CravingLog(
        user_id=log.user_id,
        craving_intensity=log.craving_intensity,
        trigger=log.trigger,
        resisted=log.resisted,
        notes=log.notes
    )
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log

@router.get("/cravings", response_model=List[CravingLogSchema])
def get_craving_logs(limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(CravingLog).order_by(CravingLog.timestamp.desc()).limit(limit).all()
    return logs

@router.get("/progress", response_model=ProgressData)
def get_progress(user_id: str, db: Session = Depends(get_db)):
    # Calculate progress metrics based on smoking logs
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    
    # Count smoking logs in the last 30 days
    smoking_count = db.query(SmokingLog).filter(
        SmokingLog.user_id == user_id,
        SmokingLog.timestamp >= thirty_days_ago
    ).count()
    
    # Get the last smoking log
    last_smoking = db.query(SmokingLog).filter(
        SmokingLog.user_id == user_id
    ).order_by(SmokingLog.timestamp.desc()).first()
    
    if last_smoking:
        # Calculate days since last smoking
        current_streak = (datetime.utcnow() - last_smoking.timestamp).days
    else:
        current_streak = 0
    
    # For simplicity, we'll set longest streak equal to current streak
    longest_streak = current_streak
    
    # Estimate cigarettes avoided (simplified)
    cigarettes_avoided = max(0, 30 - smoking_count)
    
    # Calculate money saved (assuming ₹15 per cigarette)
    money_saved = cigarettes_avoided * 15.0
    
    return {
        "cigarettes_avoided": cigarettes_avoided,
        "money_saved": money_saved,
        "current_streak": current_streak,
        "longest_streak": longest_streak
    }

@router.get("/stats", response_model=StatsData)
def get_stats(user_id: str, days: int = 30, db: Session = Depends(get_db)):
    # Calculate start date
    start_date = datetime.utcnow() - timedelta(days=days)
    
    # Get all craving logs in the specified period
    cravings = db.query(CravingLog).filter(
        CravingLog.user_id == user_id,
        CravingLog.timestamp >= start_date
    ).all()
    
    total_cravings = len(cravings)
    
    if total_cravings == 0:
        # No cravings logged yet
        return {
            "total_cravings": 0,
            "resisted": 0,
            "success_rate": 0.0,
            "avg_intensity": 0.0,
            "top_triggers": [],
            "progress": None
        }
    
    # Count resisted cravings
    resisted = sum(1 for c in cravings if c.resisted)
    
    # Calculate success rate
    success_rate = (resisted / total_cravings) * 100 if total_cravings > 0 else 0
    
    # Calculate average intensity
    avg_intensity = sum(c.craving_intensity for c in cravings) / total_cravings if total_cravings > 0 else 0
    
    # Count triggers
    trigger_counts = {}
    for craving in cravings:
        trigger_counts[craving.trigger] = trigger_counts.get(craving.trigger, 0) + 1
    
    # Get top triggers
    top_triggers = sorted(trigger_counts.items(), key=lambda x: x[1], reverse=True)[:5]
    
    # Get progress data
    progress = get_progress(user_id, db)
    
    return {
        "total_cravings": total_cravings,
        "resisted": resisted,
        "success_rate": success_rate,
        "avg_intensity": avg_intensity,
        "top_triggers": top_triggers,
        "progress": progress
    }

@router.post("/reset-streak")
def reset_streak(user_id: str, db: Session = Depends(get_db)):
    # Create a smoking log entry for now to reset the streak
    db_log = SmokingLog(
        user_id=user_id,
        brand="Streak Reset",
        quantity=1,
        nicotine_content=0.0,
        notes="Streak manually reset"
    )
    
    db.add(db_log)
    db.commit()
    
    return {"message": "Streak reset successfully"}
