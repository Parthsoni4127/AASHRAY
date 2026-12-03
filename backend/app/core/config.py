from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    supabase_url: str = ""
    supabase_service_key: str = ""
    gemini_api_key: str = ""
    jwt_secret: str = "dev-secret-change-in-production"
    cors_origins: List[str] = ["http://localhost:5173"]
    port: int = 8000
    
    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
