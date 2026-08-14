# AI Session Log

This file records completed work and durable session context in reverse
chronological order. It is not a substitute for Git history; focus on intent,
decisions, verification, failures, and handoff value.

## 2026-08-14T21:18:14+07:00 - Remove the FitLance Production Deployment

### Goal

Take the old production deployment serving `https://fitlance-sigma.vercel.app`
offline while preserving the Vercel project and its unrelated resources.

### Work Completed

- Inspected the named URL and resolved it to deployment
  `dpl_9MqkVoHU2d5kxMN7xjMqvWjUt6iU`.
- Removed only that deployment with
  `npx --yes vercel remove dpl_9MqkVoHU2d5kxMN7xjMqvWjUt6iU --scope
  le-trungs-projects-df4775cd --yes`.
- Did not delete the Vercel project, database, environment variables, GitHub
  repository, or the other generated deployment records.
- Updated the README, run guide, and project-memory deployment records to
  distinguish the removed stable deployment from the remaining project.

### Verification

- Vercel reported `Success! Removed 1 deployment` for the exact target.
- `GET https://fitlance-sigma.vercel.app/api/health` returned HTTP 404 after
  removal.
- `vercel inspect fitlance-sigma.vercel.app` could no longer find the removed
  deployment.
- `vercel project inspect fitlance` still found project ID
  `prj_GwIIv6FQZXCbdxBceUJOEz3Md65O`.
- `vercel ls fitlance` showed four remaining historical Production records:
  three `Ready` and one prior `Error`.
- The local Git worktree was clean before these documentation-only edits; no
  source code, account file, or secret was changed.

### Risks and Remaining Work

- Other generated deployment URLs remain in Vercel because the user named only
  the stable production deployment; remove them only with explicit scope.
- The Vercel project still permits authorized manual deployments, although the
  GitHub integration is disconnected.

### Exact Next Action

Do not reconnect GitHub or remove the remaining deployments/project unless the
user explicitly requests that broader shutdown.

## 2026-08-14T21:07:28+07:00 - Disable Automatic Vercel Deployments

### Goal

Stop the FitLance project from deploying automatically when the GitHub
repository changes, while preserving the existing project and production
deployment unless the user explicitly requests deletion.

### Work Completed

- Disconnected the Vercel GitHub integration for project `fitlance` in scope
  `le-trungs-projects-df4775cd` with
  `npx --yes vercel git disconnect --scope le-trungs-projects-df4775cd --yes`.
- Did not delete the Vercel project, any deployment, the database, or secrets.
- Updated the README, run guide, and project-memory deployment records so they
  distinguish disabled automatic deploys from an offline or deleted website.

### Verification

- The disconnect command returned `Disconnected ltrungg/GFT-TEST.`
- `npx --yes vercel project inspect fitlance --scope
  le-trungs-projects-df4775cd` still found the Vercel project.
- `npx --yes vercel ls fitlance --scope le-trungs-projects-df4775cd` listed the
  existing deployments, including four `Ready` Production deployments and one
  prior `Error`; no deletion command was run.
- `GET https://fitlance-sigma.vercel.app/api/health` returned HTTP 200 with
  `FitLance`, `ok`, and `mvp-runtime` after the disconnect.
- `git status --short --branch` was clean before the documentation-only edits.
- The local server on port `3000` under PID `13872` remains protected and was
  not closed or modified.

### Risks and Remaining Work

- The production URL remains reachable; this action only disables the GitHub
  automatic deployment trigger.
- Manual Vercel deployment remains possible for an authorized operator.
- Taking the website fully offline or deleting the project/deployments requires
  a separate explicit user request.

### Exact Next Action

Do not reconnect GitHub or delete Vercel resources unless the user specifies
that stronger scope. If deployment should be taken fully offline, clarify
whether to delete the production deployment, remove its production alias, or
delete the entire Vercel project.

## 2026-08-12T17:15:00+07:00 - Complete FitLance UI Optimization Delivery

### Goal

Publish the loading/animation and response-optimization patch while ensuring
the external account sheet and all local secrets stay out of the repository.

### Work Completed

- Committed and pushed the source, documentation, and ignore changes as
  `e3109d3` (`perf: smooth FitLance UI and protect local accounts`).
- Confirmed source/performance commit
  `e3109d3f08a4b09e3f95dfa478a573f72b23bbdf` was pushed to `main`; this final
  handoff update is a follow-up docs-only commit.
- Confirmed the Vercel GitHub deployment
  `dpl_E1KfMeCe5yAKn4hzaDzQRR3ieHie` is `Ready`, target `production`, and
  aliased to `https://fitlance-sigma.vercel.app`.
- Verified production `GET /`, `GET /login`, and `GET /api/health` all return
  HTTP 200; health reports `status=ok` and `stage=mvp-runtime`.
