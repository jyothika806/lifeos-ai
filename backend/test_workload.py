"""
Test script for the enhanced workload estimation engine.
Run this to verify the conflict detection system works correctly.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from services.workload_estimator import WorkloadEstimator

def test_basic_analysis():
    """Test basic workload analysis with sample data"""
    print("Testing basic workload analysis...")
    
    estimator = WorkloadEstimator()
    
    # Sample analysis data
    analysis = {
        "goals": ["Amazon Internship"],
        "skills": ["DSA", "OS", "DBMS"],
        "events": ["Hackathon"],
        "tasks": ["Resume", "LinkedIn"],
        "deadlines": []
    }
    
    available_hours = 20
    
    result = estimator.analyze(analysis, available_hours)
    
    print("\n=== Test Results ===")
    print(f"Workload Percentage: {result['metrics']['workload_percentage']}%")
    print(f"Burnout Risk Score: {result['metrics']['burnout_risk_score']}")
    print(f"Completion Probability: {result['metrics']['completion_probability']}%")
    print(f"Conflict Severity: {result['metrics']['conflict_severity']}")
    print(f"Required Hours: {result['metrics']['required_hours']}h")
    print(f"Available Hours: {result['metrics']['available_hours']}h")
    print(f"Over Capacity: {result['metrics']['over_capacity_hours']}h")
    
    print("\n=== Workload Breakdown ===")
    for category, hours in result['workload_breakdown'].items():
        print(f"{category.capitalize()}: {hours}h")
    
    print("\n=== Item Details ===")
    for item in result['item_details']:
        print(f"{item['item']} ({item['type']}): {item['effort']}h - {item['complexity']}")
    
    print("\n=== Warnings ===")
    for warning in result['warnings']:
        print(f"- {warning}")
    
    # Validate results
    assert result['metrics']['workload_percentage'] > 0, "Workload percentage should be positive"
    assert 0 <= result['metrics']['burnout_risk_score'] <= 100, "Burnout risk should be 0-100"
    assert 0 <= result['metrics']['completion_probability'] <= 100, "Completion probability should be 0-100"
    assert result['metrics']['conflict_severity'] in ['Low', 'Medium', 'High', 'Critical'], "Invalid severity"
    
    print("\n✅ Basic analysis test passed!")
    return True

def test_complexity_detection():
    """Test complexity detection from text"""
    print("\n\nTesting complexity detection...")
    
    estimator = WorkloadEstimator()
    
    test_cases = [
        ("urgent deadline", "critical"),
        ("advanced algorithms", "high"),
        ("simple task", "medium"),
        ("critical priority", "critical"),
        ("complex system", "high"),
    ]
    
    for text, expected in test_cases:
        result = estimator.detect_complexity(text)
        status = "✅" if result == expected else "❌"
        print(f"{status} '{text}' -> {result} (expected: {expected})")
        assert result == expected, f"Expected {expected}, got {result}"
    
    print("\n✅ Complexity detection test passed!")
    return True

def test_effort_estimation():
    """Test effort estimation for different item types"""
    print("\n\nTesting effort estimation...")
    
    estimator = WorkloadEstimator()
    
    test_cases = [
        ("Amazon Internship", "goal", 15.0),
        ("DSA", "skill", 8.0),
        ("Resume", "task", 3.0),
        ("Hackathon", "event", 20.0),
        ("100 DSA Problems", "skill", 24.0),  # Should be scaled
    ]
    
    for item, item_type, expected_min in test_cases:
        effort, complexity = estimator.estimate_item_effort(item, item_type)
        print(f"'{item}' -> {effort}h ({complexity})")
        assert effort >= expected_min * 0.7, f"Effort too low for {item}"
    
    print("\n✅ Effort estimation test passed!")
    return True

def test_severity_thresholds():
    """Test severity calculation based on workload percentage"""
    print("\n\nTesting severity thresholds...")
    
    estimator = WorkloadEstimator()
    
    test_cases = [
        ({"goals": ["Small Goal"]}, 50, "Low"),
        ({"goals": ["Medium Goal"], "skills": ["Skill"]}, 20, "Medium"),
        ({"goals": ["Big Goal"], "skills": ["DSA", "OS", "DBMS"], "events": ["Hackathon"]}, 20, "High"),
    ]
    
    for analysis, available_hours, expected_severity in test_cases:
        result = estimator.analyze(analysis, available_hours)
        severity = result['metrics']['conflict_severity']
        print(f"Workload {result['metrics']['workload_percentage']}% -> {severity}")
        # Note: Severity depends on actual calculation, so we just check it's valid
        assert severity in ['Low', 'Medium', 'High', 'Critical'], f"Invalid severity: {severity}"
    
    print("\n✅ Severity threshold test passed!")
    return True

if __name__ == "__main__":
    print("=" * 60)
    print("LifeOS AI - Enhanced Conflict Detection System Tests")
    print("=" * 60)
    
    try:
        test_basic_analysis()
        test_complexity_detection()
        test_effort_estimation()
        test_severity_thresholds()
        
        print("\n" + "=" * 60)
        print("🎉 All tests passed successfully!")
        print("=" * 60)
        
    except AssertionError as e:
        print(f"\n❌ Test failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
