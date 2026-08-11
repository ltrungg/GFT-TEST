# Research

Store durable, evidence-backed technical findings here. Do not use this file as
a raw activity log or a place for unsupported guesses.

## Verified Findings

### Finding: FitLance Prisma Schema Is Applied and Synthetic Data Is Seeded

Status: Verified

Date: 2026-08-11

Scope: Connected PostgreSQL database

Finding:

The FitLance Prisma schema is synchronized to the connected PostgreSQL
database. Synthetic Job and FreelancerProfile records were upserted using the
repository seed script. No real CV or personal profile was copied into the
database by this session.

Evidence:

- `npx prisma db push --schema .\\prisma\\schema.prisma` reported that the
  database was in sync.
- `npx prisma db pull --print --schema .\\prisma\\schema.prisma` returned the
  four expected models: `Job`, `FreelancerProfile`, `Match`, and `Roadmap`.
- `npm run db:seed` completed successfully.

Implications:

The persistence baseline is ready for API implementation. Provider-backed
application writes remain unimplemented.

Open questions:

- Which retention and deletion policy should apply to raw CV text before any
  production upload flow is enabled?

### Finding: FitLance UI Routes Match the Design Specification and Preview

Status: Verified

Date: 2026-08-11

Scope: Next.js App Router UI

Finding:

The UI implements the five preview routes plus the two matching routes defined
in `docs/DESIGN.txt`: `/`, `/jobs`, `/jobs/create`, `/freelancers`,
`/freelancers/create`, `/how-it-works`, `/jobs/[jobId]/matches`, and
`/matches/[matchId]`. Create pages include local mock loading and analysis
states; they do not call Gemini yet.

Evidence:

- `docs/DESIGN.txt` was read as UTF-8 during this session.
- The supplied preview exposed the navigation and five primary routes.
- `npm run build` generated all eight application pages plus `/api/health`.

Implications:

The visual demo can be reviewed independently of provider credentials. The next
implementation step is wiring these states to validated server operations.

Open questions:

- The local PowerShell policy still prevents a temporary local HTTP server
  smoke test from being launched by this agent.

### Finding: FitLance Database Connection and Schema Are Verified

Status: Verified

Date: 2026-08-11

Scope: Prisma datasource and local `.env`

Finding:

The local `.env` contains the configured database URLs and Gemini key without
printing their values. Prisma executed `SELECT 1` successfully through the
configured datasource. The initially empty database was then synchronized
with the FitLance schema using the explicitly authorized `prisma db push`.

Evidence:

- `.env` was generated locally from `info.txt` without outputting values.
- `git check-ignore -v .env` confirmed the file is ignored.
- `$sql = 'SELECT 1;'; $sql | npx prisma db execute --schema
  .\\prisma\\schema.prisma --stdin` returned `Script executed successfully.`
- `npx prisma db pull --print --schema .\\prisma\\schema.prisma` initially
  returned `P4001 The introspected database was empty`.
- `npx prisma db push --schema .\\prisma\\schema.prisma` later completed
  successfully, and a subsequent introspection returned `Job`,
  `FreelancerProfile`, `Match`, and `Roadmap`.

Implications:

Connectivity and credentials are usable, and the persistence baseline is ready
for API implementation. Provider-backed application writes remain
unimplemented.

Open questions:

- Which retention and deletion policy should apply to raw CV text before any
  production upload flow is enabled?

### Finding: FitLance Architecture Scaffold Builds Successfully

Status: Verified

Date: 2026-08-11

Scope: FitLance application scaffold

Finding:

The initial FitLance scaffold contains a Next.js web shell, TypeScript domain
types, Zod contracts, a deterministic matching engine, Prisma schema, synthetic
fixtures, and a health route.

Evidence:

- `npm install --no-audit --no-fund` completed and added 251 packages.
- `npm run typecheck` passed.
- `npm run test` passed with 1 test file and 2 tests.
- `npx prisma validate` passed with non-secret placeholder database variables.
- `npx prisma generate` passed with Prisma Client 6.19.3.
- `npm run build` passed with Next.js 15.5.23 and generated `/` plus
  `/api/health`.

Implications:

The repository is ready for feature implementation, but a successful build is
not evidence that Gemini, PDF extraction, database connectivity, or HTTP
runtime behavior works end to end.

Open questions:

- The local PowerShell policy rejected temporary background-process commands,
  so the HTTP health smoke test has not been executed.
- No real database or Gemini credential has been used.

### Finding: The GFT Workspace Was Initially an Uninitialized Track A Baseline

