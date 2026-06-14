from typing import Dict, List, Tuple
from services.workload_estimator import WorkloadEstimator

class OptimizationEngine:
    """
    Optimizes user plans by prioritizing goals, resolving conflicts,
    redistributing timelines, and balancing workload.
    """
    
    # Priority weights for different item types
    PRIORITY_WEIGHTS = {
        'goal': 1.0,
        'skill': 0.8,
        'task': 0.6,
        'event': 0.9,  # Events are time-sensitive
    }
    
    # Impact scores for common items
    IMPACT_SCORES = {
        'internship': 0.95,
        'job': 0.95,
        'resume': 0.9,
        'linkedin': 0.85,
        'interview': 0.95,
        'hackathon': 0.8,
        'exam': 0.95,
        'project': 0.85,
        'portfolio': 0.8,
        'dsa': 0.75,
        'algorithms': 0.75,
        'leetcode': 0.7,
        'networking': 0.65,
    }
    
    def __init__(self):
        self.workload_estimator = WorkloadEstimator()
    
    def calculate_item_priority(self, item: str, item_type: str) -> float:
        """Calculate priority score for an item (0-1)"""
        item_lower = item.lower()
        
        # Base priority from type
        base_priority = self.PRIORITY_WEIGHTS.get(item_type, 0.5)
        
        # Impact score from keywords
        impact_score = 0.5  # default
        for keyword, score in self.IMPACT_SCORES.items():
            if keyword in item_lower:
                impact_score = max(impact_score, score)
        
        # Combine base priority and impact score
        priority = (base_priority * 0.4) + (impact_score * 0.6)
        return round(priority, 2)
    
    def identify_removals(self, analysis: Dict, available_hours: int) -> List[Dict]:
        """Identify items that should be removed or deferred"""
        workload = self.workload_estimator.calculate_workload(analysis)
        required_hours = workload['total_effort']
        
        if required_hours <= available_hours:
            return []  # No removals needed
        
        over_capacity = required_hours - available_hours
        removals = []
        
        # Score all items for removal (low priority, low impact)
        scored_items = []
        for item in workload['items']:
            priority = self.calculate_item_priority(item['item'], item['type'])
            removal_score = 1.0 - priority  # Lower priority = higher removal score
            scored_items.append({
                'item': item['item'],
                'type': item['type'],
                'effort': item['effort'],
                'priority': priority,
                'removal_score': removal_score,
                'reason': self._get_removal_reason(item['item'], item['type'], priority)
            })
        
        # Sort by removal score (highest first)
        scored_items.sort(key=lambda x: x['removal_score'], reverse=True)
        
        # Select items to remove until within capacity
        removed_hours = 0
        for item in scored_items:
            if removed_hours >= over_capacity:
                break
            removals.append(item)
            removed_hours += item['effort']
        
        return removals
    
    def _get_removal_reason(self, item: str, item_type: str, priority: float) -> str:
        """Generate reason for removal recommendation"""
        if priority < 0.4:
            return "Low priority item with minimal impact on goals"
        elif item_type == 'skill':
            return "Can be deferred to later phase of career development"
        elif item_type == 'task':
            return "Non-critical task that can be postponed"
        elif 'practice' in item.lower() or 'problems' in item.lower():
            return "Practice volume can be reduced while maintaining core learning"
        else:
            return "Can be rescheduled to reduce current workload"
    
    def reduce_targets(self, analysis: Dict) -> Dict:
        """Reduce oversized targets (e.g., 100 problems -> 50 problems)"""
        optimized_analysis = {
            'goals': analysis.get('goals', []),
            'skills': [],
            'events': analysis.get('events', []),
            'tasks': analysis.get('tasks', []),
            'deadlines': analysis.get('deadlines', [])
        }
        
        for skill in analysis.get('skills', []):
            import re
            # Check if skill has numeric values
            if re.search(r'\d+', skill):
                # Reduce all numeric values by 50%
                reduced_skill = re.sub(r'\d+', lambda m: str(max(1, int(m.group(0)) // 2)), skill)
                optimized_analysis['skills'].append(reduced_skill)
            else:
                optimized_analysis['skills'].append(skill)
        
        return optimized_analysis
    
    def reorder_tasks(self, analysis: Dict) -> Dict:
        """Reorder tasks by priority and dependencies"""
        # Group items by type and calculate priority
        items_with_priority = []
        
        for goal in analysis.get('goals', []):
            priority = self.calculate_item_priority(goal, 'goal')
            items_with_priority.append({'item': goal, 'type': 'goal', 'priority': priority})
        
        for skill in analysis.get('skills', []):
            priority = self.calculate_item_priority(skill, 'skill')
            items_with_priority.append({'item': skill, 'type': 'skill', 'priority': priority})
        
        for task in analysis.get('tasks', []):
            priority = self.calculate_item_priority(task, 'task')
            items_with_priority.append({'item': task, 'type': 'task', 'priority': priority})
        
        # Sort by priority (highest first)
        items_with_priority.sort(key=lambda x: x['priority'], reverse=True)
        
        # Reconstruct analysis with prioritized order
        optimized_analysis = {
            'goals': [],
            'skills': [],
            'events': analysis.get('events', []),
            'tasks': [],
            'deadlines': analysis.get('deadlines', [])
        }
        
        for item in items_with_priority:
            if item['type'] == 'goal':
                optimized_analysis['goals'].append(item['item'])
            elif item['type'] == 'skill':
                optimized_analysis['skills'].append(item['item'])
            elif item['type'] == 'task':
                optimized_analysis['tasks'].append(item['item'])
        
        return optimized_analysis
    
    def spread_deadlines(self, analysis: Dict) -> Dict:
        """Spread deadlines to reduce concurrent workload"""
        # For MVP, we'll mark time-sensitive items for spreading
        optimized_analysis = analysis.copy()
        
        # Identify time-sensitive items
        time_sensitive = []
        other_items = []
        
        for event in analysis.get('events', []):
            if any(kw in event.lower() for kw in ['deadline', 'urgent', 'exam', 'hackathon']):
                time_sensitive.append(event)
            else:
                other_items.append(event)
        
        # Reorder with time-sensitive items first
        optimized_analysis['events'] = time_sensitive + other_items
        
        return optimized_analysis
    
    def focus_high_impact(self, analysis: Dict, available_hours: int) -> Dict:
        """Focus on highest impact activities"""
        # Calculate priority for all items
        all_items = []
        
        for goal in analysis.get('goals', []):
            priority = self.calculate_item_priority(goal, 'goal')
            all_items.append({'item': goal, 'type': 'goal', 'priority': priority})
        
        for skill in analysis.get('skills', []):
            priority = self.calculate_item_priority(skill, 'skill')
            all_items.append({'item': skill, 'type': 'skill', 'priority': priority})
        
        for task in analysis.get('tasks', []):
            priority = self.calculate_item_priority(task, 'task')
            all_items.append({'item': task, 'type': 'task', 'priority': priority})
        
        # Sort by priority and keep only high-impact items
        all_items.sort(key=lambda x: x['priority'], reverse=True)
        
        # Keep items until we reach capacity
        optimized_analysis = {
            'goals': [],
            'skills': [],
            'events': analysis.get('events', []),
            'tasks': [],
            'deadlines': analysis.get('deadlines', [])
        }
        
        current_hours = 0
        for item in all_items:
            # Estimate effort for this item
            effort, _ = self.workload_estimator.estimate_item_effort(item['item'], item['type'])
            
            if current_hours + effort <= available_hours * 1.2:  # Allow 20% buffer
                if item['type'] == 'goal':
                    optimized_analysis['goals'].append(item['item'])
                elif item['type'] == 'skill':
                    optimized_analysis['skills'].append(item['item'])
                elif item['type'] == 'task':
                    optimized_analysis['tasks'].append(item['item'])
                current_hours += effort
        
        return optimized_analysis
    
    def optimize_plan(self, analysis: Dict, available_hours: int) -> Dict:
        """
        Main optimization function that applies all optimization strategies.
        
        Returns:
            Dictionary with before/after comparison and changes
        """
        # Calculate before metrics
        before_workload = self.workload_estimator.calculate_workload(analysis)
        before_metrics = self.workload_estimator.calculate_metrics(before_workload, available_hours)
        
        # Apply optimization strategies
        changes = []
        
        # Strategy 1: Reduce oversized targets
        reduced_analysis = self.reduce_targets(analysis)
        if reduced_analysis != analysis:
            changes.append({
                'type': 'target_reduction',
                'description': 'Reduced oversized learning targets by 50%',
                'impact': 'moderate'
            })
        
        # Strategy 2: Reorder tasks by priority
        reordered_analysis = self.reorder_tasks(reduced_analysis)
        changes.append({
            'type': 'reordering',
            'description': 'Reordered tasks by priority and impact',
            'impact': 'low'
        })
        
        # Strategy 3: Focus on high-impact activities
        focused_analysis = self.focus_high_impact(reordered_analysis, available_hours)
        removed_count = (
            len(analysis.get('goals', [])) + len(analysis.get('skills', [])) + len(analysis.get('tasks', []))
        ) - (
            len(focused_analysis.get('goals', [])) + len(focused_analysis.get('skills', [])) + len(focused_analysis.get('tasks', []))
        )
        if removed_count > 0:
            changes.append({
                'type': 'focus_high_impact',
                'description': f'Focused on {removed_count} fewer high-impact activities',
                'impact': 'high'
            })
        
        # Strategy 4: Spread deadlines
        final_analysis = self.spread_deadlines(focused_analysis)
        changes.append({
            'type': 'deadline_spreading',
            'description': 'Spread deadlines to reduce concurrent workload',
            'impact': 'medium'
        })
        
        # Calculate after metrics
        after_workload = self.workload_estimator.calculate_workload(final_analysis)
        after_metrics = self.workload_estimator.calculate_metrics(after_workload, available_hours)
        
        # Calculate improvement percentage
        workload_reduction = ((before_metrics['required_hours'] - after_metrics['required_hours']) / before_metrics['required_hours']) * 100
        burnout_reduction = ((before_metrics['burnout_risk_score'] - after_metrics['burnout_risk_score']) / before_metrics['burnout_risk_score']) * 100
        completion_improvement = after_metrics['completion_probability'] - before_metrics['completion_probability']
        
        return {
            'before': {
                'metrics': before_metrics,
                'workload_breakdown': before_workload['breakdown'],
                'item_count': len(before_workload['items']),
            },
            'after': {
                'metrics': after_metrics,
                'workload_breakdown': after_workload['breakdown'],
                'item_count': len(after_workload['items']),
                'optimized_analysis': final_analysis,
            },
            'changes': changes,
            'improvements': {
                'workload_reduction_percent': round(workload_reduction, 1),
                'burnout_reduction_percent': round(burnout_reduction, 1),
                'completion_improvement_percent': round(completion_improvement, 1),
                'items_removed': before_workload['total_effort'] - after_workload['total_effort'],
            }
        }
