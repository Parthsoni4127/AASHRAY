import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routes import projects, chat, uploads, profile

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Aashray API",
    description="AI-Powered Architecture & Home Design Platform API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects.router, prefix="/api/v1")
app.include_router(chat.router, prefix="/api/v1")
app.include_router(uploads.router, prefix="/api/v1")
app.include_router(profile.router, prefix="/api/v1")

@app.get("/")
@app.get("/api/")
async def root():
    return {
        "name": "Aashray API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }

@app.get("/health")
@app.get("/api/health")
async def health():
    from app.core.database import get_supabase
    db = get_supabase()
    return {
        "status": "healthy",
        "database": "connected" if db else "not configured",
        "ai": "configured" if settings.gemini_api_key else "not configured"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=settings.port, reload=True)