- Verified production login markup contains generic credentials copy and does
  not contain the account/password values or the old `DEMO ACCOUNTS` panel.
- Inspected the production `/freelancers` tab directly: navigation rendered,
  12 synthetic profiles were visible, and no browser error was observed.
- Kept the existing local server on port `3000` running under PID `13872`.

### Verification

- `npm run typecheck`: passed.
- `npm run test -- --run`: passed, 4 files and 6 tests.
- `npx prisma validate --schema .\\prisma\\schema.prisma`: passed.
- `npm run build`: passed; shared First Load JS was approximately 103 kB.
- `npm run db:seed`: passed; 4 users, 40 skills, 10 jobs, and 12 profiles.
- `git diff --check` and `git diff --cached --check`: passed.
- Staged scope was exactly the intended 25 repository files.
- No `.env`, `info.txt`, `Account.txt`, or `.vercel/project.json` path is
  tracked or staged; account/password literal scan of the index returned no
  match; `.env.example` retained only placeholders.

### Risks and Remaining Work

- Previously published Git history may contain the old synthetic demo values.
  No history rewrite was authorized. Rotate the exposed database/Gemini
  credentials before real use.
- Raw CV retention/deletion, rate limiting, CSRF review, registration,
  password reset, provider retry/backoff, and reviewed production migrations
  remain outside this request.
- Browser-level performance and visual regression budgets remain Unknown.

### Exact Next Action

The current request is complete. A future session should begin with credential
rotation and production hardening if the user wants to move beyond the
synthetic MVP window.

## 2026-08-12T16:59:59+07:00 - Checkpoint: Optimize FitLance UI and Protect Seed Accounts

### Current Objective

Complete the requested FitLance loading/animation and performance improvements,
keep account credentials outside the website and Git, publish the safe source
changes, and verify the resulting Vercel deployment.

### Work Completed So Far

- Added `src/app/loading.tsx` with a route-level skeleton screen and
  `src/components/pending-submit-button.tsx` with native pending state,
  spinner, and `aria-busy` feedback.
- Added page-enter, shimmer, staggered loading-step, spinner, responsive, and
  `prefers-reduced-motion` CSS in `src/app/globals.css`.
- Memoized `getCurrentUser()` with React `cache()` and narrowed Prisma/API
  projections in the MVP services and routes; common profile and match reads no
  longer select `rawText`.
- Removed account/password hints from the login UI and dashboard. Added
  `.gitignore` rules for `Account.txt` and `**/Account.txt`.
- Created the external synthetic account sheet at
  `C:\Users\ADMIN\Desktop\cv\GFT\Account.txt`; its values were not printed.
- Changed `prisma/seed.ts` to parse that external sheet or a configured
  `FITLANCE_ACCOUNT_FILE` path and hash passwords before persistence.

### Files Left With Uncommitted Changes

`.gitignore`, `README.md`, `HUONGDAN.md`, `prisma/seed.ts`, the affected files
under `src/app/`, `src/components/pending-submit-button.tsx`,
`src/lib/auth/session.ts`, and `src/lib/mvp/service.ts`.

### Verification So Far

- `npm run typecheck`: passed.
- `npm run test -- --run`: passed, 4 test files and 6 tests.
- `npx prisma validate --schema .\\prisma\\schema.prisma`: passed.
- `npm run build`: passed; Next.js 15.5.23 reported approximately 103 kB
  shared First Load JS.
- `npm run db:seed`: passed; reported 4 users, 40 skills, 10 jobs, and 12
  profiles.
- `git diff --check`: passed.
- `git ls-files .env info.txt Account.txt .vercel/project.json`: returned no
  tracked secret paths. Repository-local secret paths are ignored.
- Port `3000` remains listening under PID `13872`; it was not closed or
  modified.

### Errors, Risks, and Unknowns

- An initial combined ignore check failed because Git rejects the external
  `..\\Account.txt` path as outside the repository; independent repository-local
  checks passed afterward.
- Older published Git history may contain the previous synthetic credential
  values. No history rewrite is authorized; rotate exposed database/Gemini
  credentials before real use.
- Browser-level performance and visual regression budgets remain Unknown.

### Exact Next Action

Re-read the updated handoff documents, stage only the intended repository files,
inspect the staged diff for secret values, commit and push `main`, then wait for
and verify the GitHub-triggered Vercel deployment and `/`, `/login`, and
`/api/health`.

`docs/ai/RULES.md` was reviewed and remains accurate; no content change was
needed.

## 2026-08-12T15:46:11+07:00 - Connect FitLance to Vercel and Deploy Production

### Goal

