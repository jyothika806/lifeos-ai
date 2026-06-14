# Setup Guide for LifeOS AI

## Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd lifeos-ai
```

### 2. Get API Keys

#### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Save it for later

#### MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string

### 3. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

Create `.env` file:
```bash
GEMINI_API_KEY=your_gemini_api_key
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lifeos_ai
PORT=8000
```

Run the backend:
```bash
python main.py
```

Backend will be available at `http://localhost:8000`

### 4. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Run the frontend:
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

## Testing the Application

1. Open `http://localhost:3000` in your browser
2. Click "Start Brain Dump"
3. Enter text like: "I want an Amazon internship. Need DSA, OS, DBMS. Hackathon in 7 days."
4. Click "Analyze My Life"
5. Explore the visual canvas, conflicts, optimizer, and timeline

## Troubleshooting

### Backend won't start
- Check if port 8000 is already in use
- Verify Python version is 3.9+
- Ensure all dependencies are installed

### Frontend can't connect to backend
- Check if backend is running
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check CORS settings in backend

### Gemini API errors
- Verify your API key is correct
- Check if you have API quota remaining
- Ensure the key is set in `.env` file

### MongoDB connection errors
- Verify your connection string is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

## Development Tips

### Hot Reload
- Frontend: Next.js has built-in hot reload
- Backend: Use `uvicorn main:app --reload` for hot reload

### Debugging
- Frontend: Use browser DevTools
- Backend: Check terminal output for errors

### Adding New Features
1. Add component in `frontend/src/components/`
2. Add route in `backend/routers/`
3. Add service in `backend/services/`
4. Update types in `frontend/src/types/`
