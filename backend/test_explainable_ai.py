"""
Test script for the Explainable AI layer.
Run this to verify the explanation generator works correctly.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from services.explanation_generator import ExplanationGenerator
from services.workload_estimator import WorkloadEstimator

def test_explanation_generator():
    """Test the explanation generator with various item types"""
    print("Testing Explanation Generator...")
    
    generator = ExplanationGenerator()
    
    test_cases = [
        ("DSA", "skill", 8.0, "medium"),
        ("100 DSA Problems", "skill", 24.0, "medium"),
        ("urgent deadline", "task", 6.0, "critical"),
        ("Amazon Internship", "goal", 15.0, "medium"),
        ("Resume", "task", 3.0, "low"),
        ("Hackathon", "event", 20.0, "medium"),
    ]
    
    for item, item_type, effort, complexity in test_cases:
        explanation = generator.generate_explanation(item, item_type, effort, complexity)
        
        print(f"\n{'='*60}")
        print(f"Item: {item}")
        print(f"Type: {item_type}")
        print(f"Effort: {effort}h")
        print(f"Complexity: {complexity}")
        print(f"{'='*60}")
        print(f"Summary: {explanation['summary']}")
        print(f"\nReasoning Points:")
        for i, point in enumerate(explanation['reasoning_points'], 1):
            print(f"  {i}. {point}")
        print(f"\nCharacteristics:")
        print(f"  - Has Numeric: {explanation['characteristics']['has_numeric']}")
        print(f"  - Keywords Found: {explanation['characteristics']['keywords_found']}")
        print(f"  - Time Sensitive: {explanation['characteristics']['time_sensitive']}")
        print(f"  - Learning Related: {explanation['characteristics']['learning_related']}")
        
        # Validate explanation structure
        assert 'summary' in explanation, "Missing summary"
        assert 'reasoning_points' in explanation, "Missing reasoning points"
        assert 'characteristics' in explanation, "Missing characteristics"
        assert len(explanation['reasoning_points']) > 0, "No reasoning points generated"
        assert len(explanation['reasoning_points']) <= 5, "Too many reasoning points"
    
    print("\n✅ Explanation generator test passed!")
    return True

def test_workload_estimator_with_explanations():
    """Test that the workload estimator includes explanations"""
    print("\n\nTesting Workload Estimator with Explanations...")
    
    estimator = WorkloadEstimator()
    
    analysis = {
        "goals": ["Amazon Internship"],
        "skills": ["DSA", "OS", "DBMS"],
        "events": ["Hackathon"],
        "tasks": ["Resume", "LinkedIn"],
        "deadlines": []
    }
    
    available_hours = 20
    
    result = estimator.analyze(analysis, available_hours)
    
    print(f"\n{'='*60}")
    print("Workload Analysis Results")
    print(f"{'='*60}")
    print(f"Workload Percentage: {result['metrics']['workload_percentage']}%")
    print(f"Conflict Severity: {result['metrics']['conflict_severity']}")
    
    print(f"\n{'='*60}")
    print("Item Details with Explanations")
    print(f"{'='*60}")
    
    for item in result['item_details']:
        print(f"\n{item['item']} ({item['type']}): {item['effort']}h - {item['complexity']}")
        
        # Check if explanation exists
        assert 'explanation' in item, f"Missing explanation for {item['item']}"
        explanation = item['explanation']
        
        print(f"  Summary: {explanation['summary']}")
        print(f"  Reasoning Points: {len(explanation['reasoning_points'])}")
        for point in explanation['reasoning_points']:
            print(f"    - {point}")
    
    print("\n✅ Workload estimator with explanations test passed!")
    return True

def test_dynamic_reasoning():
    """Test that explanations are generated dynamically based on item characteristics"""
    print("\n\nTesting Dynamic Reasoning...")
    
    generator = ExplanationGenerator()
    
    # Test items with different characteristics
    test_items = [
        ("urgent deadline project", "task", 10.0, "critical"),
        ("advanced machine learning", "skill", 12.0, "high"),
        ("simple resume update", "task", 3.0, "low"),
        ("200 leetcode problems", "skill", 24.0, "medium"),
        ("exam preparation", "task", 15.0, "high"),
    ]
    
    explanations = []
    for item, item_type, effort, complexity in test_items:
        explanation = generator.generate_explanation(item, item_type, effort, complexity)
        explanations.append((item, explanation))
    
    # Verify explanations are different (not hardcoded)
    summaries = [exp['summary'] for _, exp in explanations]
    reasoning_sets = [set(exp['reasoning_points']) for _, exp in explanations]
    
    # Check that at least some explanations are different
    unique_summaries = len(set(summaries))
    assert unique_summaries > 1, "All summaries are identical - may be hardcoded"
    
    print(f"\nGenerated {len(explanations)} unique explanations")
    print(f"Unique summaries: {unique_summaries}")
    
    for item, explanation in explanations:
        print(f"\n{item}:")
        print(f"  {explanation['summary']}")
        print(f"  Keywords: {explanation['characteristics']['keywords_found']}")
    
    print("\n✅ Dynamic reasoning test passed!")
    return True

if __name__ == "__main__":
    print("=" * 60)
    print("LifeOS AI - Explainable AI Layer Tests")
    print("=" * 60)
    
    try:
        test_explanation_generator()
        test_workload_estimator_with_explanations()
        test_dynamic_reasoning()
        
        print("\n" + "=" * 60)
        print("🎉 All explainable AI tests passed successfully!")
        print("=" * 60)
        
    except AssertionError as e:
        print(f"\n❌ Test failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