Connect the FitLance repository to the user-supplied GitHub remote through
Vercel, configure the required server-side Production environment variables,
deploy the Next.js MVP, and verify the live runtime.

### Work Completed

- Confirmed the repository is on `main`, initially clean at commit `4ea80e3`,
  with remote `https://github.com/ltrungg/GFT-TEST.git`.
- Used Vercel CLI 58.9.2 through `npx`; the authenticated account resolved to
  the `le-trungs-projects-df4775cd` scope.
- Created and linked Vercel project `fitlance`, producing the ignored local
  `.vercel/project.json` link metadata.
- Configured Production values for `DATABASE_URL`, `DIRECT_URL`,
  `GEMINI_API_KEY`, `GEMINI_MODEL`, and `NEXT_PUBLIC_APP_NAME` without printing
  any secret value. The database and Gemini values were stored as sensitive.
- Connected the Vercel project to
  `https://github.com/ltrungg/GFT-TEST.git` with `npx vercel git connect`.
- The first production deployment built successfully but failed afterward
  because the new project had the static-site `public` output directory. Set
  the project framework to Next.js and reset the output directory to the
  Next.js default, then redeployed successfully.
- Recorded the live deployment at `https://fitlance-sigma.vercel.app` and
  updated the product and seven-document handoff documentation.

### Verification

- Vercel deployment `dpl_5e4LMTWE18pguwfxFRo58TDAPoVS` reported `READY` and
  target `production`; the build generated the App Router pages and API
  serverless functions.
- `GET /` returned HTTP 200, `GET /login` returned HTTP 200, and
  `GET /api/health` returned HTTP 200 with `status=ok` and `stage=mvp-runtime`.
- Production customer login returned HTTP 200; `/api/auth/me` returned role
  `CUSTOMER`; `/api/jobs` returned 10 seeded jobs.
- `npm run typecheck` passed; `npm run test -- --run` passed with 4 files and 6
  tests; `git diff --check` passed; the documentation secret scan found no
  credential assignments or secret values.
- No process was closed. The existing port-3000 server remained listening; at
  the final check its owner was PID 13872. The earlier documented PID 10296
  was not present, so the reason for that process identity change is Unknown.

### Risks and Remaining Work

- The configured database and Gemini credentials originated from exposed local
  material and must be rotated before real users, real CVs, or production data
  are allowed. The deployed site is restricted to synthetic GFT testing.
- Raw CV retention/deletion, rate limiting, CSRF review, registration,
  password reset, provider retry/backoff, and reviewed production migrations
  remain pending.

### Exact Next Action

Rotate the database and Gemini credentials, update the Vercel Production
variables and local ignored `.env`, then rerun the live health, login, and
database smoke checks before allowing non-synthetic use.

## 2026-08-11T23:01:35+07:00 - Close the Six-Part MVP Goal

### Goal

Finish the requirement-by-requirement audit and publish the Gemini model repair
with evidence that database design, authentication, authorization, MVP
features, synthetic IT data, and testing are all complete for the current MVP
scope.

### Work Completed

- Published the Gemini model repair in commit `3cdb02224b61bde0e8e6dc9f290163edf5c0e7c6`.
- Verified the exact GitHub remote remains
  `https://github.com/ltrungg/GFT-TEST.git` and `main` tracks `origin/main`.
- Verified the database schema, seeded IT taxonomy/data, login/logout, RBAC,
  job/profile normalization, deterministic matching, and roadmap generation
  against the live runtime.
- Left the existing user server on port 3000 untouched and closed only the
  temporary smoke server on port 3137 created by this audit.

### Verification

- `npx prisma db push --schema .\\prisma\\schema.prisma`: database already in
  sync.
- `npx prisma validate --schema .\\prisma\\schema.prisma`: passed.
- Seed acceptance counts: 4 users, 40 skills, 10 jobs, 12 profiles, 120
  matches, and 120 roadmaps; no temporary smoke job remains.
- `npm run typecheck`: passed.
- `npm run test`: passed; 4 test files and 6 tests.
- `npm run build`: passed; all UI/API routes generated.
- Live Gemini model probe: `gemini-flash-latest` HTTP 200.
- Live API smoke: customer login/logout and data access passed; freelancer job
  mutation denied with HTTP 403; admin page returned HTTP 200; live job,
  profile, and roadmap mutations succeeded, with one bounded profile retry
  after a provider HTTP 503.
- `git diff --check`: passed; `.env` and `info.txt` remain ignored and
  untracked; remote tip matched local HEAD before this documentation update.

### Remaining Risks

- Credential material from `info.txt` remains exposed and must be rotated before
  production use.
- Raw CV retention/deletion, rate limiting, CSRF review, registration,
  password reset, provider retry/backoff, and reviewed production migrations
  remain production hardening, not MVP gaps.

