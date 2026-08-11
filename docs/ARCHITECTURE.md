# FitLance Architecture

Status: Current MVP implementation. Verified against the working tree and the
connected PostgreSQL database on 2026-08-11.

## Product boundary

FitLance connects a customer job to a freelancer profile. The MVP optimizes
for one explainable end-to-end flow rather than a complete marketplace:

```text
job description -> normalized Job -> deterministic matching
CV PDF or profile text -> extracted text -> normalized FreelancerProfile
matching result -> score, evidence, skill gaps -> roadmap
```

Authentication and role-based access control are included so the flow can be
tested as customer, freelancer, and admin workspaces. Payments, chat, bidding,
portfolio crawling, embeddings, and multi-tenant billing remain outside this
MVP.

## Runtime layers

```text
src/app                 Next.js App Router pages, forms, and HTTP routes
src/components          Shared header, footer, and match presentation
src/features            Provider- and database-independent domain types
src/lib/auth             Password hashing, sessions, route permissions
src/lib/ai               Gemini adapter, fallback adapter, Zod contracts
src/lib/documents        PDF validation and text extraction
src/lib/matching         Deterministic skill aliases and score calculation
src/lib/mvp               Persistence services and server actions
prisma                   PostgreSQL schema and synthetic seed
data/seed                Synthetic IT jobs and freelancer profiles
docs                     Product and agent handoff documents
```

## Implemented UI routes

- `/` - landing page and product value proposition.
- `/login` - email/password login for seeded test accounts.
- `/dashboard` - authenticated role-aware workspace.
- `/jobs` - authenticated job directory; freelancers see active jobs.
- `/jobs/create` - customer/admin job creation and matching flow.
- `/jobs/[jobId]/matches` - customer/admin ranked match results.
- `/freelancers` - role-aware freelancer directory.
- `/freelancers/create` - freelancer/admin PDF or text profile flow.
- `/matches/[matchId]` - authorized match detail and roadmap view.
- `/how-it-works` - explanation of the AI and deterministic boundaries.
- `/admin` - admin-only role and skill-catalog view.

## Information flow

```text
Customer job form
       |
       v
server action or POST /api/jobs
       |
       v
getAiProvider() -> GeminiProvider or deterministic fallbackProvider
       |
       v
Zod Job contract -> Prisma Job.normalizedData
       |
       v
calculateMatch(Job, FreelancerProfile) for every available profile
       |
       +--> Prisma Match.score and Match.resultData
       |
       +--> matched skills, missing skills, and reasons owned by code
       |
       v
roadmap action or POST /api/matches/:matchId/roadmap
       |
       v
validated roadmap -> Prisma Roadmap.data
```

The freelancer path uses the same boundary after `extractPdfText` validates a
PDF's type and 5 MB size limit. Pasted profile text bypasses PDF extraction
but still must contain at least 40 characters before provider parsing.

## Component responsibilities

### Web layer: `src/app`

Owns routing, forms, authenticated page entry, loading states, redirects, and
user-visible errors. It does not contain Gemini credentials or score rules.

### Authentication: `src/lib/auth`

Passwords are hashed with scrypt. A random session token is sent in an HttpOnly
cookie; only its SHA-256 hash is stored in `Session`. `requireUser`,
`requireRole`, and `requirePermission` guard pages and server actions.

### AI boundary: `src/lib/ai`

`GeminiProvider` sends server-side prompts and validates JSON with Zod. Missing
`GEMINI_API_KEY` selects `fallbackProvider`, which performs deterministic IT
skill/domain extraction and produces a safe roadmap for local demonstrations.
Configured Gemini failures are returned to the caller instead of silently
changing the result source.

### Matching boundary: `src/lib/matching`

This layer owns aliases, evidence rules, score weights, matched skills, missing
skills, and human-readable reasons. The score is reproducible for the same
normalized inputs and is never delegated to the language model.

### Persistence boundary: `prisma` and `src/lib/mvp`

Prisma stores users, sessions, the skill catalog, jobs, freelancer profiles,
matches, and roadmaps. `src/lib/mvp/service.ts` validates normalized JSON at
the persistence boundary, applies ownership checks, and performs upserts for
matches and roadmaps.

## Role and ownership matrix

| Capability | ADMIN | CUSTOMER | FREELANCER |
| --- | --- | --- | --- |
| View dashboard | Yes | Yes | Yes |
| Post jobs | Yes | Yes | No |
| Browse profiles | Yes | Yes | Own profile in profile workspace |
| Create/update own profile | Yes | No | Yes |
| Run matching | Yes | Own jobs | No |
| View ranked matches | Yes | Own jobs | No |
| View own match details | Yes | Own job matches | Own profile matches |
| Manage skill catalog view | Yes | No | No |

The database also keeps nullable ownership links for compatibility with seeded
legacy/demo records. New writes associate jobs and profiles with the signed-in
user.

## HTTP API

| Method and route | Access | Responsibility |
| --- | --- | --- |
| `GET /api/health` | Public | Runtime health and stage. |
| `POST /api/auth/login` | Public | Verify credentials and create a session. |
| `POST /api/auth/logout` | Session | Destroy the current session. |
| `GET /api/auth/me` | Public | Return the current user or `null`. |
| `GET /api/jobs` | Authenticated | List jobs according to role visibility. |
| `POST /api/jobs` | Customer/admin | Normalize, persist, and match a job. |
| `GET /api/freelancers` | Authenticated | List profiles without raw CV text. |
| `POST /api/freelancers` | Freelancer/admin | Parse PDF/text and upsert a profile. |
| `GET /api/jobs/:jobId/matches` | Customer/admin owner | Return a job and ranked matches. |
| `POST /api/jobs/:jobId/matches` | Customer/admin owner | Recalculate persisted matches. |
| `POST /api/matches/:matchId/roadmap` | Authorized match user | Generate and persist a roadmap. |

## Database lifecycle

For the empty development database, the authorized command is:

```text
npx prisma db push --schema .\\prisma\\schema.prisma
npm run db:seed
```

The current connected database is synchronized and seeded with synthetic data.
Production should move from repeated `db push` to reviewed migrations and add
raw CV retention/deletion controls before accepting real documents.

## Non-goals and remaining hardening

- User registration, password reset, session rotation/revocation UI.
- Rate limiting and a full CSRF review for auth and mutation endpoints.
- Gemini retry/backoff, provider observability, and cost controls.
- Reviewed Prisma migrations and a production secret store.
- Raw CV retention, deletion, and upload isolation policy.
- Payments, chat, bidding, notifications, ratings, crawling, and vector search.
