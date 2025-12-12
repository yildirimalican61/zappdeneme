from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime, timezone
import uuid


class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    username: str
    full_name: str
    password_hash: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    watch_history: List[str] = Field(default_factory=list)
    favorites: List[str] = Field(default_factory=list)


class UserCreate(BaseModel):
    email: EmailStr
    username: str
    full_name: str
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    email: str
    username: str
    full_name: str
    created_at: datetime


class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse


class Content(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    type: str  # "movie" or "series"
    genre: List[str]
    year: int
    rating: float
    duration: Optional[str] = None
    platform: str
    poster_url: str
    video_url: str
    cast: List[str] = Field(default_factory=list)
    director: Optional[str] = None
    trending_score: int = 0
    is_new: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class Platform(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    name: str
    logo_url: str
    color: str
    website_url: str
    description: str


class WatchHistory(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    content_id: str
    watched_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    progress: int = 0  # Progress in seconds