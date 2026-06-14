from pydantic import BaseModel
from typing import List, Optional, Dict
class AnalysisRequest(BaseModel):
    text: str

class AnalysisResult(BaseModel):
    goals: List[str]
    skills: List[str]
    events: List[str]
    tasks: List[str]
    deadlines: List[str]

class ConflictRequest(BaseModel):
    analysis: AnalysisResult
    availableHours: int

class ItemCharacteristics(BaseModel):
    type: str
    has_numeric: bool
    numeric_value: Optional[int] = None
    numeric_unit: Optional[str] = None
    keywords_found: List[str] = []
    time_sensitive: bool = False
    learning_related: bool = False
    practice_related: bool = False

class ItemExplanation(BaseModel):
    item: str
    type: str
    effort: float
    complexity: str
    summary: str
    reasoning_points: List[str]
    characteristics: ItemCharacteristics

class ItemEffort(BaseModel):
    item: str
    type: str
    effort: float
    complexity: str
    explanation: ItemExplanation

class WorkloadBreakdown(BaseModel):
    goals: float
    skills: float
    tasks: float
    events: float

class ConflictMetrics(BaseModel):
    workload_percentage: float
    burnout_risk_score: float
    completion_probability: float
    conflict_severity: str
    required_hours: float
    available_hours: float
    over_capacity_hours: float

class ConflictAnalysis(BaseModel):
    metrics: ConflictMetrics
    workload_breakdown: WorkloadBreakdown
    item_details: List[ItemEffort]
    warnings: List[str]

class OptimizeRequest(BaseModel):
    analysis: AnalysisResult

class Recommendation(BaseModel):
    id: str
    title: str
    description: str
    priority: str

class OptimizeResponse(BaseModel):
    recommendations: List[Recommendation]

class TimelineRequest(BaseModel):
    analysis: AnalysisResult

class TimelineItem(BaseModel):
    month: str
    items: List[str]

class TimelineResponse(BaseModel):
    timeline: List[TimelineItem]

class YouTubeRequest(BaseModel):
    url: str

class YouTubeResponse(BaseModel):
    actions: List[str]

class OptimizationRequest(BaseModel):
    analysis: AnalysisResult
    availableHours: int

class OptimizationChange(BaseModel):
    type: str
    description: str
    impact: str

class OptimizationImprovements(BaseModel):
    workload_reduction_percent: float
    burnout_reduction_percent: float
    completion_improvement_percent: float
    items_removed: float

class OptimizationComparison(BaseModel):
    before: Dict
    after: Dict
    changes: List[OptimizationChange]
    improvements: OptimizationImprovements

class OptimizationResponse(BaseModel):
    comparison: OptimizationComparison

class MatrixItem(BaseModel):
    item: str
    type: str
    urgency: float
    importance: float

class EisenhowerMatrix(BaseModel):
    urgent_important: List[MatrixItem]
    important_not_urgent: List[MatrixItem]
    urgent_not_important: List[MatrixItem]
    neither: List[MatrixItem]

class EisenhowerRequest(BaseModel):
    analysis: AnalysisResult

class EisenhowerResponse(BaseModel):
    matrix: EisenhowerMatrix
