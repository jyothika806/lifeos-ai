# LifeOS AI
🏆 Devlynix Buildathon 2.0 Submission

Track 6: Productivity & Life Mapping
Visual Second Brain Canvas

An AI-powered Visual Second Brain that transforms messy thoughts, goals, deadlines, projects, internships, learning plans, and commitments into a visual execution system.

## 🎯 Problem Statement

College life is a chaotic mix of academics, internships, hackathons, projects, upskilling, and personal goals.

Traditional to-do apps only display tasks.

Chat-based AI tools provide advice but fail to visualize relationships, dependencies, and conflicts between goals.

Students often struggle to answer:

* Am I taking on too much?
* Which goals should I prioritize?
* What is causing burnout?
* What should I postpone?
* How do all my goals connect?

LifeOS AI solves this problem by converting unstructured thoughts into a visual execution system.

## 💡 Solution

LifeOS AI is an AI-powered Visual Second Brain that transforms messy goals into a structured decision-support system.

Instead of managing isolated tasks, users can:

* Visualize goal dependencies
* Detect workload conflicts
* Identify burnout risks
* Optimize execution plans
* Prioritize using the Eisenhower Matrix
* Generate roadmaps from YouTube learning content

LifeOS AI helps users move from chaos to clarity.

## 🚀 Advanced Intelligence Layer

### Burnout Risk Score

Quantifies the likelihood of user overload and burnout.

### Completion Probability

Predicts the likelihood of successfully completing all active commitments.

### Workload Percentage

Calculates capacity utilization against available weekly hours.

Example:

20 hours available

59 hours required

295% workload

### Capacity Utilization Analysis

Measures how much of a user's weekly capacity is being consumed.

### Explainable AI Reasoning Cards

Every estimate includes transparent reasoning explaining:

* Why hours were assigned
* Why complexity was detected
* Which keywords influenced analysis

### Before vs After Optimization

Visual comparison showing:

BEFORE:

* Workload
* Burnout
* Completion Probability

AFTER:

* Optimized workload
* Reduced burnout
* Improved completion probability

### Optimization Simulator

Automatically restructures plans by:

* Reprioritizing goals
* Delaying low-value tasks
* Reducing unrealistic targets
* Redistributing effort

## ⭐ Key Innovations

### Smart Brain Dump

Convert free-form thoughts into structured goals, skills, tasks, events, and deadlines.

### Visual Second Brain

Interactive React Flow canvas with connected nodes.

### Explainable AI

Every workload estimate includes transparent reasoning.

### Conflict Detection Engine

Detects:

* Workload overload
* Burnout risk
* Completion probability
* Capacity conflicts

### Optimization Simulator

Compares:

BEFORE Plan

vs

AFTER Optimized Plan

Showing measurable improvements.

### Eisenhower Matrix

Automatically classifies tasks into:

* Urgent & Important
* Important & Not Urgent
* Urgent & Not Important
* Neither

### YouTube Action Extractor

Transforms video learning content into actionable roadmap steps.

## 🎬 Demo Experience

### Demo Mode

One-click scenario loading for judges.

Automatically:

1. Loads sample user goals
2. Runs AI analysis
3. Builds graph
4. Detects conflicts
5. Runs optimization
6. Generates timeline
7. Displays matrix

### Presentation Mode

Dedicated hackathon presentation experience.

Features:

* Larger cards
* Larger typography
* Guided slide flow
* Auto-advancing demonstrations
* Judge-friendly layout

## 📊 Example Transformation

Input:

"I want an Amazon internship, need 200 DSA problems, have a hackathon in 7 days, college starts next week, and I want to learn Flutter."

Output:

* Goal Graph
* Conflict Analysis
* Burnout Score
* Completion Probability
* Workload Percentage
* Optimization Recommendations
* Timeline Roadmap
* Eisenhower Matrix

Generated in under 60 seconds.

## 🏆 Buildathon Track Alignment

Track 6: Productivity & Life Mapping | Visual Second Brain Canvas

Implemented Requirements:

✅ Infinite Visual Canvas

✅ Smart Brain Dump

✅ Visual Conflict Detection

✅ YouTube Action Extractor

Additional Enhancements:

✅ Explainable AI

✅ Optimization Simulator

✅ Burnout Risk Engine

✅ Completion Probability Analysis

✅ Capacity Utilization Analysis

