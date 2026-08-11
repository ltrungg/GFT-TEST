# Directives

This file is the actionable handoff for the next work session. Keep only
current or pending work here; move completed work to `AI_SESSION.md`.

## Current Priority

- Complete a focused FitLance Track A MVP for the GFT smart freelance-job
  matching test.
- The initial application scaffold is now present: Next.js/TypeScript web
  shell, eight route samples, domain contracts, matcher boundary, Prisma
  schema, fixtures, and documentation.
- Git is initialized on branch `main`; initial release commit `94ac70c` is
  published and `main` tracks `origin/main`.
- The ignored `.env` is populated locally. The Prisma schema has been pushed to
  the connected database and synthetic job/freelancer data has been seeded.
- Remote `origin` is configured as `https://github.com/ltrungg/GFT-TEST.git`;
  `origin/main` now contains the initial FitLance release.
- The test window ends at `2026-08-15T23:59:00+07:00`; keep the scope small
  enough to demonstrate one complete, reliable path.

## Required MVP Scope

1. Accept a customer job description and normalize it into validated Job JSON.
2. Accept a freelancer PDF, extract text, and normalize it into validated
   Freelancer JSON.
3. Calculate a deterministic match score, matched skills, skill gaps, and
   human-readable reasons.
4. Generate a roadmap from the identified skill gaps.
5. Provide a minimal UI, sample data, error states, and a reproducible run
   command.

Full authentication, messaging, payments, portfolio crawling, and vector
search are out of scope unless the core path is already stable.

## Acceptance Criteria

- A seeded job and sample CV can complete the end-to-end flow locally.
- Invalid AI output is rejected or repaired through schema validation; provider
  failure produces a visible, actionable error.
- Matching reasons are derived from the deterministic engine rather than
  invented by the language model.
- No credential value is committed, logged, or placed in client-side code.
- The handoff includes architecture, setup, tools/models/references, sample
  data, and a video/demo checklist.

## Known Blockers and Risks

- `info.txt` contains database and Gemini credential material. Treat it as
  exposed: rotate/revoke the values before use, then move configuration to an
  ignored environment file or secret store.
- Credentials from `info.txt` are still not rotated and must not be treated as
  production-safe.
- The AI adapter, PDF extraction, application HTTP operations, and
  provider-backed flow are still incomplete; current create pages use mock
  analysis states. The Prisma schema sync and synthetic seed are complete.
- Local HTTP smoke testing was skipped because the current PowerShell policy
  rejected temporary background-process commands before they ran.

## Next-Session Handoff

1. Rotate the credentials and verify the existing `.gitignore` plus redacted
   `.env.example`; do not copy secret values into project documentation.
2. Implement server-side Job/CV AI adapters with Zod validation and a safe PDF
   extraction boundary.
3. Add the matching, roadmap, and persistence API operations, then connect the
   existing web shell to the seeded demo flow.
4. Repeat the validation suite and perform a local HTTP smoke test when a
   permitted process runner is available.
