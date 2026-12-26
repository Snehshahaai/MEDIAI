# MedLearn 2.0

**Learn. Understand. Practise. Evaluate.**

An interactive, IMP-first medical learning platform for **MBBS Second-Year** students covering **Pathology**, **Pharmacology**, and **Microbiology** — combining structured lessons, interactive 3D visualizations, virtual laboratories, clinical cases, server-graded examinations, spaced repetition, and a source-grounded AI tutor in one application.

---

## Table of Contents

1. [At a Glance](#at-a-glance)
2. [What Students Can Do](#what-students-can-do)
3. [Architecture Overview](#architecture-overview)
4. [Project Structure](#project-structure)
5. [Interactive Modules & Labs](#interactive-modules--labs)
6. [Tech Stack](#tech-stack)
7. [Security & Access Model](#security--access-model)
8. [Local Setup](#local-setup)
9. [Environment Variables](#environment-variables)
10. [Available Scripts](#available-scripts)
11. [Deployment Guide (Vercel + Supabase)](#deployment-guide-vercel--supabase)
12. [Academic Foundation & Disclaimer](#academic-foundation--disclaimer)

---

## At a Glance

| Metric | Value |
| --- | --- |
| **Core Subjects** | Pathology (`16` IMPs), Pharmacology (`40` IMPs), Microbiology (`29` IMPs) |
| **Published Lessons** | `85` IMP-first structured lessons |
| **Flagship Interactive Topics** | `19` bespoke modules (pathway players, comparison quizzes, vignettes) |
| **Live 3D Models (Three.js)** | `3` (Bacterial Cell, RBC Morphology, GPCR Drug Binding) |
| **Simulators & Labs** | PK, DRC, Drug Matrix, Cell Injury, Gram Stain, AFB Stain, Anaemia Lab, Rx Lab, AST Lab |
| **Pricing & Access** | Free for MBBS students; public landing page (`/`) + login-required platform |
| **Design System** | Obsidian Spatial Bento (dark-first + light mode) · Playfair Display + Inter + JetBrains Mono |

---

## What Students Can Do

| Step | Feature | Route |
| --- | --- | --- |
| **1. Discover** | Public landing page showcasing the curriculum, live counts, and 3D preview | `/` |
| **2. Sign In** | Create a free account or sign in (redirects back to your requested page) | `/auth/login`, `/auth/register` |
| **3. Plan** | View progress, study plan, bookmarks, and due revisions | `/dashboard`, `/analytics`, `/profile` |
| **4. Learn** | Open any subject and study inside the 4-tab **Interactive Concept Studio** (`Understand`, `Visual & 3D`, `Clinical & Compare`, `Test Yourself`) | `/pathology`, `/pharmacology`, `/microbiology` |
| **5. Visualize** | Orbit real-time 3D biological & receptor models and run simulators | `/interactive` |
| **6. Practise** | Complete guided laboratory workflows and fictional patient cases | `/practicals`, `/clinical-cases` |
| **7. Test & Revise** | Take timed server-graded mock exams, 60s viva drills, review mistakes, and study SM-2 flashcards | `/examinations`, `/revision` |
| **8. Ask** | Query published lessons through the source-grounded RAG tutor | `/ai-tutor` |

> Tip: Press **`⌘K`** (macOS) or **`Ctrl+K`** (Windows/Linux) anywhere inside the app to open the global command palette.

---

## Architecture Overview

```text
  Browser / Student Device
           │
           ▼
  ┌─────────────────────────────────────────────────────────┐
  │ Next.js 16 Proxy Gate (src/proxy.ts)                    │
  │  • Public: /, /auth/login, /auth/register, /api/health  │
  │  • Protected pages → 307 to /auth/login?callbackUrl=... │
  │  • Protected APIs  → 401 Unauthorized JSON              │
  └──────────────────────────┬──────────────────────────────┘
                             │
           ┌─────────────────┼──────────────────┐
           ▼                 ▼                  ▼
  App Router Pages     Route Handlers     Client 3D & Labs
  (RSC + Streaming)    (src/app/api/*)    (Three.js / SSR-off)
  • Concept Studio     • Auth & RBAC      • Bacterial Cell 3D
  • Dashboards         • Zod validation   • RBC Morphology 3D
  • Exams & Cases      • Rate limiting    • GPCR Binding 3D
           │                 │
           └────────┬────────┘
                    ▼
          Services Layer (src/services/*)
          content · exam · rag · manifest
                    │
                    ▼
       Prisma ORM 6  ──►  PostgreSQL (Supabase + pgvector)
```

---

## Project Structure

```text
medlearn-2/
├── prisma/
│   ├── schema.prisma              # Normalized relational + pgvector schema
│   └── rls-policies.sql           # Supabase Row-Level Security policies
├── scripts/
│   ├── pdf-ingestion/             # Source checks, extraction & DB import CLI
│   ├── content-processing/        # IMP-to-textbook mapping scripts
│   └── seed-database/             # Subjects, units, lessons, questions, cases
├── tests/
│   ├── unit/                      # Vitest unit tests (44 passing)
│   └── e2e/                       # Playwright smoke test suite
├── docs/                          # Design specs & documentation
├── src/
│   ├── proxy.ts                   # Next.js 16 auth gate (public / vs login-required app)
│   ├── app/                       # Next.js App Router pages & API route handlers
│   │   ├── page.tsx               # Public Obsidian Spatial Bento landing page
│   │   ├── auth/                  # /auth/login, /auth/register
│   │   ├── dashboard/             # Personal student workspace
│   │   ├── pathology/             # Subject hub & [topicSlug] Concept Studio
│   │   ├── pharmacology/          # Subject hub & [topicSlug] Concept Studio
│   │   ├── microbiology/          # Subject hub & [topicSlug] Concept Studio
│   │   ├── interactive/           # 3D viewers & simulators hub
│   │   ├── practicals/            # Virtual Practical Laboratory
│   │   ├── clinical-cases/        # 8-step cross-subject clinical reasoning cases
│   │   ├── examinations/          # Mock exams, viva drills, bank & Mistake Notebook
│   │   ├── revision/              # SM-2 spaced repetition & flashcards
│   │   ├── ai-tutor/              # Source-grounded RAG tutor
│   │   ├── analytics/             # Coverage & personal study telemetry
│   │   ├── profile/               # Account settings & exam countdown
│   │   ├── resources/             # Academic source documents & search
│   │   ├── about/                 # Platform mission & capabilities
│   │   └── api/                   # REST endpoints (auth, exams, progress, AI, search)
│   ├── components/                # Modular UI by domain
│   │   ├── ai-tutor/              # RAG chat UI
│   │   ├── analytics/             # Coverage & progress charts
│   │   ├── auth/                  # Login & registration forms
│   │   ├── clinical-cases/        # Interactive 8-step case runner
│   │   ├── dashboard/             # Study planner, bookmarks & unit charts
│   │   ├── examination/           # Mock runner, question bank, viva & mistakes
│   │   ├── interactive/           # Three.js 3D canvases & simulators
│   │   ├── laboratory/            # Anaemia, Rx & Kirby-Bauer AST benches
│   │   ├── landing/               # Hero Bento showcase, FAQ & cross-subject view
│   │   ├── layout/                # AppShell sidebar/topbar & public footer
│   │   ├── learning/              # Concept Studio, Pathway Player, Compare & Vignettes
│   │   ├── navigation/            # Floating pill navbar & ⌘K command palette
│   │   ├── profile/               # Profile settings & countdown UI
│   │   ├── revision/              # Spaced repetition deck UI
│   │   ├── subjects/              # Subject overview & filters
│   │   ├── shared/                # Logo, theme provider, error boundaries, tilt cards
│   │   └── ui/                    # Reusable primitives (Button, Card, Badge, Progress)
│   ├── lib/                       # Pure logic, schemas, math & flagship studio data
│   │   ├── auth.ts                # Auth.js v5 configuration
│   │   ├── prisma.ts              # Global Prisma client singleton
│   │   ├── rate-limit.ts          # Sliding-window rate limiter with eviction cap
│   │   ├── validation.ts          # Zod schemas
│   │   ├── topic-concept-studio.ts# 19 flagship interactive topic modules
│   │   ├── topic-studio-links.ts  # Lesson → 3D/Lab/Case mapper
│   │   ├── spaced-repetition.ts   # SM-2 scheduling algorithm
│   │   ├── exam-scoring.ts        # Server-authoritative grading helpers
│   │   └── pharma-math.ts         # PK & DRC calculations
│   └── services/                  # Server-side DB & retrieval layer
│       ├── content-service.ts     # Cached IMP catalog, metrics, topic details & search
│       ├── exam-service.ts        # Filtered question bank queries
│       ├── rag-service.ts         # Grounded lesson chunk retrieval
│       ├── manifest-reader.ts     # Cached local manifest fallback reader
│       └── source-status-service.ts
├── .env.example                   # Environment variable template (no secrets)
├── next.config.ts                 # Security headers (CSP, HSTS, COOP, CORP)
└── package.json                   # Scripts including `prisma generate`
```

---

## Interactive Modules & Labs

| Category | Modules Included |
| --- | --- |
| **3D Viewers (Three.js)** | Bacterial Cell Envelope · RBC & Anaemia Morphology · GPCR Drug Binding |
| **Simulators** | Pharmacokinetics (PK) Curve · Log Dose-Response Curve · Drug Class Comparison Matrix · Cell Injury & Death · Gram Stain · Acid-Fast (ZN) Stain |
| **Virtual Lab Benches** | Anaemia & RBC Indices · Educational Prescription Writing · Kirby-Bauer AST |
| **Concept Studio Flagships (19)** | *Pathology:* Acute Inflammation, Iron Deficiency Anaemia, Megaloblastic Anaemia, Sickle Cell Anaemia, Myocardial Infarction, Shock, Nephrotic/Nephritic Syndrome · *Pharmacology:* ACE Inhibitors, Aspirin, Statins, Beta Blockers, H₂ Blockers vs PPIs, Competitive Antagonism · *Microbiology:* Tuberculosis, Malaria, Hypersensitivity I–IV, Enteric Fever, HIV, Acute Rheumatic Fever |

> All Three.js viewers load lazily (`ssr: false`), cap DPR at `2`, handle `webglcontextlost`, pause off-screen, respect `prefers-reduced-motion`, include Error Boundaries & non-WebGL fallbacks, and are clearly labeled as educational illustrations.

---

## Tech Stack

- **Frontend:** Next.js `16.5` (App Router, Turbopack), React `19`, TypeScript `5.9`, Tailwind CSS v4, Framer Motion, Lucide Icons
- **3D & Charts:** Three.js `0.188`, Recharts `3`
- **Backend & Database:** Next.js Route Handlers, PostgreSQL (`pgvector` / Supabase), Prisma ORM `6`
- **Authentication:** Auth.js v5 (`next-auth`), `bcryptjs` (cost 12), Zod `3`
- **Testing:** Vitest `3` (unit tests), Playwright (smoke tests)

---

## Security & Access Model

- **Auth-first access:** `/` (landing page), `/auth/login`, `/auth/register`, `/api/auth/*`, and `/api/health` are public; all learning pages redirect to `/auth/login?callbackUrl=<path>` and all protected APIs return `401`.
- **Defense-in-depth:** Enforced both in `src/proxy.ts` and inside every API handler via `auth()`.
- **Hardened headers:** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-DNS-Prefetch-Control: off`, and `poweredByHeader: false`.
- **Abuse prevention:** Per-IP / per-user rate limiting with bounded bucket eviction, strict Zod bounds, `Cache-Control: private, no-store` on private responses, anti-timing decoy bcrypt compare on login, safe open-redirect checks on `callbackUrl`, and server-authoritative exam grading (answer keys stripped during timed exams).
- **Database isolation:** Apply `prisma/rls-policies.sql` once in Supabase SQL Editor to lock down direct PostgREST access.

---

## Local Setup

1. **Install packages** (`postinstall` runs `prisma generate` automatically):
   ```bash
   npm install
   ```

2. **Create `.env.local` and generate an auth secret:**
   ```bash
   cp .env.example .env.local
   npx auth secret
   ```

3. **Fill in your PostgreSQL / Supabase connection URLs** inside `.env.local` (see table below).

4. **Push schema & seed data:**
   ```bash
   npm run db:push
   npm run db:seed
   ```

5. **Start the app:**
   ```bash
   npm run dev
   ```
   Open **http://localhost:3000**.

---

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection URL (use Supabase pooler URL on Vercel) |
| `DIRECT_URL` | Yes | Direct PostgreSQL URL for Prisma migrations / `db push` |
| `AUTH_SECRET` | Yes | Strong random secret for Auth.js JWT signing |
| `AUTH_TRUST_HOST` | Yes | Set to `true` for reverse proxies / Vercel |
| `AUTH_URL` | Yes | Base URL (`http://localhost:3000` locally, `https://...` in prod) |
| `NEXT_PUBLIC_APP_URL` | Yes | Public canonical URL used for metadata & sitemap |
| `LLM_API_KEY` | Optional | Server-side Gemini API key for AI Tutor synthesis |
| `LLM_MODEL` | Optional | Gemini model name (defaults to `gemini-2.0-flash`) |

*Never commit `.env`, `.env.local`, or private PDFs (`data/pdfs/`, `data/extracted/`).*

---

## Available Scripts

| Command | What It Does |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Run `prisma generate && next build` |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npm run test` | Run Vitest unit tests |
| `npm run test:e2e` | Run Playwright smoke tests |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:push` | Sync Prisma schema to PostgreSQL |
| `npm run db:seed` | Seed subjects, units, and curriculum records |
| `npm run ingest:check` | Check local academic source PDFs in `data/pdfs/` |
| `npm run ingest:extract` | Extract text from local source PDFs |
| `npm run ingest:map` | Map IMP topics to textbook headings |
| `npm run ingest:import` | Import mapped records into PostgreSQL |

---

## Deployment Guide (Vercel + Supabase)

1. **Supabase:** Run `prisma/rls-policies.sql` once in the **SQL Editor**.
2. **GitHub:** Initialize Git (if not already) and push the repo (`.gitignore` protects secrets & PDFs).
3. **Vercel:** Import the repository and add all required Environment Variables (`DATABASE_URL` pooler, `DIRECT_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST=true`, `AUTH_URL`, `NEXT_PUBLIC_APP_URL`, optional `LLM_API_KEY` / `LLM_MODEL`).
4. **Build:** Vercel automatically executes `prisma generate && next build`.
5. **Post-deploy smoke check:** Verify `/` (`200`), `/dashboard` redirects to `/auth/login`, account signup/login works, `/interactive?tool=rbc3d` loads, and `/api/health` returns `200`.

*Note for large multi-region scale:* Swap the in-memory store in `src/lib/rate-limit.ts` for Upstash Redis so rate limits persist across serverless instances.

---

## Academic Foundation & Disclaimer

- **Primary IMP Sources:** Pathology, Pharmacology, and Microbiology IMP documents (initially provided by BMC Government Medical College).
- **Supporting Textbooks:**
  - *Exam Preparatory Manual for Undergraduates — Pathology*, 4th Ed. (Ramadas Nayak & Rakshatha Nayak)
  - *Essentials of Medical Pharmacology*, 10th Ed. (KD Tripathi)
  - *Essentials of Medical Microbiology*, 3rd Ed. (Apurba S Sastry & Sandhya Bhat)
- **Educational Disclaimer:** All clinical cases, virtual practicals, prescription exercises, 3D models, and AI Tutor outputs are **educational simulations** only. They are not real patient records, medical advice, or certification of supervised laboratory competency. Original copyrighted textbooks remain excluded from this repository.
