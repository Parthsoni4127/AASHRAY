# AASHRAY — Complete Setup Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Frontend Setup](#frontend-setup)
3. [Supabase Setup](#supabase-setup)
4. [Backend Setup](#backend-setup)
5. [AI Integration (Gemini)](#ai-integration)
6. [Running in Development](#running-in-development)
7. [Production Deployment](#production-deployment)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | 18+ | Tested on v26 |
| npm | 10+ | Comes with Node.js |
| Python | 3.11+ | For backend only |
| Git | Any | Optional |

---

## Frontend Setup

```bash
# 1. Navigate to frontend directory
cd aashray/frontend

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.example .env

# 4. Edit .env (see Environment Variables section)
# nano .env   OR   code .env

# 5. Start development server
npm run dev
# → Runs at http://localhost:5173

# 6. Production build
npm run build
npm run preview
```

### Environment Variables (Frontend)

Create `frontend/.env`:

```env
# Supabase (get from supabase.com → Project → Settings → API)
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Backend API URL
VITE_API_URL=http://localhost:8000
```

> **Note:** If `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are left empty, the app runs in **Development Mode** — all UI features work, but authentication and database storage are disabled.

---

## Supabase Setup

### Step 1: Create Project
1. Go to [supabase.com](https://supabase.com) → Sign Up / Sign In
2. Click **New Project**
3. Choose your organization
4. Set a project name: `aashray`
5. Set a database password (save it!)
6. Select your region
7. Click **Create new project** (takes ~2 minutes)

### Step 2: Run Database Migrations
1. Go to your Supabase project
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the contents of `database/migrations/001_initial_schema.sql`
5. Click **Run** (green button)
6. Create another new query
7. Copy and paste `database/migrations/002_rls_policies.sql`
8. Click **Run**

### Step 3: Create Storage Bucket
1. Go to **Storage** in the left sidebar
2. Click **New Bucket**
3. Name: `project-media`
4. Toggle: **Public bucket** = OFF (keep private)
5. Click **Save**

### Step 4: Get API Keys
1. Go to **Settings** → **API**
2. Copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_KEY` (backend only, keep secret!)

### Step 5: Configure Authentication
1. Go to **Authentication** → **Providers**
2. Email provider is enabled by default ✓
3. (Optional) Enable Google OAuth if desired
4. Go to **Authentication** → **URL Configuration**
5. Set **Site URL**: `http://localhost:5173` (development) or your production URL

---

## Backend Setup

> **Note:** Python is required. The backend enables real AI design recommendations and persistent project storage.

### Step 1: Install Python Dependencies

```bash
cd aashray/backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (macOS/Linux)
source venv/bin/activate

# Install packages
pip install -r requirements.txt
```

### Step 2: Configure Environment

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...  # service_role key!
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
JWT_SECRET=your-random-secret-string-at-least-32-chars
CORS_ORIGINS=http://localhost:5173
PORT=8000
```

### Step 3: Run the Backend

```bash
# Development (with auto-reload)
uvicorn main:app --reload --port 8000

# Production
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

API documentation: **http://localhost:8000/docs**
Health check: **http://localhost:8000/health**

---

## AI Integration

### Google Gemini API

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click **Get API Key** → **Create API Key**
4. Copy the key
5. Add to `backend/.env`:
   ```
   GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

The AI Architect chatbot and AI Design Studio will automatically use Gemini when the key is configured.

> **Without API key**: The app displays a "Backend not connected" notice and shows demo recommendations instead of real AI output.

---

## Running in Development

### Both Frontend + Backend

**Terminal 1 (Frontend):**
```bash
cd aashray/frontend
npm run dev
# → http://localhost:5173
```

**Terminal 2 (Backend):**
```bash
cd aashray/backend
source venv/bin/activate  # Windows: venv\Scripts\activate
uvicorn main:app --reload
# → http://localhost:8000
```

### Frontend Only (No Python required)
```bash
cd aashray/frontend
npm run dev
# Works in Dev Mode — all UI features accessible
```

---

## Production Deployment

### Frontend (Vercel / Netlify)
```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

Add environment variables in your hosting platform's dashboard.

### Backend (Railway / Render / VPS)
```bash
# Using uvicorn
uvicorn main:app --host 0.0.0.0 --port $PORT

# Using Docker
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Troubleshooting

### "Supabase not configured" banner
→ Normal in Dev Mode. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `frontend/.env`

### "Backend not connected" in AI Studio
→ Start the FastAPI backend (`uvicorn main:app --reload`) and add `GEMINI_API_KEY`

### TypeScript build errors
→ Run `npm run build` in `/frontend` and check the error messages

### PostCSS / Tailwind errors
→ Make sure `@tailwindcss/postcss` is installed: `npm install -D @tailwindcss/postcss`

### 3D Viewer not loading
→ The 3D scene is built with Three.js geometry — no external files needed. Check browser console for WebGL errors.

### Python not found
→ Install Python 3.11+ from [python.org](https://python.org). The frontend works without Python.
