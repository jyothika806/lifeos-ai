export interface AnalysisResult {
  goals: string[];
  skills: string[];
  events: string[];
  tasks: string[];
  deadlines: string[];
}

export interface Node {
  id: string;
  title: string;
  type: 'goal' | 'skill' | 'event' | 'task' | 'deadline';
  status: 'pending' | 'in-progress' | 'completed';
}

export interface Edge {
  source: string;
  target: string;
}

export interface ItemCharacteristics {
  type: string;
  has_numeric: boolean;
  numeric_value?: number;
  numeric_unit?: string;
  keywords_found: string[];
  time_sensitive: boolean;
  learning_related: boolean;
  practice_related: boolean;
}

export interface ItemExplanation {
  item: string;
  type: string;
  effort: number;
  complexity: 'low' | 'medium' | 'high' | 'critical';
  summary: string;
  reasoning_points: string[];
  characteristics: ItemCharacteristics;
}

export interface ItemEffort {
  item: string;
  type: string;
  effort: number;
  complexity: 'low' | 'medium' | 'high' | 'critical';
  explanation: ItemExplanation;
}

export interface WorkloadBreakdown {
  goals: number;
  skills: number;
  tasks: number;
  events: number;
}

export interface ConflictMetrics {
  workload_percentage: number;
  burnout_risk_score: number;
  completion_probability: number;
  conflict_severity: 'Low' | 'Medium' | 'High' | 'Critical';
  required_hours: number;
  available_hours: number;
  over_capacity_hours: number;
}

export interface ConflictAnalysis {
  metrics: ConflictMetrics;
  workload_breakdown: WorkloadBreakdown;
  item_details: ItemEffort[];
  warnings: string[];
}

export interface OptimizationChange {
  type: string;
  description: string;
  impact: string;
}

export interface OptimizationImprovements {
  workload_reduction_percent: number;
  burnout_reduction_percent: number;
  completion_improvement_percent: number;
  items_removed: number;
}

export interface OptimizationComparison {
  before: {
    metrics: ConflictMetrics;
    workload_breakdown: WorkloadBreakdown;
    item_count: number;
  };
  after: {
    metrics: ConflictMetrics;
    workload_breakdown: WorkloadBreakdown;
    item_count: number;
    optimized_analysis: AnalysisResult;
  };
  changes: OptimizationChange[];
  improvements: OptimizationImprovements;
}

export interface OptimizationResponse {
  comparison: OptimizationComparison;
}

export interface MatrixItem {
  item: string;
  type: string;
  urgency: number;
  importance: number;
}

export interface EisenhowerMatrix {
  urgent_important: MatrixItem[];
  important_not_urgent: MatrixItem[];
  urgent_not_important: MatrixItem[];
  neither: MatrixItem[];
}

export interface EisenhowerResponse {
  matrix: EisenhowerMatrix;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface TimelineItem {
  month: string;
  items: string[];
}
