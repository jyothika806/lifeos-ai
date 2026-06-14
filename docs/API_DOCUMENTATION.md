# API Documentation

## Base URL
```
http://localhost:8000
```

## Endpoints

### 1. Analyze Text

**Endpoint:** `POST /api/analyze`

**Description:** Analyze user text and extract structured information about goals, skills, events, tasks, and deadlines.

**Request Body:**
```json
{
  "text": "I want an Amazon internship. Need DSA. Need OS. Need DBMS. Need Resume. Need LinkedIn. Hackathon in 7 days."
}
```

**Response:**
```json
{
  "goals": ["Amazon Internship"],
  "skills": ["DSA", "OS", "DBMS"],
  "events": ["Hackathon"],
  "tasks": ["Resume", "LinkedIn"],
  "deadlines": []
}
```

**Error Response:**
```json
{
  "detail": "Error message"
}
```

---

### 2. Conflict Analysis

**Endpoint:** `POST /api/conflict`

**Description:** Analyze workload conflicts and risks based on available hours.

**Request Body:**
```json
{
  "analysis": {
    "goals": ["Amazon Internship"],
    "skills": ["DSA", "OS", "DBMS"],
    "events": ["Hackathon"],
    "tasks": ["Resume", "LinkedIn"],
    "deadlines": []
  },
  "availableHours": 20
}
```

**Response:**
```json
{
  "availableHours": 20,
  "requiredHours": 45,
  "conflictLevel": "high",
  "warnings": [
    "Your current plan exceeds capacity by 125%",
    "Risk of burnout detected",
    "Too many simultaneous priorities"
  ]
}
```

---

### 3. AI Optimizer

**Endpoint:** `POST /api/optimize`

**Description:** Generate AI-powered recommendations to optimize the execution plan.

**Request Body:**
```json
{
  "analysis": {
    "goals": ["Amazon Internship"],
    "skills": ["DSA", "OS", "DBMS"],
    "events": ["Hackathon"],
    "tasks": ["Resume", "LinkedIn"],
    "deadlines": []
  }
}
```

**Response:**
```json
{
  "recommendations": [
    {
      "id": "1",
      "title": "Complete Resume First",
      "description": "Your resume is the foundation for all applications.",
      "priority": "high"
    },
    {
      "id": "2",
      "title": "Focus on Hackathon",
      "description": "With only 7 days left, prioritize the hackathon.",
      "priority": "high"
    }
  ]
}
```

---

### 4. Timeline Generation

**Endpoint:** `POST /api/timeline`

**Description:** Generate a visual timeline roadmap from the analysis.

**Request Body:**
```json
{
  "analysis": {
    "goals": ["Amazon Internship"],
    "skills": ["DSA", "OS", "DBMS"],
    "events": ["Hackathon"],
    "tasks": ["Resume", "LinkedIn"],
    "deadlines": []
  }
}
```

**Response:**
```json
{
  "timeline": [
    {
      "month": "June",
      "items": ["Hackathon", "Resume"]
    },
    {
      "month": "July",
      "items": ["LinkedIn", "DSA"]
    },
    {
      "month": "August",
      "items": ["OS", "DBMS"]
    }
  ]
}
```

---

### 5. YouTube Action Extractor

**Endpoint:** `POST /api/youtube`

**Description:** Extract actionable items from a YouTube video URL.

**Request Body:**
```json
{
  "url": "https://www.youtube.com/watch?v=example"
}
```

**Response:**
```json
{
  "actions": [
    "Learn Arrays and Linked Lists",
    "Master Tree Traversals",
    "Understand Graph Algorithms",
    "Practice Dynamic Programming",
    "Build a Portfolio Project"
  ]
}
```

---

## Health Check

**Endpoint:** `GET /health`

**Description:** Check if the backend is running.

**Response:**
```json
{
  "status": "healthy"
}
```

---

## Error Codes

- `200`: Success
- `500`: Internal Server Error

All errors return a JSON response with a `detail` field containing the error message.
