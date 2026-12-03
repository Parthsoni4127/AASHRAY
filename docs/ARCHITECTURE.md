# AASHRAY — System Architecture

## Overview

AASHRAY is a full-stack AI-powered interior design platform. It follows a **three-tier architecture**: a React SPA for the UI, a FastAPI service for AI orchestration and business logic, and Supabase (PostgreSQL + Auth + Storage) for persistence.

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENT BROWSER                     │
│                                                         │
│   React 18 + Vite + Tailwind CSS + shadcn/ui            │
│   React Router v6  │  TanStack Query  │  Supabase JS    │
└──────────────┬──────────────────────────────────────────┘
               │  HTTPS
     ┌─────────▼──────────┐        ┌──────────────────────┐
     │   FastAPI Backend  │◄──────►│   Google Gemini API  │
     │   (Python 3.11+)   │        │  (gemini-1.5-pro)    │
     │                    │        └──────────────────────┘
     │  • AI orchestration│
     │  • Image analysis  │
     │  • Design engine   │
     └─────────┬──────────┘
               │  supabase-py (service role)
     ┌─────────▼──────────────────────────────────────────┐
     │                     SUPABASE                        │
     │                                                     │
     │  PostgreSQL 15   │  Auth (JWT)  │  Storage (S3)    │
     │  Row Level Sec.  │  OAuth 2.0   │  project-media   │
     └─────────────────────────────────────────────────────┘
```

---

## Component Details

### Frontend (`/frontend`)

| Layer | Technology |
|-------|-----------|
| Framework | React 18 with Vite |
| Styling | Tailwind CSS + shadcn/ui component library |
| Routing | React Router v6 |
| Server state | TanStack Query (React Query) |
| Auth | Supabase Auth (email/password + OAuth) |
| Storage uploads | Supabase Storage JS client |
| HTTP client | Axios (for backend API calls) |

**Key directories:**
```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route-level page components
│   ├── hooks/           # Custom React hooks (useAuth, useProjects, …)
│   ├── lib/             # Supabase client, API helpers
│   └── types/           # TypeScript type definitions
└── public/
```

### Backend (`/backend`)

| Layer | Technology |
|-------|-----------|
| Framework | FastAPI + Uvicorn |
| AI SDK | Google Generative AI Python SDK |
| DB client | supabase-py (service-role key) |
| Auth validation | Supabase JWT verification |
| Image processing | Pillow |

**Key modules:**
```
backend/
├── main.py              # App entrypoint, CORS, router registration
├── routers/
│   ├── designs.py       # POST /designs/generate, GET /designs/{id}
│   ├── projects.py      # CRUD for projects
│   └── chat.py          # Streaming AI chat endpoint
├── services/
│   ├── gemini.py        # Gemini API wrapper & prompt templates
│   ├── vastu.py         # Vastu Shastra analysis logic
│   └── storage.py       # Supabase Storage helpers
└── models/              # Pydantic request/response schemas
```

### Database (Supabase / PostgreSQL)

#### Entity-Relationship Diagram

```
auth.users (Supabase-managed)
     │ 1
     │ (trigger: handle_new_user)
     ▼ 1
profiles ────────────────────────────────────────┐
     │ 1                                          │ 1
     ▼ N                                          ▼ N
projects                                   chat_sessions
     │ 1                                          │ 1
     ├──────────────── N project_media            ▼ N
     │                                      chat_messages
     ├──────────────── N design_requests
     │                        │ 1
     └──────────────── N design_results ◄───────┘
                              │ 1
                              ▼ N
                        saved_designs
                              │ N
                              ▼ 1
                           profiles
```

#### Tables Summary

| Table | Purpose |
|-------|---------|
| `profiles` | Extended user data, mirrors `auth.users` |
| `projects` | User design projects (apartment, villa, …) |
| `project_media` | Uploaded images/videos for a project |
| `design_requests` | AI design request parameters |
| `design_results` | Structured AI output (JSONB) per request |
| `saved_designs` | User-bookmarked design results |
| `chat_sessions` | Conversation threads with the AI |
| `chat_messages` | Individual messages within a session |

#### Security Model

- **Row Level Security (RLS)** is enabled on every table.
- Users can only SELECT / INSERT / UPDATE / DELETE their own rows.
- The backend accesses Supabase with the **service-role key**, bypassing RLS only where explicitly needed (e.g. writing AI results).
- Storage objects are namespaced by `{user_id}/{filename}` and protected by RLS policies on `storage.objects`.

---

## Data Flow: AI Design Generation

```
User submits design request
        │
        ▼
Frontend POSTs to /designs/generate
        │
        ▼
Backend validates JWT → reads project context from Supabase
        │
        ▼
Backend fetches uploaded images from Supabase Storage
        │
        ▼
Gemini API called with:
  • System prompt (design expert persona)
  • User description + style preferences
  • Base64-encoded room images (vision)
        │
        ▼
Gemini returns structured JSON design recommendations
        │
        ▼
Backend writes result to design_results table (JSONB content)
        │
        ▼
Frontend polls / receives result → renders design cards
```

---

## Authentication Flow

```
User enters credentials
        │
        ▼
Supabase Auth issues JWT (access + refresh tokens)
        │
        ├─► Frontend stores tokens in localStorage (via Supabase JS)
        │
        └─► Backend receives Bearer token on each request
                │
                ▼
            Supabase JWT verified → user_id extracted
                │
                ▼
            RLS policies enforce data isolation
```

---

## Deployment Topology (Production)

```
         ┌──────────┐    CDN    ┌───────────────┐
  Users ──►  Vercel  ├──────────► React SPA      │
         └──────────┘           │ (static files) │
                                └───────────────┘
                                        │ API calls (HTTPS)
                                        ▼
                               ┌────────────────┐
                               │ Railway/Render  │
                               │  FastAPI app    │
                               └───────┬────────┘
                                       │
                     ┌─────────────────┼──────────────────┐
                     ▼                 ▼                  ▼
              Supabase DB       Supabase Auth      Supabase Storage
              (PostgreSQL)       (GoTrue)          (S3-compatible)
```

---

## Environment Variables Reference

### Frontend

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `VITE_API_URL` | Backend base URL |

### Backend

| Variable | Description |
|----------|-------------|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Service-role key (bypass RLS) |
| `GEMINI_API_KEY` | Google Gemini API key |
| `ENVIRONMENT` | `development` or `production` |
