# Architecture

This file describes the current architecture and explicitly proposed changes.
Current and proposed components must not be presented as the same thing.

## Current Architecture

Status: Verified

FitLance is a Next.js/TypeScript App Router application backed by Prisma and
PostgreSQL. It contains a server-side AI provider boundary, PDF text
extraction, deterministic matching, persisted roadmaps, session authentication,
and role-based access control. Synthetic IT fixtures are used for repeatable
local demonstrations.

The repository also contains the seven-document agent memory protocol. The
protocol is separate from the application runtime and remains the source of
session workflow rules.

```text
AGENTS.md
    |
    +-- docs/ai/                 seven durable agent documents
    |
    +-- src/app/                 pages, forms, and API routes
    +-- src/components/          shared visual components
    +-- src/features/            domain contracts/types
    +-- src/lib/auth/            scrypt passwords, sessions, RBAC
    +-- src/lib/ai/              Gemini, fallback, and Zod contracts
    +-- src/lib/documents/       PDF validation and text extraction
    +-- src/lib/matching/        deterministic score engine
    +-- src/lib/mvp/             service orchestration and server actions
    +-- prisma/                  schema, generated client boundary, seed
    +-- data/seed/               synthetic IT jobs and profiles
```

## Runtime flow

```text
Job form -> provider extraction -> Zod Job JSON -> Prisma Job
CV PDF/text -> PDF extraction -> provider extraction -> Zod Freelancer JSON
Job + profiles -> deterministic matcher -> Prisma Match
Match gaps -> provider roadmap -> Zod Roadmap JSON -> Prisma Roadmap
```

The provider uses Gemini only when `GEMINI_API_KEY` is configured, with
`gemini-flash-latest` as the default model and `GEMINI_MODEL` as an override.
Otherwise it uses the deterministic fallback provider. The language model never
owns the numeric score, matched skills, missing skills, or score explanation.

The current UI performance boundary uses `src/app/loading.tsx` for App Router
transitions and `src/components/pending-submit-button.tsx` for server-action
submission feedback. It uses CSS animations only, honors reduced-motion
preferences, memoizes the current-user lookup per render, and projects only
the fields needed by list/detail/API consumers. `rawText` remains persisted for
the MVP but is not selected in common profile or match responses.

## Current boundaries

- `src/app` owns route composition, forms, redirects, loading states, and
  visible errors.
- `src/lib/auth` owns password hashing, session cookies, user lookup, and
  permission guards.
- `src/lib/ai` owns provider selection, prompts, JSON parsing, and Zod
  validation.
- `src/lib/documents` owns PDF type/size checks and text extraction.
- `src/lib/matching` owns aliases, weights, evidence, score breakdown, and
  explanations.
- `src/lib/mvp` owns use-case orchestration, persistence, and ownership checks.
- `prisma/schema.prisma` owns users, sessions, skills, jobs, profiles, matches,
  and roadmaps.
- `prisma/seed.ts` owns synthetic fixture synchronization and reads seed account
  values from an external ignored account sheet; it never defines credentials
  inline in the repository.

## Current API surface

| Route | Current responsibility |
| --- | --- |
| `GET /api/health` | Report `FitLance`, `ok`, and `mvp-runtime`. |
| `POST /api/auth/login` | Verify credentials and create a session. |
| `POST /api/auth/logout` | Destroy the current session. |
| `GET /api/auth/me` | Return the current authenticated user. |
| `GET/POST /api/jobs` | List visible jobs or create/match a job. |
| `GET/POST /api/freelancers` | List profiles or parse/upsert a profile. |
| `GET/POST /api/jobs/:jobId/matches` | Read or recalculate authorized matches. |
| `POST /api/matches/:matchId/roadmap` | Generate and persist an authorized roadmap. |
| Server actions | Provide the same protected job, profile, matching, and roadmap flow to the UI. |

## Current authorization model

`ADMIN` can access all MVP workspaces. `CUSTOMER` can create jobs, browse
profiles, run matching for owned jobs, and view those matches. `FREELANCER` can
create/update the linked profile, browse active jobs, and view match details
linked to that profile. Ownership checks are enforced in the service layer in
addition to page/API guards.

## Current deployment

Status: Verified

The application remains configured as a Vercel Next.js project named `fitlance`
in the `le-trungs-projects-df4775cd` scope. The GitHub integration for
`https://github.com/ltrungg/GFT-TEST.git` was disconnected on 2026-08-14, so
pushes to `main` no longer trigger automatic deployments. The deployment that
served the stable URL `https://fitlance-sigma.vercel.app` was removed on the
same date; the URL now returns HTTP 404. The project and older generated
deployments remain available for authorized manual operations.

Vercel Production has server-side values for `DATABASE_URL`, `DIRECT_URL`, and
`GEMINI_API_KEY`, plus `GEMINI_MODEL` and `NEXT_PUBLIC_APP_NAME`. Their values
are intentionally excluded from repository documentation. The deployment does
not run schema changes or seed commands during the build; the PostgreSQL schema
and synthetic records were prepared separately before the deployment check.
The public deployment remains a synthetic GFT demo until the exposed database
and Gemini credentials are rotated.

## Architectural decisions

### ADR-001: Use Seven Separate Memory Documents

Status: Accepted

Separate concerns prevent temporary tasks from becoming permanent rules and
prevent historical notes from being mistaken for current truth.

### ADR-002: Keep the Protocol Separate from the Runtime

Status: Accepted

Plain Markdown keeps the agent protocol portable and reviewable while the
FitLance runtime evolves independently in `src/` and `prisma/`.

### ADR-003: Keep Matching Deterministic

Status: Accepted

The model may normalize text and draft a roadmap, but code owns score weights,
skill aliases, matched skills, missing skills, and explanations.

### ADR-004: Use an Optional Provider With a Deterministic Fallback

Status: Accepted

The fallback makes the local demo and tests reproducible without requiring a
live API key. A configured Gemini failure remains visible so production callers
do not mistake a provider outage for a successful AI result.

## Proposed Work

Status: Proposed; not implemented in the current workspace.

- Replace development `db push` usage with reviewed Prisma migrations for
  production.
- Add raw CV retention/deletion and upload isolation policies.
- Add registration, password reset, rate limiting, and a full CSRF review.
- Add provider retry/backoff, telemetry, and cost controls.
- Add browser-level visual regression and API integration coverage.
- Add marketplace capabilities such as messaging, payments, bidding, and
  portfolio integrations only after the Track A flow is stable.
