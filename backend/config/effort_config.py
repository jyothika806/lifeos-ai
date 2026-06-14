"""
Effort estimation configuration for workload analysis.
These constants define base effort hours for different item types.
"""

# Base effort estimates (in hours per week)
EFFORT_BASE = {
    # Goals - long-term objectives
    'internship': 15,
    'job': 15,
    'project': 12,
    'research': 10,
    'startup': 20,
    'career': 10,
    'promotion': 8,
    
    # Skills - learning activities
    'dsa': 8,
    'data structures': 8,
    'algorithms': 8,
    'os': 6,
    'operating systems': 6,
    'dbms': 5,
    'database': 5,
    'sql': 4,
    'python': 5,
    'java': 5,
    'javascript': 5,
    'typescript': 5,
    'react': 6,
    'angular': 6,
    'vue': 6,
    'frontend': 5,
    'backend': 6,
    'fullstack': 8,
    'machine learning': 10,
    'ai': 10,
    'artificial intelligence': 10,
    'deep learning': 12,
    'cloud': 7,
    'aws': 7,
    'azure': 7,
    'gcp': 7,
    'devops': 7,
    'docker': 4,
    'kubernetes': 6,
    'testing': 4,
    'security': 6,
    'mobile': 6,
    'android': 6,
    'ios': 6,
    'flutter': 6,
    'blockchain': 10,
    'web3': 10,
    
    # Tasks - actionable items
    'resume': 3,
    'cv': 3,
    'linkedin': 2,
    'portfolio': 5,
    'github': 3,
    'interview prep': 8,
    'interview preparation': 8,
    'application': 4,
    'job application': 4,
    'networking': 3,
    'cover letter': 2,
    'leetcode': 6,
    'coding practice': 5,
    'system design': 7,
    
    # Events - time-bound activities
    'hackathon': 20,
    'conference': 8,
    'workshop': 4,
    'meetup': 2,
    'exam': 15,
    'college': 10,
    'university': 10,
    'school': 10,
    'course': 6,
    'bootcamp': 15,
    'competition': 12,
    'contest': 10,
    'presentation': 4,
    'deadline': 8,
}

# Complexity multipliers
COMPLEXITY_MULTIPLIERS = {
    'low': 0.7,
    'medium': 1.0,
    'high': 1.5,
    'critical': 2.0,
}

# Keywords that indicate complexity
COMPLEXITY_KEYWORDS = {
    'high': [
        'advanced', 'complex', 'difficult', 'challenging', 'hard', 
        'intensive', 'comprehensive', 'extensive', 'sophisticated'
    ],
    'critical': [
        'urgent', 'deadline', 'critical', 'important', 'priority', 
        'asap', 'immediate', 'essential', 'crucial', 'vital'
    ],
}

# Severity thresholds (workload percentage)
SEVERITY_THRESHOLDS = {
    'Low': 80,
    'Medium': 120,
    'High': 180,
    'Critical': float('inf'),
}

# Burnout risk calculation weights
BURNOUT_RISK_WEIGHTS = {
    'capacity_ratio': 0.6,  # How much over capacity
    'complexity': 0.4,       # Average complexity of items
}

# Completion probability thresholds
COMPLETION_PROBABILITY_THRESHOLDS = {
    'high': 70,
    'moderate': 50,
    'low': 30,
}

# Default effort for unknown items
DEFAULT_EFFORT = 5.0

# Maximum numeric multiplier (to prevent extreme values)
MAX_NUMERIC_MULTIPLIER = 3.0
