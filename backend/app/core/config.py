from pydantic_settings import BaseSettings
from pydantic import field_validator
from typing import List, Union

class Settings(BaseSettings):
    supabase_url: str = ""
    supabase_service_key: str = ""
    gemini_api_key: str = ""
    jwt_secret: str = "dev-secret-change-in-production"
    cors_origins: Union[List[str], str] = ["http://localhost:5173"]
    port: int = 8000

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, v):
        if isinstance(v, str):
            v = v.strip()
            if not v:
                return ["http://localhost:5173"]
            if v.startswith("["):
                import json
                return json.loads(v)
            return [origin.strip() for origin in v.split(",") if origin.strip()]
        return v

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
