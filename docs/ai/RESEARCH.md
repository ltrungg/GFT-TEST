# Research

Store durable, evidence-backed technical findings here. Do not use this file as
a raw activity log or a place for unsupported guesses.

## Verified Findings

### Finding: FitLance MVP Runtime Is Implemented

Status: Verified

Date: 2026-08-11

Scope: Next.js application, server actions, API routes, and Prisma services

Finding:

The working tree contains the complete focused demo path: authenticated job
creation, validated job normalization, PDF/text freelancer parsing,
deterministic matching, persisted match results, and persisted roadmap
generation. The UI reads from Prisma-backed services instead of the original
static demo arrays for the main jobs, profiles, matches, and match-detail
screens.

Evidence:

- `src/lib/mvp/service.ts` implements job/profile creation, matching, listing,
  ownership checks, match lookup, and roadmap persistence.
- `src/lib/mvp/actions.ts` connects the create and roadmap forms to those
  services.
- `src/app/api/jobs/route.ts`, `src/app/api/freelancers/route.ts`,
  `src/app/api/jobs/[jobId]/matches/route.ts`, and
  `src/app/api/matches/[matchId]/roadmap/route.ts` expose the HTTP operations.
- `src/app/jobs/page.tsx`, `src/app/freelancers/page.tsx`,
  `src/app/jobs/[jobId]/matches/page.tsx`, and `src/app/matches/[matchId]/page.tsx`
  query the persisted runtime state.

Implications:

The original scaffold-only documentation was stale and needed to be replaced
with an MVP handoff. The core GFT demonstration can be tested without adding a
new application layer.

Open questions:

- Raw CV retention and deletion policy remains Unknown for production.

### Finding: Prisma Schema and Synthetic IT Data Are Current

Status: Verified

Date: 2026-08-11

Scope: Connected PostgreSQL database

Finding:

The connected PostgreSQL database is synchronized with
`prisma/schema.prisma`. The current count query returned 4 users, 2 sessions,
40 catalog skills, 10 jobs, 12 freelancer profiles, 120 matches, and 120
roadmaps. The records are synthetic seed data and no real CV was inserted by
the implementation.

Evidence:

- `npx prisma db push --schema .\\prisma\\schema.prisma` reported that the
  database was already in sync and regenerated Prisma Client 6.19.3.
- `npx prisma validate --schema .\\prisma\\schema.prisma` passed.
- A Prisma count query against the configured database returned
  `{"users":4,"sessions":2,"skills":40,"jobs":10,"freelancers":12,"matches":120,"roadmaps":120}`.
- `prisma/seed.ts`, `data/seed/it-jobs.json`, and
  `data/seed/it-freelancers.json` define the reproducible synthetic dataset.

Implications:

The persistence baseline is ready for the MVP demo. Repeated `db push` remains
appropriate only for this development setup; production needs reviewed
migrations.

Open questions:

- Whether existing session rows should be expired or retained is Unknown; no
  cleanup was performed because user state is protected.

### Finding: AI Output Is Kept Behind a Validated Provider Boundary

Status: Verified

Date: 2026-08-11

Scope: `src/lib/ai/`

Finding:

`getAiProvider()` selects Gemini when `GEMINI_API_KEY` is present and selects a
deterministic fallback when it is absent. Gemini JSON is parsed and validated
against the job, freelancer, and roadmap Zod contracts. A configured provider
failure is surfaced to the caller; an invalid response is not accepted as a
valid domain object.

Evidence:

- `src/lib/ai/provider.ts` selects the provider from the server-side environment
  variable.
- `src/lib/ai/gemini-provider.ts` performs JSON generation and Zod validation.
- `src/lib/ai/fallback-provider.ts` contains the synthetic IT skill catalog and
  deterministic extraction/roadmap behavior.
- `src/lib/ai/contracts.ts` defines the validation schemas used by the service.
- `src/lib/ai/fallback-provider.test.ts` verifies fallback extraction and
  roadmap shape.

