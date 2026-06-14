from typing import Dict, List, Tuple
import re
from config.effort_config import (
    EFFORT_BASE,
    COMPLEXITY_MULTIPLIERS,
    COMPLEXITY_KEYWORDS,
    SEVERITY_THRESHOLDS,
    BURNOUT_RISK_WEIGHTS,
    COMPLETION_PROBABILITY_THRESHOLDS,
    DEFAULT_EFFORT,
    MAX_NUMERIC_MULTIPLIER,
)
from services.explanation_generator import ExplanationGenerator

class WorkloadEstimator:
    """
    Sophisticated workload estimation engine that calculates effort hours
    based on task type, complexity, and context.
    Uses configurable effort estimates from config/effort_config.py
    Includes explainable AI layer for effort estimates.
    """
    
    def __init__(self):
        self.item_efforts = []
        self.explanation_generator = ExplanationGenerator()
    
    def detect_complexity(self, text: str) -> str:
        """Detect complexity level from text keywords"""
        text_lower = text.lower()
        
        for keyword in COMPLEXITY_KEYWORDS['critical']:
            if keyword in text_lower:
                return 'critical'
        
        for keyword in COMPLEXITY_KEYWORDS['high']:
            if keyword in text_lower:
                return 'high'
        
        return 'medium'
    
    def extract_numeric_value(self, text: str) -> int:
        """Extract numeric values from text (e.g., '100 problems' -> 100)"""
        numbers = re.findall(r'\d+', text)
        if numbers:
            return int(numbers[0])
        return 1
    
    def estimate_item_effort(self, item: str, item_type: str) -> Tuple[float, str]:
        """
        Estimate effort hours for a single item based on type and content.
        
        Returns:
            (effort_hours, complexity_level)
        """
        item_lower = item.lower()
        complexity = self.detect_complexity(item)
        
        # Find matching base effort
        base_effort = DEFAULT_EFFORT
        for keyword, effort in EFFORT_BASE.items():
            if keyword in item_lower:
                base_effort = effort
                break
        
        # Check for numeric multipliers (e.g., "100 problems")
        numeric_value = self.extract_numeric_value(item)
        if numeric_value > 1:
            # Scale effort based on quantity, but with diminishing returns
            multiplier = min(numeric_value / 10, MAX_NUMERIC_MULTIPLIER)
            base_effort *= multiplier
        
        # Apply complexity multiplier
        complexity_multiplier = COMPLEXITY_MULTIPLIERS[complexity]
        total_effort = base_effort * complexity_multiplier
        
        return round(total_effort, 2), complexity
    
    def calculate_workload(self, analysis: Dict) -> Dict:
        """
        Calculate total workload from analysis results with explanations.
        
        Returns:
            Dictionary with detailed workload breakdown and explanations
        """
        self.item_efforts = []
        total_effort = 0.0
        
        # Process goals
        goals_effort = 0.0
        for goal in analysis.get('goals', []):
            effort, complexity = self.estimate_item_effort(goal, 'goal')
            goals_effort += effort
            explanation = self.explanation_generator.generate_explanation(goal, 'goal', effort, complexity)
            self.item_efforts.append({
                'item': goal,
                'type': 'goal',
                'effort': effort,
                'complexity': complexity,
                'explanation': explanation
            })
        
        # Process skills
        skills_effort = 0.0
        for skill in analysis.get('skills', []):
            effort, complexity = self.estimate_item_effort(skill, 'skill')
            skills_effort += effort
            explanation = self.explanation_generator.generate_explanation(skill, 'skill', effort, complexity)
            self.item_efforts.append({
                'item': skill,
                'type': 'skill',
                'effort': effort,
                'complexity': complexity,
                'explanation': explanation
            })
        
        # Process tasks
        tasks_effort = 0.0
        for task in analysis.get('tasks', []):
            effort, complexity = self.estimate_item_effort(task, 'task')
            tasks_effort += effort
            explanation = self.explanation_generator.generate_explanation(task, 'task', effort, complexity)
            self.item_efforts.append({
                'item': task,
                'type': 'task',
                'effort': effort,
                'complexity': complexity,
                'explanation': explanation
            })
        
        # Process events
        events_effort = 0.0
        for event in analysis.get('events', []):
            effort, complexity = self.estimate_item_effort(event, 'event')
            events_effort += effort
            explanation = self.explanation_generator.generate_explanation(event, 'event', effort, complexity)
            self.item_efforts.append({
                'item': event,
                'type': 'event',
                'effort': effort,
                'complexity': complexity,
                'explanation': explanation
            })
        
        total_effort = goals_effort + skills_effort + tasks_effort + events_effort
        
        return {
            'total_effort': round(total_effort, 2),
            'breakdown': {
                'goals': round(goals_effort, 2),
                'skills': round(skills_effort, 2),
                'tasks': round(tasks_effort, 2),
                'events': round(events_effort, 2),
            },
            'items': self.item_efforts
        }
    
    def calculate_metrics(self, workload: Dict, available_hours: int) -> Dict:
        """
        Calculate advanced metrics based on workload and available hours.
        
        Returns:
            Dictionary with calculated metrics
        """
        required_hours = workload['total_effort']
        available = float(available_hours)
        
        # Workload Percentage
        if available > 0:
            workload_percentage = (required_hours / available) * 100
        else:
            workload_percentage = float('inf')
        
        # Burnout Risk Score (0-100)
        # Based on how much over capacity and item complexity
        over_capacity = max(0, required_hours - available)
        capacity_ratio = over_capacity / max(available, 1)
        
        # Calculate average complexity
        if workload['items']:
            complexity_scores = {
                'low': 0.25,
                'medium': 0.5,
                'high': 0.75,
                'critical': 1.0
            }
            avg_complexity = sum(
                complexity_scores.get(item['complexity'], 0.5) 
                for item in workload['items']
            ) / len(workload['items'])
        else:
            avg_complexity = 0.5
        
        # Burnout risk combines capacity ratio and complexity
        burnout_risk = min(100, (capacity_ratio * BURNOUT_RISK_WEIGHTS['capacity_ratio'] * 100) + (avg_complexity * BURNOUT_RISK_WEIGHTS['complexity'] * 100))
        
        # Goal Completion Probability (0-100)
        # Inversely related to workload percentage
        if workload_percentage <= 100:
            completion_prob = 100 - (workload_percentage * 0.3)
        elif workload_percentage <= 150:
            completion_prob = COMPLETION_PROBABILITY_THRESHOLDS['high'] - ((workload_percentage - 100) * 0.8)
        elif workload_percentage <= 200:
            completion_prob = COMPLETION_PROBABILITY_THRESHOLDS['moderate'] - ((workload_percentage - 150) * 0.5)
        else:
            completion_prob = max(COMPLETION_PROBABILITY_THRESHOLDS['low'], COMPLETION_PROBABILITY_THRESHOLDS['low'] - ((workload_percentage - 200) * 0.1))
        
        completion_prob = max(5, min(100, completion_prob))
        
        # Conflict Severity
        if workload_percentage <= SEVERITY_THRESHOLDS['Low']:
            severity = 'Low'
        elif workload_percentage <= SEVERITY_THRESHOLDS['Medium']:
            severity = 'Medium'
        elif workload_percentage <= SEVERITY_THRESHOLDS['High']:
            severity = 'High'
        else:
            severity = 'Critical'
        
        return {
            'workload_percentage': round(workload_percentage, 1),
            'burnout_risk_score': round(burnout_risk, 1),
            'completion_probability': round(completion_prob, 1),
            'conflict_severity': severity,
            'required_hours': round(required_hours, 2),
            'available_hours': available,
            'over_capacity_hours': round(max(0, required_hours - available), 2),
        }
    
    def generate_warnings(self, metrics: Dict, workload: Dict) -> List[str]:
        """Generate contextual warnings based on metrics"""
        warnings = []
        
        # Capacity warnings
        if metrics['workload_percentage'] > 200:
            warnings.append(f"⚠️ CRITICAL: Workload exceeds capacity by {metrics['workload_percentage'] - 100:.0f}%")
        elif metrics['workload_percentage'] > 150:
            warnings.append(f"🔴 HIGH RISK: Workload exceeds capacity by {metrics['workload_percentage'] - 100:.0f}%")
        elif metrics['workload_percentage'] > 100:
            warnings.append(f"⚡ WARNING: Workload exceeds capacity by {metrics['workload_percentage'] - 100:.0f}%")
        
        # Burnout warnings
        if metrics['burnout_risk_score'] > 80:
            warnings.append("🚨 EXTREME BURNOUT RISK: Immediate action required")
        elif metrics['burnout_risk_score'] > 60:
            warnings.append("⚠️ HIGH BURNOUT RISK: Consider reducing commitments")
        elif metrics['burnout_risk_score'] > 40:
            warnings.append("⚡ MODERATE BURNOUT RISK: Monitor workload closely")
        
        # Completion probability warnings
        if metrics['completion_probability'] < 30:
            warnings.append("📉 LOW COMPLETION PROBABILITY: Most goals will likely fail")
        elif metrics['completion_probability'] < 50:
            warnings.append("📊 MODERATE COMPLETION PROBABILITY: Prioritize key goals")
        
        # Complexity warnings
        critical_items = [item for item in workload['items'] if item['complexity'] == 'critical']
        if critical_items:
            warnings.append(f"🎯 {len(critical_items)} critical complexity items detected")
        
        high_complexity_items = [item for item in workload['items'] if item['complexity'] == 'high']
        if len(high_complexity_items) > 2:
            warnings.append(f"⚡ {len(high_complexity_items)} high complexity items may overwhelm")
        
        return warnings
    
    def analyze(self, analysis: Dict, available_hours: int) -> Dict:
        """
        Main analysis function that combines all calculations.
        
        Returns:
            Complete conflict analysis with all metrics
        """
        workload = self.calculate_workload(analysis)
        metrics = self.calculate_metrics(workload, available_hours)
        warnings = self.generate_warnings(metrics, workload)
        
        return {
            'metrics': metrics,
            'workload_breakdown': workload['breakdown'],
            'item_details': workload['items'],
            'warnings': warnings,
        }
