# Directives

This file is the actionable handoff for the next work session. Keep only
current or pending work here; move completed work to `AI_SESSION.md`.

## Current Priority

- Keep the focused FitLance Track A MVP reliable through the GFT test window;
  the core implementation and live smoke audit are complete.
- The current working tree contains the implementation for the complete demo
  path: authenticated job input, validated normalization, PDF/text profile
  parsing, deterministic matching, skill gaps, and roadmap persistence.
- The connected PostgreSQL schema is synchronized and the synthetic IT seed is
  present. The user-authorized database command was
  `npx prisma db push --schema .\\prisma\\schema.prisma`.
- Git is on branch `main` with remote
  `https://github.com/ltrungg/GFT-TEST.git`. The implementation and final
  handoff updates are published to `origin/main`; verify the current tip with
  `git ls-remote origin refs/heads/main` at the start of a later session.
- Vercel project `fitlance` is linked to the GitHub repository and deploys the
  `main` branch. The verified production demo is
  `https://fitlance-sigma.vercel.app`.
- The Vercel deployment is a synthetic GFT demo only until the database and
  Gemini credentials are rotated; do not add real CVs or user data.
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
- No credential value is committed, logged, or placed in client-side code.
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
- Seed demo passwords are synthetic and must be replaced or disabled for any
  deployed environment.

## Next-Session Handoff

1. Verify the published `main` tip, clean worktree, and live Vercel health
   endpoint before new feature work.
2. Rotate database and Gemini credentials, then replace the values in Vercel
   Production without recording them in the repository.
3. Add raw CV retention/deletion, request rate limiting, CSRF protections, and
   production migration workflow.
4. Add registration/password reset only after the core authorization tests are
   extended.
5. Improve Gemini error/retry handling and add integration coverage around the
   provider boundary.
