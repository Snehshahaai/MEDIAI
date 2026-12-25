# Interactive Topic Concept Studio — Short Design Doc

**Date:** 2026-12-25  
**Status:** Approved by user (`Approach A`)

## Intent & Why
Opening an MBBS Second-Year topic currently shows a long vertical stack of static Markdown cards followed by flashcards, MCQs, and SAQ/LAQ outlines — making it feel like a plain text + Q&A dump. Interactive 3D models and simulators exist, but clicking them takes students out of the lesson.

The goal is to turn every topic page into a focused **Interactive Concept Studio** matching MedLearn 2.0's Obsidian Spatial Bento design system, where students **understand mechanisms visually first, inspect 3D/lab simulations in place, compare differentials, reason through short clinical vignettes, and test themselves in a dedicated tab**.

## Goals
- Replace the single vertical text+Q&A wall with 4 clear tabbed modes: **Understand**, **Visual & 3D**, **Clinical & Compare**, and **Test Yourself**.
- Ship **bespoke interactive modules** (step-by-step Pathway Player, side-by-side Comparison Matrix, Progressive Clinical Micro-Vignette, High-Yield Exam Traps/Mnemonics) across flagship Pathology, Pharmacology, and Microbiology IMP topics.
- Lazy-embed existing real Three.js 3D viewers and simulators (`rbc3d`, `cell3d`, `gpcr3d`, `drc`, `pk`, `gram`, `cell`) directly inside the **Visual & 3D** tab so students never lose lesson context.
- Provide clean, zero-migration progressive enhancement for all remaining topics (collapsible concept cards, depth toggle between Structured Notes & Exam-Skeleton highlights, auto-parsed comparison callouts, contextual Ask AI Tutor prompts).

## Non-Goals & Anti-Goals
- No database schema migrations or Admin CMS JSON block editor in this milestone (can be added later as Approach B).
- Do not auto-mount WebGL canvases on initial lesson page load — mount only when the student opens the **Visual & 3D** tab (keeps pages fast and respects mobile GPUs).
- Do not invent textbook page numbers, university PYQ labels, or unverified clinical statistics. Clinical micro-vignettes are explicitly badged **Educational Simulation**.

## Approaches Considered
1. **Approach A — Universal Tabbed Concept Studio + Flagship Interactive Pack (Chosen):** Upgrades all 85 published topics immediately with zero schema risk, embeds existing live 3D viewers/simulators inline, and delivers rich pathway players & clinical cases across core high-yield topics.
2. **Approach B — Database-Backed Visual Block Editor:** Clean long-term CMS authoring, but 3–4× slower and delays student value.
3. **Approach C — Custom 3D Canvas per Topic:** Heavy, slow to verify medically, and covers only a small fraction of topics.

## Architecture
- `src/lib/topic-concept-studio.ts` — Typed flagship concept modules (pathway steps, comparison matrices, progressive clinical vignettes, exam-trap mnemonics, inline studio tool mapping) with deterministic slug + keyword lookup.
- `src/components/learning/topic-pathway-player.tsx` — Keyboard-operable interactive mechanism stepper with molecule focus badge, clinical link, trap reveal, and contextual AI Tutor link.
- `src/components/learning/topic-clinical-compare.tsx` — Interactive comparison switcher/table and progressive-clue educational micro-vignette.
- `src/components/learning/topic-inline-studio-embed.tsx` — Lazy SSR-safe (`ssr: false`) inline wrapper for existing 3D viewers & simulators.
- `src/components/learning/topic-concept-studio.tsx` — 4-tab Concept Studio shell replacing the stacked card wall inside `src/components/learning/topic-lesson-layout.tsx`.
- `tests/unit/topic-concept-studio.test.ts` — Unit tests verifying module resolution, data completeness, and clean fallbacks.

## Verification
- `npm run lint`, `npm run typecheck`, `npm run test` (including new studio tests), and `npm run build`.
- Smoke check live topic routes across Pathology, Pharmacology, and Microbiology on `http://localhost:3000`.
