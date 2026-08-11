# Architecture

This file describes both the current architecture and explicitly proposed
changes. Never present a proposal as an implemented component.

## Current Architecture

Status: Verified

This workspace contains the FitLance application scaffold and the seven
document memory protocol. The scaffold has a Next.js/TypeScript web shell,
domain contracts, a deterministic matcher, a Prisma schema, synthetic fixtures,
and a health route. AI provider calls, PDF extraction, persistence operations,
and the complete product flow are not implemented yet.

The repository has one instruction entry point, seven specialized memory
documents, and the following application boundaries:

```text
AGENTS.md
    |
    +-- docs/ai/DIRECTIVES.md
    +-- docs/ai/RESEARCH.md
    +-- docs/ai/AI_SESSION.md
    +-- docs/ai/ARCHITECTURE.md
    +-- docs/ai/DATA_LOCATIONS.md
    +-- docs/ai/RULES.md
    +-- docs/ai/IMPORTANT.md
    |
    +-- src/app/                 Next.js web shell and routes
    +-- src/features/            Domain types
    +-- src/lib/ai/              AI contracts and provider interface
    +-- src/lib/matching/        Deterministic score boundary
    +-- prisma/                  Persistence schema
    +-- data/seed/               Synthetic fixtures
```

## Information Flow

```text
Start session
    -> read AGENTS.md and all seven documents
    -> verify documented state
    -> perform work
    -> create checkpoints during long sessions
    -> review and update project memory
    -> leave an exact next action
    -> next session
```

FitLance runtime flow:

```text
Job text + CV PDF
       -> validated domain contracts
       -> deterministic matching
       -> score, reasons, and skill gap
       -> roadmap generation
```

## Boundaries

- `AGENTS.md` defines the operating workflow.
- `README.md` explains FitLance to human users.
- `HUONGDAN.md` contains the local setup and demo run guide.
- `docs/ARCHITECTURE.md` contains the detailed product architecture.
- `DIRECTIVES.md` contains current work, not historical work.
- `AI_SESSION.md` contains historical work, not active rules.
- `RULES.md` contains durable behavior.
- `IMPORTANT.md` contains non-negotiable project-wide constraints.
- `RESEARCH.md` contains evidence-backed knowledge.
- `DATA_LOCATIONS.md` contains location records, not copied artifact contents.

## Architectural Decisions

### ADR-001: Use Seven Separate Memory Documents

Status: Accepted

Separate concerns prevent temporary tasks from becoming permanent rules and
prevent historical notes from being mistaken for current truth.

### ADR-002: Keep the Protocol Separate from the Runtime

Status: Accepted

Plain Markdown keeps the agent protocol portable and reviewable while allowing
the FitLance runtime to evolve independently in `src/` and `prisma/`.

### ADR-003: Keep Matching Deterministic

Status: Accepted

The model may normalize text and draft a roadmap, but code owns score weights,
skill aliases, matched skills, missing skills, and explanations.

## Remaining Proposed Work

Status: Proposed; not implemented in the current workspace.

- Implement the server-side AI adapters with strict schema validation.
- Add PDF type/size validation and text extraction.
- Add the planned HTTP operations for jobs, freelancer parsing, matches, and
  roadmaps.
- Implement application persistence operations over the synchronized Prisma
  schema; the synthetic seed command is already available.
- Complete the result UI and end-to-end error states.
