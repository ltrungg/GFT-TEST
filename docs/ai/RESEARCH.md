# Research

Store durable, evidence-backed technical findings here. Do not use this file as
a raw activity log or a place for unsupported guesses.

## Verified Findings

### Finding: FitLance UI Loading and Query Optimization Patch Is Validated

Status: Verified

Date: 2026-08-12

Scope: Next.js UI responsiveness, session lookup, Prisma projections, and API
response boundaries

Finding:

The working tree adds route-level skeleton loading, native pending-submit
feedback with accessible busy state, page-enter/loading-step animations, and
`prefers-reduced-motion` support without adding an animation dependency. The
session lookup is request-memoized with React `cache()`. High-volume list,
match, and mutation paths use explicit Prisma `select` projections, and
`rawText` is excluded from list/detail/API response data.

Evidence:

- `src/app/loading.tsx` and `src/components/pending-submit-button.tsx` contain
  the loading UI primitives.
- `src/app/globals.css` contains the page-enter, spinner, shimmer, staggered
  loading-step, responsive, and reduced-motion rules.
- `src/lib/auth/session.ts` exports a cached `getCurrentUser()`.
- `src/lib/mvp/service.ts` and the affected API routes use explicit projections;
  `rawText` is not selected for public profile/match data.
- `npm run typecheck`, `npm run test -- --run`, and `npm run build` passed on
  2026-08-12. The build reported approximately 103 kB shared First Load JS.

Implications:

The demo gives immediate visual feedback during server actions and avoids
shipping a client animation library or unnecessary CV text in common reads.

Open questions:

- Browser-level performance and visual regression budgets remain Unknown.

### Finding: Seed Accounts Are External and Secret-Safe for Git

Status: Verified

Date: 2026-08-12

Scope: `prisma/seed.ts`, local account file, and Git ignore boundary

Finding:

Synthetic seed accounts are read from the external file
`C:\Users\ADMIN\Desktop\cv\GFT\Account.txt` by default. A relative or
absolute `FITLANCE_ACCOUNT_FILE` override is supported. The application does
not render the account values, and the account file is ignored by Git.

Evidence:

- `prisma/seed.ts` parses INI-style sections and hashes the password values
  before persistence; it does not contain literal account credentials.
- `src/app/login/page.tsx` and `src/app/login/login-form.tsx` contain generic
  login copy and no demo credential panel.
- `README.md` and `HUONGDAN.md` refer to the external account sheet without
  copying its values.
- `git ls-files .env info.txt Account.txt .vercel/project.json` returned no
  tracked paths, and `git check-ignore` confirmed each repository-local secret
  path is ignored.
- `npm run db:seed` passed and reported 4 users, 40 skills, 10 jobs, and 12
  profiles on the synthetic database.

Implications:

Future commits can include the seed loader and documentation without adding
the local account sheet or environment values to the repository. Older
published history may still contain synthetic values and must not be treated
as clean credential history; rotate exposed credentials before real use.

Open questions:

- Credential rotation and removal of old values from Git history require an
  explicit operational decision and are not performed by this patch.

### Finding: Stable Vercel Production Deployment Was Removed

Status: Verified

Date: 2026-08-14

Scope: Vercel production deployment and public URL lifecycle

Finding:

The deployment serving `https://fitlance-sigma.vercel.app` was removed without
deleting the Vercel project, database, or environment configuration. The
production URL is now offline, while older generated deployment records remain
outside this targeted shutdown.

Evidence:

- `npx --yes vercel inspect fitlance-sigma.vercel.app --scope
  le-trungs-projects-df4775cd` resolved the target to deployment
  `dpl_9MqkVoHU2d5kxMN7xjMqvWjUt6iU` and listed the stable alias.
- `npx --yes vercel remove dpl_9MqkVoHU2d5kxMN7xjMqvWjUt6iU --scope
  le-trungs-projects-df4775cd --yes` returned `Success! Removed 1 deployment`.
- `GET https://fitlance-sigma.vercel.app/api/health` returned HTTP 404 after
  removal.
- `npx --yes vercel project inspect fitlance --scope
  le-trungs-projects-df4775cd` still found project ID
  `prj_GwIIv6FQZXCbdxBceUJOEz3Md65O`.

Implications:

The named production URL no longer serves the FitLance runtime. Deleting the
project or removing older generated deployments are separate operations.

Open questions:

- Whether the user also wants the remaining generated deployment URLs removed
  is Unknown; they were not included in this targeted action.

### Finding: GitHub-Triggered Vercel Deployments Are Disabled

Status: Verified

Date: 2026-08-14

Scope: Vercel project integration and production deployment lifecycle

Finding:

The `fitlance` Vercel project remains available, but its GitHub integration is
disconnected. New pushes to `main` therefore do not trigger automatic Vercel
deployments. The deployment serving the stable production URL was subsequently
removed in the finding above.

Evidence:

- `npx --yes vercel git disconnect --scope le-trungs-projects-df4775cd --yes`
  returned `Disconnected ltrungg/GFT-TEST.`
- `npx --yes vercel project inspect fitlance --scope
  le-trungs-projects-df4775cd` still found project ID
  `prj_GwIIv6FQZXCbdxBceUJOEz3Md65O`.
- Before the targeted shutdown, `npx --yes vercel ls fitlance --scope
  le-trungs-projects-df4775cd` listed the stable deployment and four other
  Production records.
- Before removal, `GET https://fitlance-sigma.vercel.app/api/health` returned
  HTTP 200 with `FitLance`, `ok`, and `mvp-runtime` after the disconnect.

Implications:

