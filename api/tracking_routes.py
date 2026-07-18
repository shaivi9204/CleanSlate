from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from typing import List, Dict
import logging

from models.smoking_tracker import SmokingLogCreate, SmokingLogResponse, ProgressResponse
from services.smoking_tracker_service import SmokingTrackerService
from api.user_routes import get_current_user
from database import get_db

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/tracking", tags=["tracking"])

@router.post("/log", response_model=SmokingLogResponse, status_code=status.HTTP_201_CREATED)
async def log_smoking_craving(
    log: SmokingLogCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Log a smoking craving or smoking event"""
    logger.info(f"Logging craving for user: {current_user.id}")
    
    # Verify the user_id matches the current user
    if str(current_user.id) != log.user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Cannot create logs for other users"
        )
        
    tracker_service = SmokingTrackerService(db)
    return tracker_service.log_craving(log)

@router.get("/logs", response_model=List[SmokingLogResponse])
async def get_smoking_logs(
    request: Request,
    limit: int = 50,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's smoking logs"""
    logger.info(f"Getting logs for user: {current_user.id}, headers: {request.headers}")
    
    tracker_service = SmokingTrackerService(db)
    return tracker_service.get_user_logs(str(current_user.id), limit)

@router.get("/progress", response_model=ProgressResponse)
async def get_user_progress(
    request: Request,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's progress information"""
    logger.info(f"Getting progress for user: {current_user.id}, headers: {request.headers}")
    
    # Create default progress if none exists yet
    tracker_service = SmokingTrackerService(db)
    progress = tracker_service.get_user_progress(str(current_user.id))
    
    if not progress:
        # Create default progress
        default_progress = {
            "user_id": str(current_user.id),
            "cigarettes_avoided": 0,
            "money_saved": 0.0,
            "current_streak": 0,
            "longest_streak": 0
        }
        logger.info(f"Creating default progress for user: {current_user.id}")
        progress = tracker_service._create_default_progress(str(current_user.id))
        
    return progress

@router.post("/reset-streak")
async def reset_user_streak(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Reset user's current streak"""
    logger.info(f"Resetting streak for user: {current_user.id}")
    
    tracker_service = SmokingTrackerService(db)
    progress = tracker_service.reset_streak(str(current_user.id))
    return {"message": "Streak reset successfully"}

@router.get("/stats")
async def get_user_statistics(
    request: Request,
    days: int = 30,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's statistics for smoking habits"""
    logger.info(f"Getting stats for user: {current_user.id}, headers: {request.headers}")
    
    tracker_service = SmokingTrackerService(db)
    
    # Create default stats if no logs exist
    logs = tracker_service.get_user_logs(str(current_user.id), days)
    if not logs:
        logger.info(f"No logs found for user: {current_user.id}, returning default stats")
        # Return default stats
        progress = tracker_service.get_user_progress(str(current_user.id))
        if not progress:
            progress = tracker_service._create_default_progress(str(current_user.id))
            
        return {
            "total_cravings": 0,
            "resisted": 0,
            "success_rate": 0,
            "avg_intensity": 0,
            "top_triggers": [],
            "progress": progress
        }
    
    stats = tracker_service.get_user_stats(str(current_user.id), days)
    return stats 