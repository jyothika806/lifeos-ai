"""
Test script for the Optimization Simulator.
Run this to verify the optimization engine works correctly.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from services.optimization_engine import OptimizationEngine

def test_optimization_engine():
    """Test the optimization engine with sample data"""
    print("Testing Optimization Engine...")
    
    engine = OptimizationEngine()
    
    # Sample analysis data
    analysis = {
        "goals": ["Amazon Internship"],
        "skills": ["DSA", "OS", "DBMS", "100 Leetcode Problems"],
        "events": ["Hackathon"],
        "tasks": ["Resume", "LinkedIn", "Interview Prep"],
        "deadlines": []
    }
    
    available_hours = 20
    
    result = engine.optimize_plan(analysis, available_hours)
    
    print("\n=== Optimization Results ===")
    print(f"\nBEFORE:")
    print(f"  Workload Percentage: {result['before']['metrics']['workload_percentage']}%")
    print(f"  Required Hours: {result['before']['metrics']['required_hours']}h")
    print(f"  Burnout Risk: {result['before']['metrics']['burnout_risk_score']}")
    print(f"  Completion Probability: {result['before']['metrics']['completion_probability']}%")
    print(f"  Item Count: {result['before']['item_count']}")
    
    print(f"\nAFTER:")
    print(f"  Workload Percentage: {result['after']['metrics']['workload_percentage']}%")
    print(f"  Required Hours: {result['after']['metrics']['required_hours']}h")
    print(f"  Burnout Risk: {result['after']['metrics']['burnout_risk_score']}")
    print(f"  Completion Probability: {result['after']['metrics']['completion_probability']}%")
    print(f"  Item Count: {result['after']['item_count']}")
    
    print(f"\nIMPROVEMENTS:")
    print(f"  Workload Reduced By: {result['improvements']['workload_reduction_percent']}%")
    print(f"  Burnout Reduced By: {result['improvements']['burnout_reduction_percent']}%")
    print(f"  Completion Improved By: {result['improvements']['completion_improvement_percent']}%")
    print(f"  Hours Removed: {result['improvements']['items_removed']}h")
    
    print(f"\nCHANGES APPLIED:")
    for change in result['changes']:
        print(f"  - {change['description']} (Impact: {change['impact']})")
    
    # Validate results
    assert 'before' in result, "Missing before data"
    assert 'after' in result, "Missing after data"
    assert 'changes' in result, "Missing changes"
    assert 'improvements' in result, "Missing improvements"
    
    # Verify improvements are positive
    assert result['improvements']['workload_reduction_percent'] >= 0, "Workload should be reduced"
    assert result['improvements']['burnout_reduction_percent'] >= 0, "Burnout should be reduced"
    
    # Verify after is better than before
    assert result['after']['metrics']['required_hours'] <= result['before']['metrics']['required_hours'], "Required hours should decrease"
    assert result['after']['metrics']['burnout_risk_score'] <= result['before']['metrics']['burnout_risk_score'], "Burnout risk should decrease"
    assert result['after']['metrics']['completion_probability'] >= result['before']['metrics']['completion_probability'], "Completion probability should increase"
    
    print("\n✅ Optimization engine test passed!")
    return True

def test_priority_calculation():
    """Test priority calculation for different items"""
    print("\n\nTesting Priority Calculation...")
    
    engine = OptimizationEngine()
    
    test_cases = [
        ("Amazon Internship", "goal", 0.95),
        ("Resume", "task", 0.9),
        ("DSA", "skill", 0.75),
        ("LinkedIn", "task", 0.85),
        ("Hackathon", "event", 0.8),
    ]
    
    for item, item_type, expected_min in test_cases:
        priority = engine.calculate_item_priority(item, item_type)
        print(f"'{item}' ({item_type}): {priority}")
        assert priority >= expected_min * 0.8, f"Priority too low for {item}"
    
    print("\n✅ Priority calculation test passed!")
    return True

def test_target_reduction():
    """Test target reduction for oversized items"""
    print("\n\nTesting Target Reduction...")
    
    engine = OptimizationEngine()
    
    analysis = {
        "goals": ["Amazon Internship"],
        "skills": ["100 DSA Problems", "200 Leetcode Questions"],
        "events": [],
        "tasks": [],
        "deadlines": []
    }
    
    reduced = engine.reduce_targets(analysis)
    
    print("Original skills:", analysis['skills'])
    print("Reduced skills:", reduced['skills'])
    
    # Verify numeric values are reduced
    for skill in reduced['skills']:
        if '100' in skill or '200' in skill:
            import re
            numbers = re.findall(r'\d+', skill)
            if numbers:
                assert int(numbers[0]) <= 100, "Target should be reduced"
    
    print("\n✅ Target reduction test passed!")
    return True

def test_focus_high_impact():
    """Test focusing on high-impact activities"""
    print("\n\nTesting Focus on High Impact...")
    
    engine = OptimizationEngine()
    
    analysis = {
        "goals": ["Amazon Internship"],
        "skills": ["DSA", "OS", "DBMS", "Python", "Java", "JavaScript"],
        "events": [],
        "tasks": ["Resume", "LinkedIn", "Portfolio", "GitHub", "Networking"],
        "deadlines": []
    }
    
    available_hours = 20
    focused = engine.focus_high_impact(analysis, available_hours)
    
    print(f"Original items: {len(analysis['goals']) + len(analysis['skills']) + len(analysis['tasks'])}")
    print(f"Focused items: {len(focused['goals']) + len(focused['skills']) + len(focused['tasks'])}")
    
    # Verify focused plan has fewer items
    focused_count = len(focused['goals']) + len(focused['skills']) + len(focused['tasks'])
    original_count = len(analysis['goals']) + len(analysis['skills']) + len(analysis['tasks'])
    assert focused_count <= original_count, "Focused plan should have fewer or equal items"
    
    print("\n✅ Focus high impact test passed!")
    return True

if __name__ == "__main__":
    print("=" * 60)
    print("LifeOS AI - Optimization Simulator Tests")
    print("=" * 60)
    
    try:
        test_optimization_engine()
        test_priority_calculation()
        test_target_reduction()
        test_focus_high_impact()
        
        print("\n" + "=" * 60)
        print("🎉 All optimization tests passed successfully!")
        print("=" * 60)
        
    except AssertionError as e:
        print(f"\n❌ Test failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
