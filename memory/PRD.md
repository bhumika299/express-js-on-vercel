# Bhumika Samarth — Portfolio PRD

## Original Problem Statement
Build a clean, elegant, and highly professional personal portfolio website for a Computer Science (Data Science) student named Bhumika Samarth using the MERN stack — adapted to FastAPI + React + MongoDB per user's choice. Harvard/Ivy-League minimalist aesthetic, light theme, Playfair Display headings + Inter body. Sections: Hero, About, Skills grid, Projects (dynamic from DB), Experience (vertical timeline), Achievements, Contact (stored to MongoDB). SEO-friendly, sticky navbar, smooth scroll, resume download.

## User Personas
- Recruiters & hiring managers for data / full-stack / IoT roles
- Professors & academic collaborators
- Community members (Hive Society)

## Architecture
- **Frontend**: React 19, React Router, Tailwind CSS, Shadcn primitives, sonner toasts, axios, lucide-react icons. Fonts: Playfair Display, Inter, JetBrains Mono.
- **Backend**: FastAPI (Python) with Motor (async MongoDB). `/api` prefix. Pydantic v2 models. Auto-seeds 4 projects on startup.
- **DB**: MongoDB (env: MONGO_URL, DB_NAME). Collections: `projects`, `contact_messages`.

## API Surface
- `GET /api/` — health
- `GET /api/projects` — list (sorted by order)
- `POST /api/projects` — create
- `PUT /api/projects/{id}` — update
- `DELETE /api/projects/{id}` — delete
- `POST /api/contact` — submit contact form
- `GET /api/contact` — list (for future admin use)

## What's Implemented (Feb 2026)
- [x] Editorial Ivy-League light theme (white bg, slate text, #1E3A8A accent)
- [x] Sticky glass navbar with smooth-scroll + mobile menu
- [x] Hero with name, title, tagline, View Work / Resume / Contact CTAs, decorative bg image
- [x] About with profile image + 3 highlights (Internships / Projects / Hive Society)
- [x] Skills grid (5 categories, tag-style, no progress bars)
- [x] Projects fetched from MongoDB — 4 seeded (SoloConnect, Student Dropout Prediction, Smart Home Security, Online Appointment System), magazine-style asymmetric grid, GitHub links
- [x] Experience vertical timeline (4 internships, 2025)
- [x] Achievements list (SIH, CIH 1.0 & 3.0, Hive Society co-founder, Basketball)
- [x] Contact form → POST /api/contact → MongoDB, sonner toasts, humanized validation errors
- [x] Footer with GitHub, LinkedIn, Email links
- [x] Resume PDF download link at /resume.pdf (placeholder)
- [x] SEO meta tags (description, keywords, OG tags), Inter + Playfair Display loaded
- [x] data-testid on all interactive elements
- [x] 100% backend + frontend test pass via testing_agent_v3

## Backlog / Next Tasks
- **P1**: Replace placeholder `/app/frontend/public/resume.pdf` with real resume
- **P1**: Replace placeholder profile photo with Bhumika's actual photo
- **P2**: Optional admin panel for project CRUD (currently DB-seeded only)
- **P2**: Analytics / view-tracker for portfolio
- **P2**: Blog / writing section
- **P2**: Case-study deep-dive page per project (React Router route)
- **P3**: Dark-mode toggle
- **P3**: i18n support

## Test Credentials
N/A — no authentication in MVP.