Implications:

The demo is runnable without exposing or requiring a Gemini key. The numeric
match score and matching explanations remain owned by the code-based engine.

Open questions:

- Gemini retry, timeout, rate-limit handling, and observability need stronger
  production behavior.

### Finding: Authentication and Role Guards Are Implemented

Status: Verified

Date: 2026-08-11

Scope: `src/lib/auth/` and protected App Router pages

Finding:

Login creates a seven-day database-backed session with an HttpOnly cookie.
Logout removes the current session. Page guards and service ownership checks
distinguish `ADMIN`, `CUSTOMER`, and `FREELANCER` capabilities.

Evidence:

- `src/lib/auth/password.ts` uses scrypt and constant-time hash comparison.
- `src/lib/auth/session.ts` hashes random session tokens before storing them.
- `src/lib/auth/authorization.ts` defines permissions and redirect guards.
- `src/app/login/`, `src/app/dashboard/`, and `src/app/admin/` provide the
  authenticated UI entry points.
- `src/lib/auth/authorization.test.ts` covers role capability separation.

Implications:

The UI and API share a server-side authorization boundary. Registration,
password reset, rate limiting, and a complete CSRF review remain deferred.

Open questions:

- The production session revocation and account recovery policy is Unknown.

### Finding: UI Implements the Design Specification With Small Auth Extensions

Status: Verified

Date: 2026-08-11

Scope: Next.js App Router UI

Finding:

The five primary design routes plus matching/detail routes are implemented with
the visual language recorded in `design.md`: light HR-tech workspace, blue
actions, green match states, amber missing-information states, reusable cards,
score rings, progress bars, loading states, and responsive layouts. Login,
dashboard, and admin routes are additional MVP access-control screens.

Evidence:

- `docs/DESIGN.txt` is the canonical product/UI brief.
- `design.md` records the route map and implementation boundary.
- `src/app/globals.css` contains the shared visual tokens and responsive rules.
- The supplied read-only preview was used as visual reference for the route
  structure and navigation.

Implications:

The visual demo can be reviewed independently of Gemini availability while
the persistence and auth flows remain testable with synthetic data.

Open questions:

- Browser-level visual regression coverage is not configured.

### Finding: The GFT Brief Requires a Deterministic Score Boundary

Status: Verified historical requirement

Date: 2026-08-11

Scope: `AI PIPELINE.txt`, repository test brief, and `docs/DESIGN.txt`

Finding:

The intended flow sends unstructured job and CV text through structured AI
extraction, then passes validated objects to a code-based matcher. The matcher
owns the numeric score, matched skills, and skill gaps; AI may draft a roadmap.

Evidence:

- `AI PIPELINE.txt` in the repository root.
- The Track A section of the repository test brief.
- The matching weights and explanation boundary in `src/lib/matching/`.

Implications:

Schema validation and deterministic matching are correctness boundaries, not
optional presentation details.

Open questions:

- Future score calibration should be evaluated against labeled examples before
  changing the current weights.

## Historical Baseline

At the initial inspection on 2026-08-11, the workspace had only the GFT brief,
the AI pipeline sketch, and the seven-document protocol. It had no application
source, package manifest, Git metadata, README, or license. That state is
historical and is superseded by the current FitLance runtime described above.

## Open Questions

- What CI check should enforce the seven-document protocol automatically?
- What retention period and deletion workflow should govern raw CV text?
- Which labeled examples should calibrate and regression-test the match score?

## Entry Format

```text
### Finding: <short title>
Status: Verified | Inferred | Proposed | Unknown
Date: <ISO 8601 timestamp>
Scope: <component, file, or subsystem>

Finding:
<what was learned>

Evidence:
<exact path, symbol, command, output, source, or reproduction steps>

Implications:
<why the finding matters>

Open questions:
<remaining uncertainty, or "None">
```