### Exact Next Action

The six-part MVP goal is complete. The next session should verify the clean
published tip, then work only on credential rotation and production hardening
unless the user expands the product scope.

## 2026-08-11T22:57:16+07:00 - Audit and Repair the Full MVP Goal

### Goal

Audit the six original requirements against the actual runtime, find any gap
that previous completion claims did not prove, repair it, and revalidate the
database, auth/RBAC, AI, MVP mutation paths, synthetic IT data, and tests.

### Work Completed

- Read the repository protocol and all seven memory documents before the audit.
- Found that the configured Gemini key made job creation fail because the
  default `gemini-2.5-flash` model returned HTTP 404 for new users.
- Changed `src/lib/ai/gemini-provider.ts` to default to
  `gemini-flash-latest`, while retaining the `GEMINI_MODEL` override.
- Added `GEMINI_MODEL` to `.env.example` and documented the current model in
  the README, run guide, architecture, and research handoff.
- Ran direct model discovery without printing the API key; a minimal
  `gemini-flash-latest` generation probe returned HTTP 200.
- Ran a local production-server smoke audit on temporary port `3137` without
  closing or changing the existing server on port `3000`.
- Verified customer login/logout, customer data visibility, match detail,
  match recalculation, freelancer profile scoping, freelancer job denial, and
  admin access.
- Verified live `POST /api/jobs` (normalized job), `POST /api/freelancers`
  (normalized profile after one transient 503 retry), and
  `POST /api/matches/:matchId/roadmap` (four roadmap items).
- Removed the exact temporary job after verifying its id/title, and reran the
  idempotent seed to restore the synthetic profile and roadmap records.

### Verification

- `npm run typecheck`: passed.
- `npm run test`: passed; 4 test files and 6 tests.
- `npm run build`: passed; all UI/API routes generated.
- `npx prisma db push --schema .\\prisma\\schema.prisma`: previously passed;
  current seed and count verification remained in sync.
- Live API smoke: health `mvp-runtime`, customer jobs `10`, matches `12`,
  match detail HTTP 200, recalculate `ok=true`, customer profiles `12` with
  no raw CV leak, logout invalidated the session, freelancer job POST HTTP
  403, freelancer profiles `1`, admin page HTTP 200.
- Live Gemini probe and successful mutation outputs were checked without
  printing the key or response secrets.
- `npm run db:seed`: passed after smoke cleanup; restored 10 jobs, 12 profiles,
  120 matches, and 120 roadmaps. The temporary job no longer exists.

### Failures and Handling

- The first `next start` HTTP cookie smoke attempt could not carry a `Secure`
  cookie over plain HTTP; the test was rerun with an explicit test cookie
  header, preserving production cookie behavior.
- The first profile AI request returned HTTP 503 `UNAVAILABLE`; one bounded
  retry returned HTTP 201. No failed provider request was persisted.
- The first background-process smoke script was rejected before execution by
  the shell policy; no process or database mutation resulted from that attempt.

### Risks and Remaining Work

- Credentials originating in `info.txt` remain exposed and need rotation before
  production use.
- Raw CV retention/deletion, rate limiting, CSRF review, registration,
  password reset, provider retry/backoff, and reviewed production migrations
  remain pending.
- Runtime smoke created session rows; they were not deleted to preserve user
  state. Session cleanup policy remains Unknown.
- No process, terminal, tab, or external analysis session remains open from the
  smoke audit; the existing port-3000 process was preserved.

### Exact Next Action

Run the final diff/secret checks, commit the Gemini model repair and updated
handoff, push `main`, verify the remote tip and clean worktree, then mark the
six-part goal complete.

## 2026-08-11T22:15:36+07:00 - Publish FitLance MVP and Close Handoff

### Goal

Publish the verified FitLance MVP implementation to the exact user-supplied
GitHub repository and leave all seven memory documents consistent with the
final workspace state.

### Work Completed

- Committed the implementation and synchronized documentation as
  `45980f4a44eea3465bbb15d1d9eaa08343a70971` with message
  `feat: ship FitLance MVP matching flow`.
- Created the final handoff documentation commit
  `6b686e52f041e48d6741ae296391fa78d86b3000` with message
  `docs: finalize FitLance handoff`.
- Pushed `main` to `https://github.com/ltrungg/GFT-TEST.git`.
- Verified that the local branch tracks `origin/main`, and the remote branch
  reports the same full SHA.
- Updated `DIRECTIVES.md` and `DATA_LOCATIONS.md` with the published release
  state. The other five memory documents were reviewed; only the documents
  whose current facts changed were edited during this session.

### Verification

- `git ls-remote origin refs/heads/main`: verified the published `main` tip
  after the final handoff push. The exact tip is intentionally resolved by the
  command at session close because this document is itself versioned.
