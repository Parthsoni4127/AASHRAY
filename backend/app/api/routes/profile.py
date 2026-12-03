from fastapi import APIRouter, Header, HTTPException
from typing import Optional
from app.core.database import get_supabase
from pydantic import BaseModel

router = APIRouter(prefix="/profile", tags=["profile"])

class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None

@router.get("/")
async def get_profile(authorization: Optional[str] = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return {"message": "Profile endpoint - integrate with Supabase auth"}

@router.patch("/")
async def update_profile(update: ProfileUpdate, authorization: Optional[str] = Header(None)):
    db = get_supabase()
    if not db:
        raise HTTPException(status_code=503, detail="Database not configured")
    return {"message": "Profile updated"}
