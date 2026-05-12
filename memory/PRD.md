# AICJ PPDB Landing Page — Product Requirements Document

## Problem Statement (Original)
Landing page PPDB 2026/2027 untuk Sekolah Al Azhar Insan Cendekia Jatibening Bekasi (TK, SD, SMP, SMA). Tujuan: meningkatkan inquiry PPDB via WhatsApp, mengarahkan ke AI WhatsApp Assistant, mengumpulkan data lead, menampilkan citra sekolah Islam modern, terpercaya, akademik kuat, ramah keluarga.

## User Personas
- **Orang tua 28–45 tahun** di Bekasi/Jakarta Timur mencari sekolah Islam berkualitas untuk anak TK/SD/SMP/SMA
- **Admin Admission AICJ** untuk monitoring lead & booking via dashboard

## Tech Stack
- Backend: FastAPI + MongoDB + JWT + Emergent integrations (Claude Sonnet 4.5)
- Frontend: React 19 + React Router 7 + Tailwind + framer-motion + shadcn/ui
- Fonts: Outfit (heading) + Plus Jakarta Sans (body)
- Colors: emerald #059669, navy #1e3a8a, gold #d4af37, cream #fdfbf7

## Implemented Features (Dec 2025 — v1)

### Backend (`/app/backend/server.py`)
- POST `/api/leads` — public form submission
- GET `/api/leads` (auth) — filter by jenjang/timeline/concern/source
- GET `/api/leads/export` (auth) — CSV download
- POST `/api/bookings` — school visit booking
- GET `/api/bookings` (auth)
- GET `/api/stats` (auth) — totals & per-jenjang counts
- POST `/api/auth/login` — JWT (admin/admin123)
- POST `/api/chat` — Claude Sonnet 4.5 chatbot (AICJ-context system prompt, multi-turn)
- GET `/api/chat/{session_id}` — history

### Frontend Landing (`/` )
- Sticky Navbar with smooth scroll + mobile menu
- Hero with dual CTA (WhatsApp + Form) + floating AIMRL card
- Value Prop section
- Jenjang cards TK/SD/SMP/SMA (per-level WhatsApp prefilled)
- Keunggulan 6-grid (icons)
- AI WhatsApp Assistant explainer section (4 steps)
- Alur PPDB timeline (6 steps)
- Lead form (validation, success state, persisted to Mongo)
- School Visit booking modal
- Nurturing 4-card
- Testimoni 3-card with star ratings
- FAQ accordion (8 items)
- Final CTA (emerald gradient)
- Footer with placeholder contact info
- Floating WhatsApp button (bottom-left)
- Floating AI Chatbot widget (bottom-right) with suggested prompts

### Frontend Admin (`/admin/login` → `/admin`)
- JWT login form
- Stats cards (total leads, bookings, per-jenjang)
- Tabs: Leads / Bookings
- Filters (jenjang/timeline/concern/source) + reset
- CSV export
- Logout

## Testing
- Backend pytest: 17/17 passed (auth, CRUD, CSV, real Claude chat multi-turn)
- Frontend E2E: all critical flows passed
- Test credentials: see `/app/memory/test_credentials.md`

## Prioritised Backlog
### P1
- Replace placeholders: WhatsApp number, address, email, Instagram, Google Maps, video profile
- Add rate-limit / honeypot on public POST `/api/leads` and `/api/bookings`
- Real testimoni & gallery images per jenjang

### P2
- Conversion analytics events (form submit, WA click, booking click)
- Email/SendGrid notification to admin on new lead
- Multi-step lead-magnet form variant
- Open house event page
- Auto-reply WhatsApp template per jenjang via Twilio

### P3
- Multi-language EN/ID toggle
- Admin user management (multiple roles)
- Lead status pipeline (new → contacted → school-visit → enrolled)

## Setup
- `EMERGENT_LLM_KEY`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` set in `/app/backend/.env`
- `REACT_APP_BACKEND_URL` in `/app/frontend/.env`
