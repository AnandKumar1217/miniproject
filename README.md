# AI Phishing Email Detector

A full-stack phishing email detection app with React frontend, Express backend, MongoDB storage and an AI-powered phishing scorer.

## Features

- Analyze email text for phishing risk
- AI/heuristic classification with confidence score
- Store scans in MongoDB
- Dashboard analytics and history filters
- React + Tailwind UI with animations

## Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and optionally `OPENAI_API_KEY`.
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
4. Start backend and frontend in separate terminals:
   ```bash
   cd backend
   npm run dev
   ```
   ```bash
   cd frontend
   npm run dev
   ```

## API Endpoints

- `POST /api/analyze-email`
- `GET /api/history`
- `GET /api/stats`
