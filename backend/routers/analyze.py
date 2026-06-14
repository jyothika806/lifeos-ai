from fastapi import APIRouter, HTTPException
from models.schema import AnalysisRequest, AnalysisResult
from services.gemini_service import GeminiService

router = APIRouter()
gemini_service = GeminiService()

@router.post("/analyze", response_model=AnalysisResult)
async def analyze_text(request: AnalysisRequest):
    """Analyze user text and extract structured information"""
    try:
        result = await gemini_service.analyze_text(request.text)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
