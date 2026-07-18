from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router as api_router
from api.user_routes import router as user_router
from api.tracking_routes import router as tracking_router
from database import init_db
from services.chatbot_service import NicotineTrackingChatbot
import os
from dotenv import load_dotenv
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()
logger.info("Environment variables loaded")
logger.info(f"GROQ_API_KEY is {'set' if os.getenv('GROQ_API_KEY') else 'not set'}")

# Initialize FastAPI app
app = FastAPI(
    title="Nicotine Tracker API",
    description="API for tracking and reducing nicotine consumption",
    version="1.0.0"
)

# Initialize chatbot
logger.info("Initializing chatbot...")
chatbot = NicotineTrackingChatbot()
logger.info("Chatbot initialized")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(api_router, prefix="/api")
app.include_router(user_router)  # User router already includes /api/users prefix
app.include_router(tracking_router)  # Tracking router already includes /api/tracking prefix

# Initialize database on startup
@app.on_event("startup")
async def startup_event():
    # Initialize database
    init_db()

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Welcome to the Nicotine Tracker API",
        "docs_url": "/docs",
        "redoc_url": "/redoc"
    }

# Health check endpoint
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "chatbot": "initialized" if chatbot.groq_client is not None else "error",
        "database": "connected"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", port=8080, reload=False) 