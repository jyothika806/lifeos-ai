from typing import List, Dict
import re

class ExplanationGenerator:
    """
    Generates dynamic explanations for workload estimates based on
    item type, complexity, keywords, and effort calculations.
    """
    
    # Item type characteristics
    TYPE_CHARACTERISTICS = {
        'goal': {
            'description': 'long-term objective',
            'effort_factors': ['requires sustained effort', 'multi-phase commitment', 'ongoing dedication'],
            'time_factors': ['extended timeline', 'continuous work', 'long-term planning'],
        },
        'skill': {
            'description': 'learning activity',
            'effort_factors': ['contains learning component', 'requires practice', 'knowledge acquisition'],
            'time_factors': ['study time needed', 'practice sessions', 'skill development'],
        },
        'task': {
            'description': 'actionable item',
            'effort_factors': ['specific deliverable', 'defined scope', 'measurable outcome'],
            'time_factors': ['focused effort', 'completion timeline', 'execution phase'],
        },
        'event': {
            'description': 'time-bound activity',
            'effort_factors': ['time-sensitive', 'fixed duration', 'intensive period'],
            'time_factors': ['scheduled timeframe', 'event duration', 'preparation time'],
        },
    }
    
    # Complexity reasoning
    COMPLEXITY_REASONING = {
        'low': [
            'limited scope',
            'straightforward execution',
            'minimal dependencies',
            'clear requirements',
            'standard complexity',
        ],
        'medium': [
            'moderate complexity',
            'requires planning',
            'some dependencies',
            'standard effort level',
            'balanced requirements',
        ],
        'high': [
            'challenging nature',
            'multiple components',
            'significant effort required',
            'complex dependencies',
            'advanced requirements',
        ],
        'critical': [
            'urgent priority',
            'immediate attention needed',
            'high-stakes outcome',
            'critical path item',
            'time-sensitive delivery',
        ],
    }
    
    # Keyword-based reasoning patterns
    KEYWORD_PATTERNS = {
        'learning': ['requires study', 'knowledge building', 'educational component'],
        'practice': ['hands-on experience', 'repetition needed', 'skill application'],
        'exam': ['preparation required', 'study intensity', 'assessment focus'],
        'deadline': ['time constraint', 'delivery pressure', 'fixed timeline'],
        'urgent': ['priority escalation', 'immediate action', 'time-critical'],
        'project': ['multi-phase work', 'deliverable-based', 'structured approach'],
        'internship': ['professional commitment', 'workplace integration', 'career development'],
        'hackathon': ['intensive period', 'time-boxed challenge', 'focused development'],
        'resume': ['one-time effort', 'document creation', 'personal branding'],
        'portfolio': ['showcase building', 'content curation', 'presentation effort'],
        'interview': ['preparation intensity', 'practice sessions', 'performance pressure'],
        'application': ['form submission', 'documentation', 'process completion'],
    }
    
    # Numeric value reasoning
    NUMERIC_REASONING = {
        'quantity': ['includes multiple items', 'scaled effort based on count', 'volume-based estimation'],
        'problems': ['problem-solving practice', 'exercise completion', 'skill application'],
        'questions': ['question answering', 'knowledge testing', 'practice drills'],
        'hours': ['time-based commitment', 'scheduled duration', 'dedicated timeframe'],
        'days': ['multi-day effort', 'extended timeline', 'day-by-day progress'],
        'weeks': ['weekly commitment', 'sustained effort', 'long-term engagement'],
    }
    
    def __init__(self):
        pass
    
    def detect_item_characteristics(self, item: str, item_type: str) -> Dict:
        """Detect characteristics of an item for explanation generation"""
        item_lower = item.lower()
        characteristics = {
            'type': item_type,
            'has_numeric': False,
            'numeric_value': None,
            'numeric_unit': None,
            'keywords_found': [],
            'time_sensitive': False,
            'learning_related': False,
            'practice_related': False,
        }
        
        # Detect numeric values
        numbers = re.findall(r'(\d+)\s*(problems|questions|hours|days|weeks|months)?', item_lower)
        if numbers:
            characteristics['has_numeric'] = True
            characteristics['numeric_value'] = int(numbers[0][0])
            characteristics['numeric_unit'] = numbers[0][1] if numbers[0][1] else None
        
        # Detect keywords
        for keyword, reasons in self.KEYWORD_PATTERNS.items():
            if keyword in item_lower:
                characteristics['keywords_found'].append(keyword)
                if keyword in ['exam', 'deadline', 'urgent']:
                    characteristics['time_sensitive'] = True
                if keyword in ['learning', 'study']:
                    characteristics['learning_related'] = True
                if keyword in ['practice', 'problems', 'questions']:
                    characteristics['practice_related'] = True
        
        return characteristics
    
    def generate_reasoning_points(self, item: str, item_type: str, effort: float, complexity: str, characteristics: Dict) -> List[str]:
        """Generate reasoning points for an item"""
        reasoning_points = []
        
        # Add type-based reasoning
        type_info = self.TYPE_CHARACTERISTICS.get(item_type, self.TYPE_CHARACTERISTICS['task'])
        reasoning_points.append(f"{type_info['description']} with {type_info['effort_factors'][0]}")
        
        # Add complexity-based reasoning
        complexity_reasons = self.COMPLEXITY_REASONING.get(complexity, self.COMPLEXITY_REASONING['medium'])
        reasoning_points.append(complexity_reasons[0])
        
        # Add keyword-based reasoning
        for keyword in characteristics['keywords_found']:
            if keyword in self.KEYWORD_PATTERNS:
                reasons = self.KEYWORD_PATTERNS[keyword]
                reasoning_points.append(reasons[0])
        
        # Add numeric-based reasoning
        if characteristics['has_numeric']:
            if characteristics['numeric_unit']:
                unit_reasons = self.NUMERIC_REASONING.get(characteristics['numeric_unit'], ['quantity-based effort'])
                reasoning_points.append(f"includes {characteristics['numeric_value']} {characteristics['numeric_unit']}")
                reasoning_points.append(unit_reasons[0])
            else:
                reasoning_points.append(f"includes {characteristics['numeric_value']} items")
                reasoning_points.append(self.NUMERIC_REASONING['quantity'][0])
        
        # Add effort-based reasoning
        if effort > 15:
            reasoning_points.append("high-effort commitment requiring significant time")
        elif effort > 8:
            reasoning_points.append("moderate effort with substantial time investment")
        elif effort > 4:
            reasoning_points.append("standard effort level for this type of item")
        else:
            reasoning_points.append("light effort with minimal time commitment")
        
        # Add time sensitivity reasoning
        if characteristics['time_sensitive']:
            reasoning_points.append("time-sensitive nature requires focused attention")
        
        # Add learning/practice reasoning
        if characteristics['learning_related']:
            reasoning_points.append("learning component requires study and comprehension")
        if characteristics['practice_related']:
            reasoning_points.append("practice-based effort for skill development")
        
        # Remove duplicates and limit to 5 points
        unique_points = list(dict.fromkeys(reasoning_points))
        return unique_points[:5]
    
    def generate_explanation(self, item: str, item_type: str, effort: float, complexity: str) -> Dict:
        """
        Generate a complete explanation for an item's effort estimate.
        
        Returns:
            Dictionary with explanation details
        """
        characteristics = self.detect_item_characteristics(item, item_type)
        reasoning_points = self.generate_reasoning_points(item, item_type, effort, complexity, characteristics)
        
        # Generate summary
        type_info = self.TYPE_CHARACTERISTICS.get(item_type, self.TYPE_CHARACTERISTICS['task'])
        summary = f"{item} is a {type_info['description']} estimated at {effort} hours with {complexity} complexity"
        
        return {
            'item': item,
            'type': item_type,
            'effort': effort,
            'complexity': complexity,
            'summary': summary,
            'reasoning_points': reasoning_points,
            'characteristics': characteristics,
        }