✅ Before vs After Optimization Comparison

✅ Presentation Mode

✅ Demo Mode

✅ Eisenhower Matrix

## 🎥 Demo Flow

1. Load Demo Scenario
2. AI Analysis
3. Graph Generation
4. Conflict Detection
5. Explainable AI Insights
6. Optimization Comparison
7. Eisenhower Matrix
8. Timeline Generation
9. YouTube Roadmap Extraction

Expected Demo Duration:

3 Minutes

## 🚀 Features

- **Brain Dump**: Dump all your thoughts into a text box and get AI analysis
- **Visual Canvas**: Interactive React Flow graph showing goals, skills, tasks, and dependencies
- **Conflict Detection**: Workload estimation system that detects burnout risks
- **AI Optimizer**: Personalized recommendations to optimize your execution plan
- **Timeline View**: Visual roadmap with monthly breakdown
- **YouTube Action Extractor**: Extract actionable items from YouTube videos
- **Eisenhower Matrix**: Smart task classification by urgency and importance
- **Optimization Simulator**: Before vs After plan comparison with measurable improvements
- **Demo Mode**: One-click scenario loading for hackathon presentations
- **Presentation Mode**: Judge-friendly guided demonstration flow

## 🚀 Future Scope

* Calendar Integration
* GitHub Productivity Sync
* Internship Readiness Scoring
* Team Planning Mode
* Mobile Application
* AI Weekly Planning Assistant

## 🏗 Architecture


User Input
    ↓
Brain Dump Engine
    ↓
AI Analysis (Gemini)
    ↓
Node Generator
    ↓
Visual Canvas
    ↓
Conflict Detection
    ↓
Optimization Engine
    ↓
Timeline + Eisenhower Matrix


## 🛠  Tech Stack

### Frontend
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- React Flow (for visual graphs)

### Backend
- FastAPI
- Python
- Gemini API (Google AI)

### Database
- MongoDB Atlas

### Deployment
- Frontend: Vercel
- Backend: Render

## 📦 Project Structure

```
lifeos-ai/
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js app directory
│   │   ├── components/    # React components
│   │   ├── lib/           # Utility functions
│   │   └── types/         # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.js
├── backend/
│   ├── main.py            # FastAPI app entry point
│   ├── routers/           # API route handlers
│   ├── services/          # Business logic
│   ├── models/            # Pydantic models
│   ├── database.py        # MongoDB connection
│   ├── requirements.txt
│   └── render.yaml
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- MongoDB Atlas account
- Gemini API key

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY and MONGODB_URI
python main.py
```

The backend will be available at `http://localhost:8000`

### Environment Variables

**Backend (.env):**
```
GEMINI_API_KEY=your_gemini_api_key
MONGODB_URI=mongodb+srv://your_mongodb_uri
PORT=8000
```

**Frontend (.env.local):**
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📡 API Endpoints

### POST /api/analyze
Analyze user text and extract structured information

**Request:**
```json
{
  "text": "I want an Amazon internship. Need DSA. Need OS."
}
```

**Response:**
```json
{
  "goals": ["Amazon Internship"],
  "skills": ["DSA", "OS"],
  "events": [],
  "tasks": [],
  "deadlines": []
}
```

### POST /api/conflict
Analyze workload conflicts and risks

**Request:**
```json
{
  "analysis": { ... },
  "availableHours": 20
}
```

### POST /api/optimize
Generate AI-powered recommendations

### POST /api/timeline
Generate a timeline roadmap

### POST /api/youtube
Extract action items from a YouTube video

## 🎨 Design System

- **Theme**: Deep charcoal background with forest green accents
- **Layout**: Modern Bento Grid
- **Style**: Glassmorphism cards
- **Typography**: Clean, professional

## 🚀 Deployment

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Set `NEXT_PUBLIC_API_URL` environment variable to your backend URL
3. Deploy

### Backend (Render)

1. Connect your GitHub repository to Render
2. Set environment variables: `GEMINI_API_KEY`, `MONGODB_URI`, `PORT`
3. Deploy

## 🏆 Success Criteria

A judge should be able to:
1. Paste messy life goals
2. Click Analyze
3. Instantly receive a visual graph
4. See detected conflicts
5. Get optimization recommendations
6. View a timeline roadmap

All within 60 seconds.


## 📝 License

Copyright © 2026 Jyothika Kaveti
