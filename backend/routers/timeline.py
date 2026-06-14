from fastapi import APIRouter, HTTPException
from models.schema import TimelineRequest, TimelineResponse
from services.node_generator import NodeGenerator

router = APIRouter()
node_generator = NodeGenerator()

@router.post("/timeline", response_model=TimelineResponse)
async def generate_timeline(request: TimelineRequest):
    """Generate a timeline roadmap"""
    try:
        analysis_dict = request.analysis.dict()
        timeline = node_generator.generate_timeline(analysis_dict)
        return {"timeline": timeline}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
