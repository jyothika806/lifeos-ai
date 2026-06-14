from fastapi import APIRouter, HTTPException
from models.schema import OptimizationRequest, OptimizationResponse
from services.optimization_engine import OptimizationEngine

router = APIRouter()
optimization_engine = OptimizationEngine()

@router.post("/optimize", response_model=OptimizationResponse)
async def optimize_plan(request: OptimizationRequest):
    """Generate optimized plan and compare with original"""
    try:
        analysis_dict = request.analysis.dict()
        result = optimization_engine.optimize_plan(analysis_dict, request.availableHours)
        return {"comparison": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