The GitHub-to-Vercel automatic deployment trigger is off, and the stable URL is
offline. Reconnecting GitHub, deleting remaining deployments, or deleting the
project are separate operations and require explicit scope.

Open questions:

- Whether the user also wants the remaining generated deployment URLs removed
  is Unknown; they were not included in this finding.

### Finding: FitLance Was Linked to Vercel and Deployed to Production

Status: Verified historical state

Date: 2026-08-12

Scope: Vercel project configuration and production runtime

Finding:

At the time of this finding, the `fitlance` Vercel project was connected to the
GitHub repository `https://github.com/ltrungg/GFT-TEST.git` and deployed the
`main` branch with the Next.js framework preset. The production deployment was
live at `https://fitlance-sigma.vercel.app`. The GitHub integration was later
disconnected on 2026-08-14; this entry preserves the earlier evidence.

Evidence:

- `npx vercel git connect https://github.com/ltrungg/GFT-TEST.git` returned
  `Connected` for project `fitlance`.
- The production deployment ID was
  `dpl_5e4LMTWE18pguwfxFRo58TDAPoVS` and Vercel reported `READY`.
- The Vercel build completed `npm run build`, generated the App Router and API
  routes, and promoted the deployment to the stable alias above.
- HTTP checks returned status 200 for `/`, `/login`, and `/api/health`.
  The health response reported `FitLance`, `ok`, and `mvp-runtime`.
- A production customer login returned HTTP 200; `/api/auth/me` returned role
  `CUSTOMER`; `/api/jobs` returned 10 seeded jobs.

Implications:

The historical deployment used the existing Prisma database and server-side
Gemini configuration. Current integration status is recorded in the finding
above.

Open questions:

- Credential rotation and production hardening remain required before real user
  data or non-synthetic CVs are allowed.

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
`prisma/schema.prisma`. The seed acceptance counts are 4 users, 40 catalog
skills, 10 jobs, 12 freelancer profiles, 120 matches, and 120 roadmaps. Session
rows are runtime state created by login smoke tests and are intentionally not
part of the seed acceptance count. The records are synthetic seed data and no
real CV was inserted by the implementation.

Evidence:

- `npx prisma db push --schema .\\prisma\\schema.prisma` reported that the
  database was already in sync and regenerated Prisma Client 6.19.3.
- `npx prisma validate --schema .\\prisma\\schema.prisma` passed.
- A Prisma count query against the configured database returned the seed
  acceptance counts above after the smoke records were removed and the seed
  was rerun.
- `prisma/seed.ts`, `data/seed/it-jobs.json`, and
  `data/seed/it-freelancers.json` define the reproducible synthetic dataset.

Implications:

The persistence baseline is ready for the MVP demo. Repeated `db push` remains
appropriate only for this development setup; production needs reviewed
migrations.

Open questions:

- Whether existing session rows should be expired or retained is Unknown; no
  cleanup was performed because user state is protected.

### Finding: Runtime Smoke Tests Cover the Authenticated MVP Flow

Status: Verified

Date: 2026-08-11

Scope: local production server on temporary port `3137`

Finding:

The live server returned a healthy `mvp-runtime` response. A customer session
could list 10 seeded jobs, read 12 persisted matches, render match detail,
recalculate matches, list 12 profiles without leaking `rawText`, and become
unauthenticated after logout. A freelancer session could read exactly one
linked profile and received HTTP 403 when posting a job. An admin session
rendered the protected admin page.

The live mutation paths also worked: `POST /api/jobs` returned a normalized job
from Gemini, `POST /api/freelancers` returned a normalized profile after one
transient provider retry, and `POST /api/matches/:matchId/roadmap` returned a
four-item roadmap. Temporary job/profile/roadmap changes were restored by
rerunning the idempotent seed; the temporary job was verified absent.

Evidence:

- `npm run start -- --port 3137` served the smoke requests without touching the
  existing server on port 3000.
- The customer smoke result was: 10 jobs, 12 matches, match detail HTTP 200,
  recalculation `ok=true`, 12 profiles, `rawTextLeaked=false`, logout followed
  by `/api/auth/me` returning no user.
- The freelancer/admin result was: one profile, job POST HTTP 403, and admin
  page HTTP 200.
- Live Gemini job creation returned a profile with six detected skills.
- Live profile creation returned HTTP 201 with five skills after the first
  provider attempt returned HTTP 503 `UNAVAILABLE`; the bounded retry passed.
- Live roadmap generation returned HTTP 200 with four items.
- `npm run db:seed` restored 10 jobs, 12 profiles, 120 matches, and 120
  roadmaps after the mutation checks.

Implications:

The six requested areas have direct runtime evidence in addition to unit,
Prisma, and build checks. Live Gemini remains an external dependency and can
temporarily return 503; the API exposes that failure rather than corrupting
the database.

Open questions:

- Whether provider retry/backoff should be implemented in the application
  rather than handled manually by an operator remains Proposed.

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

The default Gemini model is `gemini-flash-latest`. The previous default,
`gemini-2.5-flash`, returned HTTP 404 for the configured key with a message that
the model was no longer available to new users.

Evidence:

- `src/lib/ai/provider.ts` selects the provider from the server-side environment
  variable.
- `src/lib/ai/gemini-provider.ts` performs JSON generation and Zod validation.
- `src/lib/ai/fallback-provider.ts` contains the synthetic IT skill catalog and
  deterministic extraction/roadmap behavior.
- `src/lib/ai/contracts.ts` defines the validation schemas used by the service.
- `src/lib/ai/fallback-provider.test.ts` verifies fallback extraction and
  roadmap shape.
- A direct Gemini `generateContent` probe using the local key returned HTTP 200
  for `gemini-flash-latest`; the key value and response text were not printed.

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
