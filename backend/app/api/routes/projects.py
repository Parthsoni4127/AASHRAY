from fastapi import APIRouter, HTTPException, Depends, Header
from typing import List, Optional
from app.schemas.project import ProjectCreate, ProjectUpdate, ProjectResponse, DesignRequest, DesignAnalyzeRequest
from app.core.database import get_supabase
from app.services.ai_service import analyze_design_request
import logging

router = APIRouter(prefix="/projects", tags=["projects"])
logger = logging.getLogger(__name__)

def get_user_id(authorization: Optional[str] = Header(None)) -> str:
    if not authorization:
        raise HTTPException(status_code=401, detail="Not authenticated")
    # In production, validate JWT token from Supabase
    # For development, extract from Bearer token
    token = authorization.replace("Bearer ", "")
    return token  # Simplified - real implementation validates JWT

@router.get("/", response_model=List[dict])
async def list_projects(user_id: str = Depends(get_user_id)):
    db = get_supabase()
    if not db:
        return []
    result = db.table("projects").select("*").eq("user_id", user_id).order("created_at", desc=True).execute()
    return result.data

@router.post("/", response_model=dict, status_code=201)
async def create_project(project: ProjectCreate, user_id: str = Depends(get_user_id)):
    db = get_supabase()
    if not db:
        raise HTTPException(status_code=503, detail="Database not configured")
    data = {
        "user_id": user_id,
        "title": project.title,
        "description": project.description,
        "property_type": project.property_type,
        "design_style": project.design_style,
        "status": "draft"
    }
    result = db.table("projects").insert(data).execute()
    return result.data[0]

@router.get("/{project_id}", response_model=dict)
async def get_project(project_id: str, user_id: str = Depends(get_user_id)):
    db = get_supabase()
    if not db:
        raise HTTPException(status_code=503, detail="Database not configured")
    result = db.table("projects").select("*, project_media(*), design_results(*)").eq("id", project_id).eq("user_id", user_id).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Project not found")
    return result.data[0]

@router.patch("/{project_id}", response_model=dict)
async def update_project(project_id: str, update: ProjectUpdate, user_id: str = Depends(get_user_id)):
    db = get_supabase()
    if not db:
        raise HTTPException(status_code=503, detail="Database not configured")
    data = update.model_dump(exclude_none=True)
    result = db.table("projects").update(data).eq("id", project_id).eq("user_id", user_id).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Project not found")
    return result.data[0]

@router.delete("/{project_id}", status_code=204)
async def delete_project(project_id: str, user_id: str = Depends(get_user_id)):
    db = get_supabase()
    if not db:
        raise HTTPException(status_code=503, detail="Database not configured")
    db.table("projects").delete().eq("id", project_id).eq("user_id", user_id).execute()

@router.post("/ai-analyze", response_model=dict)
async def analyze_design_standalone(request: DesignAnalyzeRequest):
    return await analyze_design_request(
        description=request.description,
        style_preferences=request.style_preferences,
        room_dimensions=request.room_dimensions,
        property_type=request.property_type,
        room_type=request.room_type,
    )

@router.post("/{project_id}/design-request", response_model=dict)
async def submit_design_request(
    project_id: str,
    request: DesignRequest,
    user_id: str = Depends(get_user_id)
):
    result = await analyze_design_request(
        description=request.description,
        style_preferences=request.style_preferences,
        room_dimensions=request.room_dimensions,
    )
    db = get_supabase()
    if db:
        db.table("design_results").insert({
            "project_id": project_id,
            "result_type": "recommendation",
            "content": result
        }).execute()
        db.table("projects").update({"status": "completed"}).eq("id", project_id).execute()
    return result