Status: Verified historical baseline

Date: 2026-08-11

Scope: Repository root and GFT test brief

Finding:

At the initial inspection, before the FitLance scaffold was created, the
workspace contained the GFT brief, an AI pipeline sketch, and the
seven-document protocol, but no application source, package manifest, Git
metadata, `README.md`, or `LICENSE`.

Evidence:

- `Get-ChildItem -Force` at `C:\Users\ADMIN\Desktop\cv\GFT\test`.
- `Test-Path` checks for `.git`, `README.md`, and `LICENSE` returned `False`.
- `git status --short --branch` and `git remote -v` reported that the folder is
  not a Git repository.
- `ĐỀ BÀI.txt` and `AI PIPELINE.txt` were read as UTF-8 on
  2026-08-11T19:01:44+07:00.

Implications:

This finding explains why the FitLance scaffold was created in the current
session. Existing protocol statements describing a completed
documentation-only publication must not be treated as the application
implementation.

Open questions:

- None; the authoritative remote is now
  `https://github.com/ltrungg/GFT-TEST.git` as recorded in
  `docs/ai/DATA_LOCATIONS.md`.

### Finding: The Brief's AI Pipeline Separates Probabilistic Extraction from Deterministic Matching

Status: Verified

Date: 2026-08-11

Scope: `AI PIPELINE.txt` and Track A requirements

Finding:

The documented flow sends job text and extracted CV text through Gemini to
produce structured JSON, then passes both structures to a code-based matching
engine. The engine outputs a match score and skill gap; Gemini generates a
roadmap from the gap.

Evidence:

- `AI PIPELINE.txt` in the repository root.
- Track A requirements in `ĐỀ BÀI.txt` require explainable matching, scoring,
  and a development path for low-scoring freelancers.

Implications:

Schema validation and a deterministic matching engine are core correctness
boundaries. The language model should not be the authority for the numeric
score or its explanation.

Open questions:

- The exact JSON fields, score weights, and skill-normalization rules remain
  to be proposed and tested during implementation.

## Proposed Direction

### Proposal: Four-Day MVP Build With One Demonstrable End-to-End Flow

Status: Proposed

Date: 2026-08-11

Scope: Track A submission

Proposal:

Use a small web application with server-side Gemini calls, validated JSON
contracts, Prisma persistence, seeded fixtures, and a deterministic matcher.
Prioritize a reliable demo over marketplace breadth.

Evidence:

- The seven-day test window ends on 2026-08-15, leaving a short implementation
  window as of 2026-08-11.
- The brief explicitly values scope selection, prioritization, completeness,
  limitations, and clear presentation.

Implications:

The implementation should ship the core flow first and document deferred
features honestly.

Open questions:

- The proposed framework, database mode, and deployment provider require
  confirmation before implementation.

### Finding: Codex Supports Repository-Level AGENTS.md Instructions

Status: Verified

Date: 2026-07-28

Finding:

Codex discovers `AGENTS.md` files before project work and supports layered
instructions from the repository root toward the current working directory.

Evidence:

- OpenAI documentation: <https://learn.chatgpt.com/docs/agent-configuration/agents-md>

Implications:

The root `AGENTS.md` file can act as the automatic entry point for this memory
protocol in Codex projects.

### Finding: Codex Compacts Long Conversations

Status: Verified

Date: 2026-07-28

Finding:

Codex can compact conversations automatically and also provides a manual
`/compact` command that summarizes earlier context to free context-window
space.

Evidence:

- OpenAI documentation: <https://learn.chatgpt.com/docs/developer-commands?surface=cli>
- OpenAI best practices: <https://learn.chatgpt.com/guides/best-practices>

Implications:

Important project state must be written to durable files before it depends on
chat history that may later be summarized.

## Hypotheses

- Separating current directives, history, rules, and technical knowledge should
  reduce incorrect continuation after context compaction. This has not yet been
  measured with a formal evaluation suite.

## Open Questions

- Which AI coding agents natively recognize `AGENTS.md`?
- Which parts of this protocol should be validated automatically in CI?
- What is the smallest useful checkpoint frequency for different project sizes?

## Entry Format

```text
### Finding: <short title>
Status: Verified | Inferred | Proposed | Unknown
Date: <ISO 8601 timestamp>
Scope: <component, file, binary, or subsystem>

Finding:
<what was learned>

Evidence:
<exact path, symbol, command, output, source, or reproduction steps>

Implications:
<why the finding matters>

Open questions:
<remaining uncertainty, or "None">
```
