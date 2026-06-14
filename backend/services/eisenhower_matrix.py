from typing import Dict, List, Tuple
import re

class EisenhowerMatrix:
    """
    Classifies items into Eisenhower Matrix quadrants based on urgency and importance.
    
    Quadrants:
    1. Urgent + Important (Do First)
    2. Important + Not Urgent (Schedule)
    3. Urgent + Not Important (Delegate)
    4. Neither Urgent Nor Important (Delete)
    """
    
    # Urgency keywords
    URGENCY_KEYWORDS = {
        'high': [
            'deadline', 'urgent', 'asap', 'immediate', 'emergency',
            'today', 'tomorrow', 'this week', 'in 7 days', 'hackathon',
            'exam', 'test', 'interview', 'meeting', 'due',
        ],
        'medium': [
            'next week', 'soon', 'upcoming', 'approaching',
        ],
    }
    
    # Importance keywords
    IMPORTANCE_KEYWORDS = {
        'high': [
            'internship', 'job', 'career', 'project', 'resume',
            'linkedin', 'portfolio', 'interview', 'offer', 'salary',
            'promotion', 'amazon', 'google', 'meta', 'microsoft',
            'dsa', 'data structures', 'algorithms', 'system design',
            'dbms', 'database', 'os', 'operating systems',
        ],
        'medium': [
            'skill', 'learn', 'study', 'practice', 'improve',
            'course', 'bootcamp', 'workshop',
        ],
    }
    
    # Item type base importance
    TYPE_IMPORTANCE = {
        'goal': 0.9,
        'event': 0.8,
        'task': 0.6,
        'skill': 0.5,
    }
    
    def __init__(self):
        pass
    
    def detect_urgency(self, item: str, deadlines: List[str]) -> float:
        """
        Detect urgency score (0-1) based on keywords and deadlines.
        
        Returns:
            Urgency score between 0 and 1
        """
        item_lower = item.lower()
        urgency_score = 0.3  # base score
        
        # Check urgency keywords
        for keyword in self.URGENCY_KEYWORDS['high']:
            if keyword in item_lower:
                urgency_score = max(urgency_score, 0.9)
        
        for keyword in self.URGENCY_KEYWORDS['medium']:
            if keyword in item_lower:
                urgency_score = max(urgency_score, 0.6)
        
        # Check if item is in deadlines
        for deadline in deadlines:
            if item_lower in deadline.lower():
                urgency_score = max(urgency_score, 0.95)
        
        # Check for numeric time indicators
        if re.search(r'\d+\s*(days|hours|weeks)', item_lower):
            urgency_score = max(urgency_score, 0.7)
        
        return round(urgency_score, 2)
    
    def detect_importance(self, item: str, item_type: str) -> float:
        """
        Detect importance score (0-1) based on keywords and item type.
        
        Returns:
            Importance score between 0 and 1
        """
        item_lower = item.lower()
        base_importance = self.TYPE_IMPORTANCE.get(item_type, 0.5)
        importance_score = base_importance
        
        # Check importance keywords
        for keyword in self.IMPORTANCE_KEYWORDS['high']:
            if keyword in item_lower:
                importance_score = max(importance_score, 0.9)
        
        for keyword in self.IMPORTANCE_KEYWORDS['medium']:
            if keyword in item_lower:
                importance_score = max(importance_score, 0.6)
        
        return round(importance_score, 2)
    
    def classify_item(self, item: str, item_type: str, deadlines: List[str]) -> Tuple[str, float, float]:
        """
        Classify an item into Eisenhower Matrix quadrant.
        
        Returns:
            (quadrant, urgency_score, importance_score)
        """
        urgency = self.detect_urgency(item, deadlines)
        importance = self.detect_importance(item, item_type)
        
        # Determine quadrant
        if urgency >= 0.7 and importance >= 0.7:
            quadrant = 'urgent_important'  # Do First
        elif importance >= 0.7 and urgency < 0.7:
            quadrant = 'important_not_urgent'  # Schedule
        elif urgency >= 0.7 and importance < 0.7:
            quadrant = 'urgent_not_important'  # Delegate
        else:
            quadrant = 'neither'  # Delete
        
        return quadrant, urgency, importance
    
    def classify_analysis(self, analysis: Dict) -> Dict:
        """
        Classify all items in the analysis into Eisenhower Matrix quadrants.
        
        Returns:
            Dictionary with items organized by quadrant
        """
        deadlines = analysis.get('deadlines', [])
        
        matrix = {
            'urgent_important': [],
            'important_not_urgent': [],
            'urgent_not_important': [],
            'neither': []
        }
        
        # Classify goals
        for goal in analysis.get('goals', []):
            quadrant, urgency, importance = self.classify_item(goal, 'goal', deadlines)
            matrix[quadrant].append({
                'item': goal,
                'type': 'goal',
                'urgency': urgency,
                'importance': importance
            })
        
        # Classify skills
        for skill in analysis.get('skills', []):
            quadrant, urgency, importance = self.classify_item(skill, 'skill', deadlines)
            matrix[quadrant].append({
                'item': skill,
                'type': 'skill',
                'urgency': urgency,
                'importance': importance
            })
        
        # Classify tasks
        for task in analysis.get('tasks', []):
            quadrant, urgency, importance = self.classify_item(task, 'task', deadlines)
            matrix[quadrant].append({
                'item': task,
                'type': 'task',
                'urgency': urgency,
                'importance': importance
            })
        
        # Classify events
        for event in analysis.get('events', []):
            quadrant, urgency, importance = self.classify_item(event, 'event', deadlines)
            matrix[quadrant].append({
                'item': event,
                'type': 'event',
                'urgency': urgency,
                'importance': importance
            })
        
        return matrix
    
    def get_quadrant_label(self, quadrant: str) -> str:
        """Get human-readable label for quadrant"""
        labels = {
            'urgent_important': 'Do First',
            'important_not_urgent': 'Schedule',
            'urgent_not_important': 'Delegate',
            'neither': 'Delete'
        }
        return labels.get(quadrant, quadrant)
    
    def get_quadrant_color(self, quadrant: str) -> str:
        """Get color for quadrant"""
        colors = {
            'urgent_important': 'red',
            'important_not_urgent': 'blue',
            'urgent_not_important': 'yellow',
            'neither': 'gray'
        }
        return colors.get(quadrant, 'gray')
