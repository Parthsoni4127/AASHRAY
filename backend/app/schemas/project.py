from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ProjectCreate(BaseModel):
    title: str
    description: Optional[str] = None
    property_type: Optional[str] = None
    design_style: Optional[str] = None

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    property_type: Optional[str] = None
    design_style: Optional[str] = None
    status: Optional[str] = None

class ProjectResponse(BaseModel):
    id: str
    user_id: str
    title: str
    description: Optional[str] = None
    property_type: Optional[str] = None
    design_style: Optional[str] = None
    status: str
    created_at: datetime
    updated_at: datetime

class DesignRequest(BaseModel):
    project_id: str
    description: str
    style_preferences: List[str] = []
    room_dimensions: Optional[str] = None
    additional_notes: Optional[str] = None

class DesignAnalyzeRequest(BaseModel):
    description: str
    style_preferences: List[str] = []
    room_dimensions: Optional[str] = None
    property_type: Optional[str] = None
    room_type: Optional[str] = None
