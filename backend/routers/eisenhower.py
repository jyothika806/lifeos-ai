from fastapi import APIRouter, HTTPException
from models.schema import EisenhowerRequest, EisenhowerResponse
from services.eisenhower_matrix import EisenhowerMatrix

router = APIRouter()
eisenhower_matrix = EisenhowerMatrix()

@router.post("/eisenhower", response_model=EisenhowerResponse)
async def classify_matrix(request: EisenhowerRequest):
    """Classify items into Eisenhower Matrix quadrants"""
    try:
        analysis_dict = request.analysis.dict()
        result = eisenhower_matrix.classify_analysis(analysis_dict)
        return {"matrix": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
