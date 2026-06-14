from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analyze, conflict, optimize, timeline, youtube, optimization, eisenhower
import os

app = FastAPI(title="LifeOS AI Backend")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(analyze.router, prefix="/api", tags=["analyze"])
app.include_router(conflict.router, prefix="/api", tags=["conflict"])
app.include_router(optimize.router, prefix="/api", tags=["optimize"])
app.include_router(timeline.router, prefix="/api", tags=["timeline"])
app.include_router(youtube.router, prefix="/api", tags=["youtube"])
app.include_router(optimization.router, prefix="/api", tags=["optimization"])
app.include_router(eisenhower.router, prefix="/api", tags=["eisenhower"])

@app.get("/")
async def root():
    return {"message": "LifeOS AI Backend API"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
