import google.generativeai as genai
import os
from dotenv import load_dotenv
from typing import Dict, List
import json

load_dotenv()

class GeminiService:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY not set in environment variables")
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-pro')
    
    async def analyze_text(self, text: str) -> Dict[str, List[str]]:
        """Analyze user text and extract structured data"""
        prompt = f"""
        Analyze the following text and extract structured information. 
        Return ONLY a valid JSON object with these exact keys:
        - goals: list of career or life goals
        - skills: list of skills needed or mentioned
        - events: list of events (hackathons, college, etc.)
        - tasks: list of actionable tasks
        - deadlines: list of deadlines or time-sensitive items
        
        Text: {text}
        
        Example output format:
        {{
            "goals": ["Amazon Internship"],
            "skills": ["DSA", "OS", "DBMS"],
            "events": ["Hackathon", "College Reopening"],
            "tasks": ["Resume", "LinkedIn"],
            "deadlines": []
        }}
        """
        
        try:
            response = self.model.generate_content(prompt)
            result_text = response.text
            
            # Clean the response to extract JSON
            if "```json" in result_text:
                result_text = result_text.split("```json")[1].split("```")[0].strip()
            elif "```" in result_text:
                result_text = result_text.split("```")[1].split("```")[0].strip()
            
            result = json.loads(result_text)
            
            # Ensure all keys exist
            return {
                "goals": result.get("goals", []),
                "skills": result.get("skills", []),
                "events": result.get("events", []),
                "tasks": result.get("tasks", []),
                "deadlines": result.get("deadlines", [])
            }
        except Exception as e:
            print(f"Gemini API error: {e}")
            # Fallback to simple extraction
            return self._simple_extraction(text)
    
    def _simple_extraction(self, text: str) -> Dict[str, List[str]]:
        """Simple fallback extraction when Gemini fails"""
        words = text.lower().split()
        result = {
            "goals": [],
            "skills": [],
            "events": [],
            "tasks": [],
            "deadlines": []
        }
        
        # Simple keyword matching
        if "internship" in text.lower():
            result["goals"].append("Internship")
        if "job" in text.lower():
            result["goals"].append("Job")
        if "project" in text.lower():
            result["goals"].append("Project")
        
        skill_keywords = ["dsa", "os", "dbms", "python", "java", "react", "frontend", "backend"]
        for keyword in skill_keywords:
            if keyword in text.lower():
                result["skills"].append(keyword.upper())
        
        if "hackathon" in text.lower():
            result["events"].append("Hackathon")
        if "college" in text.lower():
            result["events"].append("College")
        if "resume" in text.lower():
            result["tasks"].append("Resume")
        if "linkedin" in text.lower():
            result["tasks"].append("LinkedIn")
        
        return result
    
    async def generate_recommendations(self, analysis: Dict) -> List[Dict]:
        """Generate AI-powered recommendations"""
        prompt = f"""
        Based on the following analysis, provide 5 prioritized recommendations.
        Each recommendation should have: title, description, and priority (high/medium/low).
        
        Analysis: {json.dumps(analysis)}
        
        Return ONLY a valid JSON array of recommendations.
        """
        
        try:
            response = self.model.generate_content(prompt)
            result_text = response.text
            
            if "```json" in result_text:
                result_text = result_text.split("```json")[1].split("```")[0].strip()
            elif "```" in result_text:
                result_text = result_text.split("```")[1].split("```")[0].strip()
            
            recommendations = json.loads(result_text)
            return recommendations
        except Exception as e:
            print(f"Gemini recommendation error: {e}")
            # Fallback recommendations
            return [
                {
                    "id": "1",
                    "title": "Prioritize High-Impact Tasks",
                    "description": "Focus on tasks that directly contribute to your primary goals first.",
                    "priority": "high"
                },
                {
                    "id": "2",
                    "title": "Break Down Large Goals",
                    "description": "Divide big goals into smaller, manageable chunks.",
                    "priority": "high"
                },
                {
                    "id": "3",
                    "title": "Schedule Regular Reviews",
                    "description": "Set weekly reviews to track progress and adjust plans.",
                    "priority": "medium"
                }
            ]
