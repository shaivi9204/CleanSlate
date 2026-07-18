from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import Optional
from passlib.context import CryptContext
from jose import JWTError, jwt
from models.user_auth import User, UserCreate, UserResponse, TokenData

# For password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# For JWT token creation
SECRET_KEY = "YOUR_SECRET_KEY_HERE"  # In production, use os.environ.get("SECRET_KEY")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

class UserService:
    def __init__(self, db_session: Session):
        self.db = db_session
    
    def get_user_by_username(self, username: str) -> Optional[User]:
        return self.db.query(User).filter(User.username == username).first()
    
    def get_user_by_email(self, email: str) -> Optional[User]:
        return self.db.query(User).filter(User.email == email).first()
    
    def get_user_by_id(self, user_id: int) -> Optional[User]:
        return self.db.query(User).filter(User.id == user_id).first()
    
    def create_user(self, user: UserCreate) -> User:
        # Check if username or email already exists
        if self.get_user_by_username(user.username):
            raise ValueError("Username already registered")
        
        if self.get_user_by_email(user.email):
            raise ValueError("Email already registered")
        
        # Create new user with hashed password
        hashed_password = self._get_password_hash(user.password)
        db_user = User(
            username=user.username,
            email=user.email,
            hashed_password=hashed_password,
            avg_cigarettes_per_day=user.avg_cigarettes_per_day,
            cigarette_cost=user.cigarette_cost
        )
        
        self.db.add(db_user)
        self.db.commit()
        self.db.refresh(db_user)
        return db_user
    
    def authenticate_user(self, username: str, password: str) -> Optional[User]:
        user = self.get_user_by_username(username)
        if not user:
            return None
        if not self._verify_password(password, user.hashed_password):
            return None
        return user
    
    def create_access_token(self, data: dict, expires_delta: Optional[timedelta] = None) -> str:
        to_encode = data.copy()
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
            
        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
        return encoded_jwt
    
    def verify_token(self, token: str) -> Optional[TokenData]:
        try:
            payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            username: str = payload.get("sub")
            if username is None:
                return None
            return TokenData(username=username)
        except JWTError:
            return None
    
    def update_user_profile(self, user_id: int, update_data: dict) -> User:
        user = self.get_user_by_id(user_id)
        if not user:
            raise ValueError("User not found")
            
        for key, value in update_data.items():
            if hasattr(user, key) and key != "id" and key != "hashed_password":
                setattr(user, key, value)
                
        self.db.commit()
        self.db.refresh(user)
        return user
    
    def _get_password_hash(self, password: str) -> str:
        return pwd_context.hash(password)
    
    def _verify_password(self, plain_password: str, hashed_password: str) -> bool:
        return pwd_context.verify(plain_password, hashed_password) 