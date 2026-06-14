from typing import Dict, List

class NodeGenerator:
    def generate_timeline(self, analysis: Dict) -> List[Dict]:
        """Generate a timeline from analysis"""
        months = ["June", "July", "August", "September", "October", "November", "December"]
        
        # Collect all items
        all_items = []
        all_items.extend(analysis.get("goals", []))
        all_items.extend(analysis.get("skills", []))
        all_items.extend(analysis.get("tasks", []))
        all_items.extend(analysis.get("events", []))
        
        # Distribute items across months
        timeline = []
        items_per_month = max(1, len(all_items) // len(months))
        
        for i, month in enumerate(months):
            start_idx = i * items_per_month
            end_idx = start_idx + items_per_month
            month_items = all_items[start_idx:end_idx]
            
            timeline.append({
                "month": month,
                "items": month_items
            })
        
        return timeline