- `git status --short --branch`: clean `main...origin/main`.
- `git ls-files` confirmed `.env` and `info.txt` are not tracked; `git
  check-ignore -v` confirmed both remain ignored.
- Prior phase checks remain valid: Prisma push/validate, idempotent seed,
  typecheck, 4 test files/6 tests, build, and diff check all passed.

### Risks and Remaining Work

- Credentials originating in `info.txt` remain exposed and need rotation before
  production use.
- Raw CV retention/deletion, rate limiting, CSRF review, registration,
  password reset, provider retries, and reviewed production migrations remain
  pending.

### Exact Next Action

Start the next session by verifying the clean published commit, then prioritize
credential rotation and production hardening before adding marketplace scope.

## 2026-08-11T22:13:31+07:00 - Implement and Verify FitLance MVP Runtime

### Goal

Continue the authorized FitLance implementation from the uncommitted working
tree, reconcile the seven-document handoff with the actual runtime, verify the
database and synthetic seed, and prepare a safe GitHub release.

### Work Completed

- Reconciled `AGENTS.md` and all seven `docs/ai/` documents with the current
  source before editing.
- Verified that Prisma schema synchronization, server-side AI/PDF boundaries,
  persisted MVP services, session authentication, and RBAC are implemented.
- Updated the health endpoint stage from `architecture-scaffold` to
  `mvp-runtime`.
- Updated `README.md`, `HUONGDAN.md`, `design.md`, and
  `docs/ARCHITECTURE.md` with the current setup, routes, API surface, role
  matrix, fallback behavior, and remaining hardening.
- Replaced stale current-state claims in `docs/ai/IMPORTANT.md`,
  `DIRECTIVES.md`, `ARCHITECTURE.md`, `DATA_LOCATIONS.md`, and `RESEARCH.md`.
- Kept `.env` and `info.txt` ignored and out of the Git file set. No secret
  value was printed or written to project documentation.

### Verification

- `npx prisma db push --schema .\\prisma\\schema.prisma`: passed; database
  already in sync and Prisma Client regenerated.
- `npx prisma validate --schema .\\prisma\\schema.prisma`: passed.
- `npm run db:seed`: passed; seeded 4 users, 40 skills, 10 jobs, and 12
  profiles. The count query returned 120 matches and 120 roadmaps as well as
  2 existing session rows.
- `npm run typecheck`: passed.
- `npm run test`: passed; 4 test files and 6 tests.
- `npm run build`: passed; Next.js generated all UI and API routes, including
  `/api/health`.
- `git diff --check`: passed before the release staging step.
- No live Gemini request was made in this phase. Fallback provider and auth
  behavior are covered by local tests; the configured key remains server-only.

### Risks and Remaining Work

- Credentials originating in `info.txt` remain exposed and must be rotated
  before production use.
- Raw CV retention/deletion, rate limiting, CSRF review, registration,
  password reset, provider retries, and reviewed production migrations remain
  pending.
- The implementation is still uncommitted at this checkpoint; final Git
  status and the remote SHA must be verified after publication.
- No process, terminal, tab, or external analysis session was closed by this
  phase.

### Exact Next Action

Inspect the complete staged diff without secrets, create the scoped FitLance
implementation commit, push `main` to `origin`, verify the remote SHA and
clean worktree, then re-read all seven memory documents for final handoff.

## 2026-08-11T21:03:33+07:00 - Commit and Publish FitLance Initial Release

### Goal

Finish the authorized FitLance initialization by validating the design-driven
implementation, protecting local credentials, publishing the initial Git
history, and leaving an accurate next-session handoff.

### Work Completed

- Re-read `AGENTS.md` and all seven documents in `docs/ai/`, then reconciled
  stale Git, database, and implementation statements before release.
- Staged the complete implementation and confirmed that `.env` and `info.txt`
  were not tracked.
- Published the initial FitLance release to
  `https://github.com/ltrungg/GFT-TEST.git` on `main`.
- Recorded the current database and remote state without copying any secret
  values into project documentation.

### Verification

- `git diff --cached --check`: passed before commit.
- `npm run typecheck`: passed.
- `npm run test`: passed; 1 file and 2 tests.
- `npm run build`: passed; all eight UI routes plus `/api/health` generated.
- `npx prisma validate --schema .\\prisma\\schema.prisma`: passed.
- `npx prisma db pull --print --schema .\\prisma\\schema.prisma`: returned
  `Job`, `FreelancerProfile`, `Match`, and `Roadmap`.
- `git commit -m \"feat: initialize FitLance UI and database schema\"` created
  commit `94ac70cc7dec18af303a32c57a04721a53b6446c`.
