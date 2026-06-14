from fastapi import APIRouter, HTTPException
from models.schema import YouTubeRequest, YouTubeResponse
from services.youtube_service import YouTubeService

router = APIRouter()
youtube_service = YouTubeService()

@router.post("/youtube", response_model=YouTubeResponse)
async def extract_youtube_actions(request: YouTubeRequest):
    """Extract action items from a YouTube video"""
    try:
        actions = await youtube_service.extract_actions(request.url)
        return {"actions": actions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
