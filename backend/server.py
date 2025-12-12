from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import Optional, List
from datetime import datetime

from models import (
    User, UserCreate, UserLogin, UserResponse, Token,
    Content, WatchHistory
)
from auth import get_password_hash, verify_password, create_access_token, verify_token
import mock_data

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Auth dependency
async def get_current_user(authorization: Optional[str] = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing")
    
    try:
        token = authorization.replace("Bearer ", "")
        payload = verify_token(token)
        if not payload:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        user = await db.users.find_one({"email": payload.get("sub")}, {"_id": 0})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid authentication")

# Auth Routes
@api_router.post("/auth/register", response_model=Token)
async def register(user_input: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_input.email}, {"_id": 0})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    existing_username = await db.users.find_one({"username": user_input.username}, {"_id": 0})
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create user
    password_hash = get_password_hash(user_input.password)
    user_dict = user_input.model_dump()
    user_dict.pop("password")
    user = User(**user_dict, password_hash=password_hash)
    
    doc = user.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.users.insert_one(doc)
    
    # Create token
    access_token = create_access_token(data={"sub": user.email})
    user_response = UserResponse(**user.model_dump())
    
    return Token(access_token=access_token, token_type="bearer", user=user_response)

@api_router.post("/auth/login", response_model=Token)
async def login(user_input: UserLogin):
    user = await db.users.find_one({"email": user_input.email}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(user_input.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Convert ISO string to datetime if needed
    if isinstance(user['created_at'], str):
        user['created_at'] = datetime.fromisoformat(user['created_at'])
    
    access_token = create_access_token(data={"sub": user["email"]})
    user_obj = User(**user)
    user_response = UserResponse(**user_obj.model_dump())
    
    return Token(access_token=access_token, token_type="bearer", user=user_response)

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    if isinstance(current_user['created_at'], str):
        current_user['created_at'] = datetime.fromisoformat(current_user['created_at'])
    user = User(**current_user)
    return UserResponse(**user.model_dump())

# Platform Routes
@api_router.get("/platforms")
async def get_platforms():
    return mock_data.get_all_platforms()

# Content Routes
@api_router.get("/contents")
async def get_contents(platform: Optional[str] = None, genre: Optional[str] = None):
    if platform:
        return mock_data.get_content_by_platform(platform)
    elif genre:
        return mock_data.get_content_by_genre(genre)
    return mock_data.get_all_contents()

@api_router.get("/contents/top")
async def get_top_contents(type: Optional[str] = None, limit: int = 10):
    return mock_data.get_top_content(type, limit)

@api_router.get("/contents/new")
async def get_new_contents():
    return mock_data.get_new_content()

@api_router.get("/contents/search")
async def search_contents(q: str):
    return mock_data.search_content(q)

@api_router.get("/contents/{content_id}")
async def get_content(content_id: str):
    content = mock_data.get_content_by_id(content_id)
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    return content

# Watch History Routes
@api_router.post("/watch-history")
async def add_to_watch_history(
    content_id: str,
    current_user: dict = Depends(get_current_user)
):
    history = WatchHistory(
        user_id=current_user["id"],
        content_id=content_id
    )
    
    doc = history.model_dump()
    doc['watched_at'] = doc['watched_at'].isoformat()
    
    await db.watch_history.insert_one(doc)
    
    # Add to user's watch history
    await db.users.update_one(
        {"id": current_user["id"]},
        {"$addToSet": {"watch_history": content_id}}
    )
    
    return {"message": "Added to watch history"}

@api_router.get("/watch-history")
async def get_watch_history(current_user: dict = Depends(get_current_user)):
    history_docs = await db.watch_history.find(
        {"user_id": current_user["id"]},
        {"_id": 0}
    ).sort("watched_at", -1).limit(20).to_list(20)
    
    # Get content details for each history item
    results = []
    for h in history_docs:
        content = mock_data.get_content_by_id(h["content_id"])
        if content:
            results.append({
                "watched_at": h["watched_at"],
                "content": content
            })
    
    return results

# Favorites Routes
@api_router.post("/favorites/{content_id}")
async def add_to_favorites(
    content_id: str,
    current_user: dict = Depends(get_current_user)
):
    content = mock_data.get_content_by_id(content_id)
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    
    await db.users.update_one(
        {"id": current_user["id"]},
        {"$addToSet": {"favorites": content_id}}
    )
    
    return {"message": "Added to favorites"}

@api_router.delete("/favorites/{content_id}")
async def remove_from_favorites(
    content_id: str,
    current_user: dict = Depends(get_current_user)
):
    await db.users.update_one(
        {"id": current_user["id"]},
        {"$pull": {"favorites": content_id}}
    )
    
    return {"message": "Removed from favorites"}

@api_router.get("/favorites")
async def get_favorites(current_user: dict = Depends(get_current_user)):
    user = await db.users.find_one({"id": current_user["id"]}, {"_id": 0})
    favorites = user.get("favorites", [])
    
    results = []
    for content_id in favorites:
        content = mock_data.get_content_by_id(content_id)
        if content:
            results.append(content)
    
    return results

# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()