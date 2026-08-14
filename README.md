# FitLance

FitLance is an AI-assisted freelance job matching platform. It turns a job
description and a freelancer CV into structured profiles, calculates an
explainable match score, identifies skill gaps, and proposes a development
roadmap.

## Current status

The repository contains a focused MVP runtime. The UI, Prisma/PostgreSQL
persistence, server-side AI boundary, PDF text extraction, deterministic
matching, session authentication, and role-based access control are wired
together. Gemini is optional for local development: when `GEMINI_API_KEY` is
blank, a deterministic IT-focused fallback provider keeps the demo runnable.

The seed data is synthetic and intended for testing only. Raw CV text is
currently persisted for the MVP flow; a retention and deletion policy is still
required before production use.

## Architecture

```text
Job description -> Gemini or fallback -> Zod Job JSON -> Prisma Job
CV PDF/text -> PDF extraction -> Gemini or fallback -> Zod Freelancer JSON
                                      |
                                      v
                          deterministic match engine
                              |                  |
                              v                  v
                       Match score/reasons    skill gaps
                                                     |
                                                     v
                                      Gemini or fallback roadmap -> Prisma
```

The language model may normalize unstructured input and draft a roadmap. The
matching engine remains the authority for score, matched skills, missing
skills, and explanations.

See `docs/ARCHITECTURE.md` for component boundaries and `HUONGDAN.md` for the
local run guide. See `design.md` for the route map and visual reference notes.

## Deployment status

The previous production deployment at
<https://fitlance-sigma.vercel.app> has been taken offline. Its Vercel
deployment was removed, and the GitHub integration for project `fitlance` is
disconnected, so pushes to `main` no longer trigger automatic deployments.
The Vercel project itself remains in the `le-trungs-projects-df4775cd` scope.

Older generated deployment URLs may still exist in Vercel. They were not
removed by this targeted shutdown and remain restricted to synthetic data.

This deployment is for the GFT test window and synthetic data only. The
database and Gemini credentials used for the deployment originated from local
configuration material that is treated as exposed; rotate them before using
the public deployment with real data.

## Local setup

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env` and set the PostgreSQL URLs. `GEMINI_API_KEY`
   may remain blank when using the local fallback provider. The default live
   model is `gemini-flash-latest`; override it with `GEMINI_MODEL` if needed.
3. Install dependencies with `npm install`.
4. Generate the Prisma client with `npx prisma generate`.
5. For an empty development database, run
   `npx prisma db push --schema .\\prisma\\schema.prisma`.
6. Seed synthetic IT data with `npm run db:seed`.
7. Run the development server with `npm run dev`.
8. Open `http://localhost:3000`.

`db push` is appropriate for this empty development database. Production
rollouts should use reviewed Prisma migrations and should not use
`--accept-data-loss` without an explicit schema diff review.

Useful checks:

```text
npm run typecheck
npm run test
npm run build
npx prisma validate --schema .\\prisma\\schema.prisma
```

The health endpoint is available at `GET /api/health` and reports the
`mvp-runtime` stage.

## Demo flow

1. Sign in at `/login` with a seeded demo account from the local account sheet.
2. As a customer, create a job at `/jobs/create`; FitLance normalizes it,
   persists it, calculates matches, and opens the ranking.
3. As a freelancer, create or update a profile at `/freelancers/create` by
   uploading a PDF or pasting profile text.
4. Open a match detail page to inspect the deterministic score, reasons, gaps,
   and roadmap generation.

Synthetic demo account credentials are stored in the local file
`..\Account.txt` outside the repository. They are not rendered by the web
application. Replace or disable them before using the application with real
users or data.

## UI routes

- `/jobs`
- `/jobs/create`
- `/freelancers`
- `/freelancers/create`
- `/how-it-works`

## Application routes

- `/`, `/login`, `/dashboard`
- `/jobs`, `/jobs/create`, `/jobs/[jobId]/matches`
- `/freelancers`, `/freelancers/create`
- `/matches/[matchId]`, `/how-it-works`, `/admin`

The API surface includes authentication, job/profile persistence, matching, the
health check, and roadmap generation. See `docs/ARCHITECTURE.md` for the route
matrix and permission boundaries.

Messaging, payments, portfolio crawling, vector search, registration, password
reset, rate limiting, CSRF review, and production migration management remain
deferred hardening or future product work.
