from typing import Dict, List

class RiskEngine:
    def analyze_conflicts(self, analysis: Dict, available_hours: int) -> Dict:
        """Analyze workload conflicts and risks"""
        # Estimate required hours based on analysis
        goals_hours = len(analysis.get("goals", [])) * 10
        skills_hours = len(analysis.get("skills", [])) * 5
        tasks_hours = len(analysis.get("tasks", [])) * 3
        events_hours = len(analysis.get("events", [])) * 2
        
        required_hours = goals_hours + skills_hours + tasks_hours + events_hours
        
        # Determine conflict level
        if required_hours > available_hours * 2:
            conflict_level = "high"
        elif required_hours > available_hours:
            conflict_level = "medium"
        else:
            conflict_level = "low"
        
        # Generate warnings
        warnings = []
        if conflict_level == "high":
            warnings.append(f"Your current plan exceeds capacity by {int((required_hours / available_hours - 1) * 100)}%")
            warnings.append("Risk of burnout detected")
            warnings.append("Too many simultaneous priorities")
        elif conflict_level == "medium":
            warnings.append("Your plan is approaching capacity limits")
            warnings.append("Consider prioritizing key goals")
        
        return {
            "availableHours": available_hours,
            "requiredHours": required_hours,
            "conflictLevel": conflict_level,
            "warnings": warnings
        }