- `git push -u origin main`: passed; `origin/main` points to the same commit.
- `git status --short --branch`: clean; `main` tracks `origin/main`.
- Local HTTP smoke testing remains skipped because the PowerShell policy
  rejects the temporary background-process commands needed by this agent.

### Risks and Remaining Work

- Credentials copied from `info.txt` remain exposed and must be rotated before
  production use.
- AI adapters, PDF extraction, application API operations, persisted match
  writes, and provider-backed flows remain unimplemented; create pages still
  demonstrate mock analysis states.
- No process, terminal, tab, or external analysis session must be kept open by
  this release step.

### Exact Next Action

Rotate the database and Gemini credentials, then implement the server-side
validated Job/CV adapters and connect the existing UI to persisted matching
operations.

## 2026-08-11T20:55:24+07:00 - Implement Design Routes, Push DB Schema, and Prepare Release

### Goal

Use the supplied GitHub remote and database authorization, inspect the live
preview and canonical design specification, implement the FitLance UI route
samples, and prepare a safe initial release.

### Work Completed

- Read `docs/DESIGN.txt` after discovering it was the canonical design file;
  it specifies the five primary screens plus ranking and match-detail routes.
- Inspected the supplied Lovable preview and confirmed the navigation, visual
  direction, and five routes shown in the screenshot.
- Implemented shared FitLance navigation/footer, landing page, jobs list,
  create-job analyzer state, freelancers list, create-profile analyzer state,
  how-it-works page, ranked matches page, and match-detail roadmap page.
- Added responsive SaaS/HR-Tech visual tokens, score rings, chips, meters,
  loading steps, empty analysis states, warning states, and reusable cards.
- Updated the deterministic matcher to the seven design weights: required
  skills 40%, preferred skills 10%, experience 15%, domain 15%, projects 10%,
  profile completeness 5%, and other requirements 5%.
- Added two more synthetic freelancer records so the demo has 3 jobs and 5
  profiles as specified.
- Ran `npx prisma db push` with the authorized `.env`; the database schema is
  now synchronized.
- Ran `npm run db:seed`; synthetic Job and FreelancerProfile records were
  upserted.
- Configured `origin` as `https://github.com/ltrungg/GFT-TEST.git` and verified
  the remote had no branch refs before the initial push.

### Verification

- `npm run typecheck`: passed.
- `npm run test`: passed; 1 file and 2 tests.
- `npm run build`: passed with all eight UI pages plus `/api/health`; the final
  build has no CSS autoprefixer warning.
- `npx prisma db push --schema .\\prisma\\schema.prisma`: passed.
- `npx prisma db pull --print --schema .\\prisma\\schema.prisma`: returned
  `Job`, `FreelancerProfile`, `Match`, and `Roadmap` models.
- `npm run db:seed`: passed.
- No `.env`, `info.txt`, CV, or credential value is staged.

### Remaining Work

- Commit and push the staged implementation to `origin/main`.
- Replace mock analyzer states with server-side Gemini/PDF/API operations.
- Rotate the credentials that originated in `info.txt` before production use.
- Local HTTP smoke testing remains unavailable because the PowerShell policy
  rejects temporary background-process commands.

## 2026-08-11T19:37:40+07:00 - Initialize Git and Configure Local Environment

### Goal

Initialize Git for FitLance, configure the ignored local environment from the
provided configuration notes without exposing values, and verify database
connectivity without mutating the database.

### Work Completed

- Created `.env` with `DATABASE_URL`, `DIRECT_URL`, `GEMINI_API_KEY`, and
  `NEXT_PUBLIC_APP_NAME` without printing credential values.
- Ran `git init -b main` at the current workspace root.
- Confirmed `.env`, `info.txt`, `node_modules`, and `.next` are ignored.
- Confirmed the configured database accepts a read-only `SELECT 1` query.

### Verification

- `.env` contains all four expected variable names; values were not emitted.
- The first secret-safe write attempt produced only the `DATABASE_URL` line;
  redacted field validation caught it, and the file was rewritten with all four
  expected variables without printing any value.
- `git status --short --branch` reports an empty initial `main` history with
  application files uncommitted; `.env` is absent from the status output.
- `npx prisma db execute --schema .\\prisma\\schema.prisma --stdin` with
  `SELECT 1;` returned `Script executed successfully.`
- `npx prisma db pull --print --schema .\\prisma\\schema.prisma` returned
  `P4001` because the database is empty.
- No `prisma db push`, migration, Gemini request, remote configuration, commit,
  or push was performed.

### Risks and Blockers

- The credentials originated in `info.txt`, which must be treated as exposed
  and rotated before production use.
- The database schema is not applied. Applying it requires explicit approval
  for the external mutation.
- The GitHub URL recorded in `info.txt` remains unverified; no remote exists.

