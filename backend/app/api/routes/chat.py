from fastapi import APIRouter, HTTPException
from app.schemas.chat import ChatMessageCreate, ChatResponse
from app.services.ai_service import generate_design_response
from app.core.database import get_supabase
import uuid

router = APIRouter(prefix="/chat", tags=["chat"])

@router.post("/message", response_model=ChatResponse)
async def send_message(message: ChatMessageCreate):
    db = get_supabase()
    if db:
        db.table("chat_messages").insert({
            "session_id": message.session_id,
            "role": "user",
            "content": message.content
        }).execute()
    
    response_text = await generate_design_response(message.content)
    
    if db:
        db.table("chat_messages").insert({
            "session_id": message.session_id,
            "role": "assistant",
            "content": response_text
        }).execute()
    
    return ChatResponse(message=response_text, session_id=message.session_id)

@router.get("/history/{session_id}")
async def get_chat_history(session_id: str):
    db = get_supabase()
    if not db:
        return []
    result = db.table("chat_messages").select("*").eq("session_id", session_id).order("created_at").execute()
    return result.data
