from fastapi import APIRouter, HTTPException
from models.schema import ConflictRequest, ConflictAnalysis
from services.workload_estimator import WorkloadEstimator

router = APIRouter()
workload_estimator = WorkloadEstimator()

@router.post("/conflict", response_model=ConflictAnalysis)
async def analyze_conflicts(request: ConflictRequest):
    """Analyze workload conflicts and risks with advanced estimation"""
    try:
        analysis_dict = request.analysis.dict()
        result = workload_estimator.analyze(analysis_dict, request.availableHours)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