### Exact Next Action

Ask whether to run `npx prisma db push` against the empty database, then verify
the resulting tables before implementing persistence APIs.

## 2026-08-11T19:24:24+07:00 - Initialize FitLance Architecture

### Goal

Adopt the name FitLance and convert the Track A proposal into a runnable
application architecture baseline without using exposed credentials.

### Work Completed

- Created the `fitlance` package manifest and installed dependencies.
- Added Next.js/TypeScript configuration, `.gitignore`, `.env.example`,
  `README.md`, `LICENSE`, and the FitLance run guide.
- Added `docs/ARCHITECTURE.md` with current boundaries and planned API shape.
- Added domain types for jobs, freelancers, matching, roadmaps, and shared
  skill/experience concepts.
- Added Zod AI contracts and an `AiProvider` interface without making provider
  calls.
- Added a deterministic matching engine with aliases, score weights, reasons,
  and two unit tests.
- Added Prisma models for jobs, freelancer profiles, matches, and roadmaps,
  plus synthetic JSON fixtures and a seed script.
- Added a FitLance web shell and `GET /api/health` route.
- Updated project-memory documents to distinguish the implemented scaffold
  from remaining proposed work.

### Decisions

- Use `fitlance` as the package/project name and `FitLance` as the product name.
- Use Next.js/TypeScript for the web shell, Prisma/PostgreSQL for the planned
  persistence boundary, Gemini behind a server-side adapter, and Zod for
  structured output validation.
- Keep the numeric score and explanations in code; AI is limited to extraction
  and roadmap drafting.
- Use synthetic fixtures rather than copying a real CV into the repository.

### Verification

- `npm install --no-audit --no-fund`: passed; 251 packages installed. npm
  reported a deprecated `node-domexception` warning.
- `npm run typecheck`: passed.
- `npm run test`: passed; 1 file and 2 tests.
- `npx prisma validate` with placeholder local URLs: passed.
- `npx prisma generate`: passed; Prisma Client 6.19.3 generated.
- `npm run build`: passed; Next.js 15.5.23 generated the web shell and health
  route.
- HTTP smoke test was attempted but the PowerShell policy rejected both
  temporary background-process approaches before they ran. No process was
  left running and no HTTP result is claimed.
- No database migration, Gemini call, remote push, or Git initialization was
  performed.

### Files Changed

- `.env.example`
- `.gitignore`
- `README.md`
- `LICENSE`
- `HUONGDAN.md`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `next-env.d.ts`
- `next.config.mjs`
- `vitest.config.ts`
- `src/`
- `prisma/`
- `data/seed/`
- `docs/ARCHITECTURE.md`
- `docs/ai/IMPORTANT.md`
- `docs/ai/DIRECTIVES.md`
- `docs/ai/RESEARCH.md`
- `docs/ai/AI_SESSION.md`
- `docs/ai/ARCHITECTURE.md`
- `docs/ai/DATA_LOCATIONS.md`

### Remaining Work

- Rotate credentials, verify the Git root/remote, implement AI and PDF
  adapters, add the HTTP operations, connect Prisma, and complete the demo UI.

## 2026-08-11T19:01:44+07:00 - Read GFT Test Brief and Plan Track A MVP

### Goal

Read the repository protocol and current GFT test materials, reconcile them
with the actual workspace, and leave a step-by-step implementation handoff.

### Work Completed

- Read `AGENTS.md`, `RULES.md`, `IMPORTANT.md`, and the remaining five files in
  `docs/ai/` before making project decisions.
- Read `ĐỀ BÀI.txt`, `AI PIPELINE.txt`, `info.txt` with credential values
  redacted, and the empty `HUONGDAN.md`.
- Verified that the current brief contains Track A: an AI-assisted freelance
  job matching platform with normalized job/CV data, explainable matching,
  skill gaps, and a development roadmap.
- Verified the current workspace has no `.git`, no application source or
  package manifest, and no `README.md` or `LICENSE`.
- Updated `DIRECTIVES.md`, `RESEARCH.md`, `ARCHITECTURE.md`,
  `DATA_LOCATIONS.md`, and `IMPORTANT.md` to preserve the verified baseline
  and proposed handoff.

### Decisions

- Start with one complete MVP path: job input -> Job JSON, PDF CV ->
  Freelancer JSON, deterministic match result, and roadmap.
- Keep score, matched skills, gaps, and explanations in code; use Gemini for
  extraction and roadmap generation with strict schema validation.
- Defer authentication, messaging, payments, crawling, and vector search until
  the core path is stable.
- Treat the credential material in `info.txt` as exposed and require rotation
  before any database or Gemini call.

### Verification

- `Get-ChildItem -Force` confirmed the root contains the brief, pipeline,
  protocol files, and no runtime project files.
