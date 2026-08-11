# FitLance

FitLance is an AI-assisted freelance job matching platform. It turns a job
description and a freelancer CV into structured profiles, calculates an
explainable match score, identifies skill gaps, and proposes a development
roadmap.

## Current status

This repository contains the initial FitLance UI architecture and route samples.
The web shell, health endpoint, domain contracts, matching boundary, and mock
create-page states are available after dependencies are installed. Gemini, PDF
processing, persistence, and the complete user flow remain planned
implementation work.

## Architecture

```text
Job description ------------------+
                                  |
                                  v
                         AI extraction + Zod
                                  |
CV PDF -> text extraction --------+
                                  |
                                  v
                       deterministic match engine
                          |                  |
                          v                  v
                  score + explanation    skill gap
                                                 |
                                                 v
                                          roadmap generation
```

The language model may normalize unstructured input and draft a roadmap. The
matching engine remains the authority for score, matched skills, missing
skills, and explanations.

See `docs/ARCHITECTURE.md` for component boundaries and `HUONGDAN.md` for the
local run guide. See `design.md` for the route map and visual reference notes.

## Local setup

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. Add credentials only to `.env.local` or a supported secret store.
4. Install dependencies with `npm install`.
5. Run the development server with `npm run dev`.
6. Open `http://localhost:3000`.

Useful checks:

```text
npm run typecheck
npm run test
npm run build
```

Do not copy values from `info.txt` into source files. Its credential material
must be rotated before use.

## Planned submission flow

1. Enter a customer job description.
2. Upload a freelancer PDF.
3. Review normalized Job and Freelancer JSON.
4. Inspect the deterministic match score and reasons.
5. Review skill gaps and the generated roadmap.

## UI routes

- `/jobs`
- `/jobs/create`
- `/freelancers`
- `/freelancers/create`
- `/how-it-works`

Authentication, messaging, payments, portfolio crawling, and vector search are
deferred until the core demo is stable.
