# Directives

This file is the actionable handoff for the next work session. Keep only
current or pending work here; move completed work to `AI_SESSION.md`.

## Current Priority

- No work remains in the current request. The loading/animation,
  performance, external account sheet, Git safety, and production deployment
  checks are complete.
- Source/performance commit `e3109d3f08a4b09e3f95dfa478a573f72b23bbdf` is
  published on `main`; this final handoff update follows it as a docs-only
  commit.
- The current runtime includes route-level skeleton loading, native
  pending-submit spinners, reduced-motion support, request-scoped session
  memoization, and explicit Prisma read projections.
- `prisma/seed.ts` reads synthetic account sections from the external
  `C:\Users\ADMIN\Desktop\cv\GFT\Account.txt` file, or from the
  `FITLANCE_ACCOUNT_FILE` override. Account values are never rendered by the
  web UI and the file remains outside Git.
- The connected PostgreSQL schema is synchronized and the synthetic IT seed is
  present. The user-authorized database command was
  `npx prisma db push --schema .\\prisma\\schema.prisma`.
- Vercel project `fitlance` still exists, but its GitHub integration was
  disconnected on 2026-08-14 with
  `npx --yes vercel git disconnect --scope le-trungs-projects-df4775cd --yes`.
  Automatic GitHub deployments are disabled.
- The deployment serving `https://fitlance-sigma.vercel.app`,
  `dpl_9MqkVoHU2d5kxMN7xjMqvWjUt6iU`, was removed on 2026-08-14. The URL now
  returns HTTP 404. Older generated deployment URLs remain outside this
  targeted shutdown and must stay synthetic-only until credentials rotate.
- The test window ends at `2026-08-15T23:59:00+07:00`.

## Verified MVP Scope

1. A customer can submit a job description and receive validated Job JSON.
2. A freelancer can upload a PDF or paste profile text and receive validated
   Freelancer JSON.
3. The code-based matcher calculates score, matched skills, missing skills,
   breakdown, and reasons.
4. Gemini can generate structured extraction and roadmaps when configured;
   the default `gemini-flash-latest` model was verified with the configured key;
   the deterministic fallback keeps local tests usable without a key.
5. A roadmap can be generated from a persisted match and saved in Prisma.
6. Login/logout and role guards cover customer, freelancer, and admin flows.

## Acceptance Criteria

- A seeded job and synthetic profile complete the end-to-end flow locally.
- Invalid provider output fails Zod validation and produces a visible error.
- Scores and matching explanations are derived by the deterministic engine.
- No credential value is newly committed, logged, or placed in client-side
  code; the external account sheet, `.env`, and `info.txt` are ignored.
- README, run guide, architecture, design notes, and this handoff describe the
  same current implementation.
- Live smoke checks cover login/logout, ownership, role denial, job/profile
  normalization, persisted matches, and roadmap generation.

## Known Risks and Pending Work

- Credentials originating in `info.txt` remain exposed. They are configured in
  the current Vercel demo, so the deployment must remain synthetic-only until
  the database and Gemini credentials are rotated.
- Raw CV retention/deletion is not implemented.
- Auth/API rate limiting, CSRF review, registration, and password reset are
  not implemented.
- Gemini retry/backoff and provider observability are minimal.
- Gemini can transiently return HTTP 503 under provider load; the current
  implementation surfaces this error and the smoke audit used one bounded
  retry.
- Prisma `db push` is not a substitute for reviewed production migrations.
- Seed demo passwords are synthetic, stored outside the repository, and must
  be replaced or disabled for any deployed environment.
- Earlier published history may contain the old synthetic demo values from
  before this secret-safe patch. Do not rewrite history without explicit user
  approval; rotate any exposed credentials before real use.

## Next-Session Handoff

1. Do not reconnect GitHub, delete the Vercel project, or remove the remaining
   generated deployments unless the user explicitly requests that scope.
2. Rotate database and Gemini credentials, then replace the values in Vercel
   Production and the local ignored `.env` without recording them in the
   repository.
3. Add raw CV retention/deletion, request rate limiting, CSRF protections, and
   a reviewed production migration workflow.
4. Add registration/password reset only after the core authorization tests are
   extended.
5. Improve Gemini error/retry handling and add integration coverage around the
   provider boundary.