- `Test-Path` confirmed `.git`, `README.md`, and `LICENSE` are absent at the
  current root and its checked parent directories.
- `git status --short --branch` and `git remote -v` failed with “not a git
  repository”; no Git mutation was attempted.
- No application tests were run because no application exists yet.

### Files Changed

- `docs/ai/DIRECTIVES.md`
- `docs/ai/AI_SESSION.md`
- `docs/ai/RESEARCH.md`
- `docs/ai/ARCHITECTURE.md`
- `docs/ai/DATA_LOCATIONS.md`
- `docs/ai/IMPORTANT.md`

### Remaining Work

- Secure credentials, establish the real Git root, scaffold the application,
  and implement the MVP according to `DIRECTIVES.md`.

## 2026-07-28T20:50:25+07:00 - Prepare the Public GitHub Repository

### Goal

Clone the public GitHub repository, add the complete agent-memory protocol, and
replace the minimal README with documentation that new users can understand.

### Work Completed

- Cloned `https://github.com/ltrungg/AI_-Agent_Memory_Protocol.git` without
  modifying its existing `main` branch history.
- Preserved the repository's MIT License.
- Added `AGENTS.md` and all seven project-memory documents.
- Replaced the two-line README with a public guide covering the problem,
  document roles, workflow, installation, checkpoints, design principles, and
  license.
- Added verified Codex behavior and documentation links to `RESEARCH.md`.
- Updated the architecture and location records for the documentation-only
  repository.

### Decisions

- Keep the protocol broadly useful for AI coding agents while documenting that
  Codex natively supports `AGENTS.md`.
- Use filesystem documentation as the durable source of project state instead
  of relying on chat history.
- Preserve the existing remote and license rather than recreating repository
  history.

### Verification

- At `2026-07-28T20:53:34+07:00`, confirmed that `README.md`, `LICENSE`,
  `AGENTS.md`, and all seven project-memory documents exist.
- Confirmed that all local Markdown links resolve to existing repository files.
- Confirmed that the Markdown files contain no trailing whitespace and remain
  ASCII-only.
- `git diff --check` passed. The existing remote still points to
  `https://github.com/ltrungg/AI_-Agent_Memory_Protocol.git`, and `main` remains
  based on the original GitHub commit.
- No application tests apply because this repository is documentation-only.

### Documentation Review

- Reviewed all seven project-memory documents during session close.
- Updated `DIRECTIVES.md` to record that no project task remains after the
  approved publication action.
- `RESEARCH.md`, `ARCHITECTURE.md`, `DATA_LOCATIONS.md`, `RULES.md`, and
  `IMPORTANT.md` agree with the current repository state.

### Publication Authorization

- At the repository owner's request, the validated files are approved for a
  direct commit and push to `origin/main`.

### Remaining Work

- No project work remains after the approved commit is published.

## 2026-07-28T20:44:21+07:00 - Add Mid-Session Checkpoint Rule

### Goal

Require durable checkpoints during long or multi-task sessions instead of
waiting until the end of the session to preserve working state.

### Work Completed

- Added a dedicated `Mid-Session Checkpoints` section to `AGENTS.md`.
- Added durable checkpoint requirements to `RULES.md`.
- Updated `DIRECTIVES.md` so future long sessions apply the checkpoint rule.
- Required each checkpoint to preserve the current objective, completed work,
  edited files, actual test results, protected tools and tabs, unresolved
  problems, and the exact next action.

### Decisions

- Mid-session checkpoints are required after important phases in long or
  multi-task sessions.
- A checkpoint is also required before likely context compaction or a major
  task switch when losing recent context could affect correctness.
- Checkpoint state belongs in `AI_SESSION.md`; the actionable continuation
  belongs in `DIRECTIVES.md`.

### Verification

- Confirmed that the checkpoint trigger and all seven required checkpoint
  fields appear in `AGENTS.md` and are supported by `RULES.md`.

### Remaining Work

- None.

## 2026-07-28T20:11:46+07:00 - Initialize Agent Memory Protocol

### Goal

Create a public, English-language operating rule that requires every AI work
session to read project documentation at the beginning and reconcile it at the
end.

### Work Completed

- Created the seven-document memory system.
- Defined start-of-session, during-session, end-of-session, conflict-resolution,
  and handoff requirements.
- Standardized on seven documents because seven distinct roles were specified.

### Decisions

- `AI_SESSION.md` and `DIRECTIVES.md` must be updated after every work session.
- The other five documents must be reviewed every session and updated whenever
  their facts or constraints change.
- Meaningless timestamp-only edits are prohibited.
- Facts, inferences, proposals, and unknowns must remain distinguishable.

### Remaining Work

- None.
