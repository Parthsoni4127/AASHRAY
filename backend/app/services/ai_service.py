import google.generativeai as genai
from app.core.config import settings
from typing import Optional, List
import logging

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """You are Aashray AI Architect — a world-class AI assistant specializing in:
- Home architecture and structural design
- Interior design across all styles (Modern, Luxury, Scandinavian, Japandi, etc.)
- Exterior architecture and facade design
- Space planning and optimization
- Furniture selection and arrangement
- Lighting design (natural and artificial)
- Material selection and finishes
- Color theory for interiors and exteriors
- Vastu Shastra guidance (traditional Indian architecture)
- Garden and landscape design
- Balcony and outdoor space design

You provide detailed, professional, actionable design recommendations.
Always be specific with product types, dimensions, colors, and materials.
When discussing Vastu, present it as traditional guidance, not scientifically proven.
Be warm, professional, and inspirational in tone.
Format responses with clear sections when appropriate."""

def get_ai_client():
    if not settings.gemini_api_key:
        return None
    genai.configure(api_key=settings.gemini_api_key)
    return genai.GenerativeModel('gemini-1.5-pro')

async def generate_design_response(
    user_message: str,
    history: Optional[List[dict]] = None
) -> str:
    model = get_ai_client()
    if not model:
        return "AI service is not configured. Please add your GEMINI_API_KEY to the backend .env file."
    
    try:
        chat = model.start_chat(history=history or [])
        response = await chat.send_message_async(
            f"{SYSTEM_PROMPT}\n\nUser: {user_message}"
        )
        return response.text
    except Exception as e:
        logger.error(f"AI generation error: {e}")
        return f"I'm having trouble generating a response right now. Please try again."

async def analyze_design_request(
    description: str,
    style_preferences: List[str],
    room_dimensions: Optional[str] = None,
    property_type: Optional[str] = None,
    room_type: Optional[str] = None,
) -> dict:
    model = get_ai_client()
    if not model:
        return {
            "recommendations": "AI service not configured. Add GEMINI_API_KEY to enable AI-powered design recommendations.",
            "furniture": [],
            "colors": [],
            "materials": [],
            "lighting": [],
            "generated": False,
        }
    
    prompt = f"""As an expert interior/architectural designer, analyze this design request and provide detailed recommendations:

Property Type: {property_type or 'Residential'}
Room Type: {room_type or 'Living Space'}
Description: {description}
Style Preferences: {', '.join(style_preferences) if style_preferences else 'Modern'}
Room Dimensions: {room_dimensions or 'Not specified'}

Provide:
1. Overall design concept and approach
2. Specific furniture recommendations (type, style, placement)
3. Color palette (primary, secondary, accent colors with hex codes)
4. Material recommendations (flooring, walls, ceiling)
5. Lighting plan (types, placement, ambiance)
6. Key design elements to incorporate

Format as a comprehensive design brief."""
    
    try:
        response = await model.generate_content_async(prompt)
        return {
            "recommendations": response.text,
            "generated": True
        }
    except Exception as e:
        logger.error(f"Design analysis error: {e}")
        return {"recommendations": str(e), "generated": False}
