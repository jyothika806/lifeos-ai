from fastapi import APIRouter, HTTPException
from models.schema import OptimizeRequest, OptimizeResponse
from services.gemini_service import GeminiService

router = APIRouter()
gemini_service = GeminiService()

@router.post("/optimize", response_model=OptimizeResponse)
async def optimize_plan(request: OptimizeRequest):
    """Generate AI-powered recommendations"""
    try:
        analysis_dict = request.analysis.dict()
        recommendations = await gemini_service.generate_recommendations(analysis_dict)
        return {"recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
