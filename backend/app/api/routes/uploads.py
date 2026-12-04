from fastapi import APIRouter, UploadFile, File, HTTPException, Header
from typing import Optional
from app.core.database import get_supabase
import uuid, os

router = APIRouter(prefix="/uploads", tags=["uploads"])

ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
ALLOWED_VIDEO_TYPES = {"video/mp4", "video/webm", "video/mov"}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

@router.post("/media")
async def upload_media(
    file: UploadFile = File(...),
    project_id: Optional[str] = None,
    authorization: Optional[str] = Header(None)
):
    if file.content_type not in ALLOWED_IMAGE_TYPES | ALLOWED_VIDEO_TYPES:
        raise HTTPException(status_code=400, detail="Unsupported file type")
    
    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large (max 50MB)")
    
    safe_filename = os.path.basename(file.filename or "upload")
    db = get_supabase()
    if not db:
        return {"url": f"/placeholder/{safe_filename}", "file_name": safe_filename}
    
    file_ext = os.path.splitext(safe_filename)[1]
    folder = project_id or "general"
    file_path = f"projects/{folder}/{uuid.uuid4()}{file_ext}"
    
    db.storage.from_("project-media").upload(file_path, content, {"content-type": file.content_type})
    public_url = db.storage.from_("project-media").get_public_url(file_path)
    
    file_type = "image" if file.content_type in ALLOWED_IMAGE_TYPES else "video"
    if project_id:
        db.table("project_media").insert({
            "project_id": project_id,
            "file_url": public_url,
            "file_type": file_type,
            "file_name": safe_filename
        }).execute()
    
    return {"url": public_url, "file_name": safe_filename, "file_type": file_type}
