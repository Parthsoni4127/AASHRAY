# AASHRAY — AI-Powered Architecture & Home Design Platform

> **Your Space. Your Style. Your Dream Home.**

A premium, production-quality full-stack web application for AI-powered architecture and home transformation.

---

## ✨ Features

### 🏠 Core Platform
- **Breathtaking Landing Page** — Cinematic architectural imagery with smooth scroll animations
- **Responsive Design** — Mobile, tablet, and desktop optimized
- **Premium UI** — Forest Green + Champagne Gold design system

### 🤖 AI-Powered Tools
- **AI Design Studio** — Upload room/exterior images, describe your vision, receive detailed design recommendations
- **Interior Design Studio** — Room-specific design with style/color/material selectors
- **Exterior Architecture Studio** — Facade, roof, and color configuration
- **AI Architect Chatbot** — Real-time architecture Q&A powered by Gemini AI
- **Vastu Assistant** — Traditional Indian architectural guidance by room direction
- **Balcony & Garden Designer** — Outdoor space transformation with plant/furniture planning

### 📐 3D Viewer
- Interactive Three.js architectural house model
- Orbit controls (rotate, zoom, pan)
- Auto-rotate, environment lighting presets
- Built from pure Three.js geometry — no external model files needed

### 🔐 Authentication
- Supabase Auth (Email + Password)
- Protected routes
- Dev mode (works without Supabase configured)
- Session persistence

### 📁 Project Management
- Create / Edit / Delete projects
- Sample data in dev mode
- Supabase DB integration when configured

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, TypeScript |
| Styling | Tailwind CSS v4, Framer Motion |
| 3D | Three.js, React Three Fiber, Drei |
| Icons | Lucide React |
| Auth & DB | Supabase (PostgreSQL + Auth + Storage) |
| Backend | FastAPI (Python), Pydantic |
| AI | Google Gemini API |
| State | React Context, Zustand |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (tested on v26)
- npm 10+
- Python 3.11+ (for backend)

### 1. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your credentials (optional for dev mode)
npm run dev
```

Frontend runs at: **http://localhost:5173**

> **Dev Mode**: The app works without any credentials. Navigation, 3D viewer, and all UI features function in demo mode.

### 2. Backend Setup (Optional for Full AI Features)

```bash
# Requires Python 3.11+
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
uvicorn main:app --reload
```

Backend API runs at: **http://localhost:8000/docs**

### 3. Environment Variables

**Frontend** (`frontend/.env`):
```
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_API_URL=http://localhost:8000
```

**Backend** (`backend/.env`):
```
SUPABASE_URL=https://yourproject.supabase.co
SUPABASE_SERVICE_KEY=your_service_role_key
GEMINI_API_KEY=your_gemini_api_key
```

---

## 🗄 Database Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Run `database/migrations/001_initial_schema.sql` in the SQL Editor
3. Run `database/migrations/002_rls_policies.sql` for Row Level Security
4. Add your Supabase URL and anon key to `frontend/.env`

---

## 📂 Project Structure

```
aashray/
├── frontend/                 # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/     # Landing page sections
│   │   │   ├── dashboard/   # Sidebar, Header
│   │   │   ├── ui/          # Shared UI components
│   │   │   └── three/       # 3D Viewer
│   │   ├── pages/
│   │   │   ├── auth/        # SignIn, SignUp, ForgotPassword
│   │   │   └── dashboard/   # All dashboard pages
│   │   ├── context/         # AuthContext
│   │   ├── services/        # Supabase client
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utility functions
│   └── ...
├── backend/                  # FastAPI Python
│   ├── app/
│   │   ├── api/routes/      # projects, chat, uploads, profile
│   │   ├── core/            # config, database
│   │   ├── schemas/         # Pydantic models
│   │   └── services/        # AI service (Gemini)
│   └── main.py
├── database/
│   └── migrations/          # SQL schema + RLS policies
└── docs/                    # Documentation
```

---

## 🌐 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Premium Landing Page |
| `/signin` | Sign In |
| `/signup` | Create Account |
| `/forgot-password` | Password Reset |
| `/dashboard` | Overview |
| `/dashboard/projects` | Project Management |
| `/dashboard/ai-studio` | AI Design Studio |
| `/dashboard/interior` | Interior Design |
| `/dashboard/exterior` | Exterior Architecture |
| `/dashboard/vastu` | Vastu Assistant |
| `/dashboard/garden` | Garden Designer |
| `/dashboard/ai-architect` | AI Chatbot |
| `/dashboard/saved` | Saved Designs |
| `/dashboard/settings` | User Settings |

---

## 🔑 Getting API Keys

### Supabase
1. Go to [supabase.com](https://supabase.com) → New Project
2. Settings → API → Copy `URL` and `anon public` key

### Gemini API
1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Get API Key → Copy key

---

## 📄 License

MIT © 2026 AASHRAY
