# AI Agent Operating Protocol

This repository uses a seven-document memory system so that every AI-assisted
work session starts with the same verified context and leaves a reliable
handoff for the next session.

This protocol is mandatory for every agent working in this repository. The
seven files live in `docs/ai/`. There are seven files, not six; all seven are
part of the required workflow.

## The Seven Documents

1. `docs/ai/DIRECTIVES.md`
   - Contains actionable instructions for the next work session.
   - Records priorities, acceptance criteria, blockers, and unfinished work.
   - Must not become a historical log; completed items belong in
     `AI_SESSION.md`.

2. `docs/ai/RESEARCH.md`
   - Stores verified technical findings, mechanisms, logic, experiments, and
     conclusions discovered during research.
   - Every important claim must include evidence, a source, or a reproducible
     verification method.
   - Facts, hypotheses, and unresolved questions must be clearly separated.

3. `docs/ai/AI_SESSION.md`
   - Provides a chronological record of what previous sessions attempted,
     changed, verified, and decided.
   - Prevents duplicated work, repeated mistakes, and loss of context.
   - Must record failures and abandoned approaches when they may help a future
     session avoid the same problem.

4. `docs/ai/ARCHITECTURE.md`
   - Describes the intended and current project architecture.
   - Covers components, boundaries, dependencies, data flow, interfaces,
     invariants, and major design decisions.
   - Current architecture and proposed architecture must never be presented as
     if they were the same.

5. `docs/ai/DATA_LOCATIONS.md`
   - Maps important source files, binaries, generated artifacts, tool projects,
     decompilation outputs, logs, datasets, and external workspaces to their
     exact locations.
   - Examples include a Ghidra project directory, the location of `libmod.so`,
     symbol dumps, and analysis output.
   - Each entry must say whether the location is canonical, generated,
     temporary, external, or safe to recreate.

6. `docs/ai/RULES.md`
   - Contains durable project rules that every session must follow.
   - Rules must be specific, testable where possible, and free of temporary
     task details.

7. `docs/ai/IMPORTANT.md`
   - Contains non-negotiable facts and constraints that can affect the entire
     project.
   - Use it for required tools, critical dependencies, protected processes or
     tabs, prohibited actions, and assumptions that must not be invented.
   - An entry in this file must be treated as active unless it is explicitly
     marked obsolete.

## Start-of-Session Procedure

Before editing files, running project tools, changing processes, or making
architectural decisions, the agent must:

1. Locate the repository root and read this `AGENTS.md` file completely.
2. Read all seven documents completely. Read `RULES.md` and `IMPORTANT.md`
   first, then read the remaining five files.
3. Reconcile the user's current request with the documented directives,
   architecture, locations, research, and prior session history.
4. Check whether paths, tools, artifacts, branches, and processes mentioned in
   the documents still exist before relying on them.
5. Identify contradictions, stale claims, missing evidence, and unresolved
   blockers before taking an irreversible action.
6. Continue from verified prior work instead of repeating it.

If a required document is missing, create it from the repository's standard
template before normal work continues. Missing information must be marked
`Unknown`; it must never be silently invented.

## During-Session Rules

- Treat the seven documents as project memory, not as unquestionable truth.
  Verify entries that may have become stale.
- Never fabricate a command result, test result, file location, dependency,
  reverse-engineering conclusion, or completion status.
- Label statements as `Verified`, `Inferred`, `Proposed`, or `Unknown` when
  their status is not obvious.
- Preserve user state. Do not close tools, tabs, processes, or analysis
  sessions unless the user or an active documented rule explicitly authorizes
  it.
- Do not replace a required project tool or workflow with a self-invented
  substitute unless the user authorizes the change.
- Record durable discoveries in the appropriate document as soon as losing
  them would create risk.
- Keep secrets, credentials, tokens, private keys, and sensitive personal data
  out of all seven documents.
- Prefer repository-relative paths for repository content. Use normalized
  absolute paths for external artifacts when an exact local location is
  essential.
- Store large raw logs and generated binaries outside the Markdown files;
  document their location, version, checksum, and reproduction method instead.

## Mid-Session Checkpoints

Do not wait until the end of the session to preserve state when a work session
becomes long, contains many tasks, or crosses several significant phases.
Create a mid-session checkpoint after each important phase and before context
compaction, a major task switch, or any point where losing recent context would
make the work difficult or unsafe to continue.

Record the checkpoint in `AI_SESSION.md` and update `DIRECTIVES.md` with the
current handoff. Every checkpoint must include:

1. The current objective.
2. Work completed so far.
3. Files currently being edited or left with uncommitted changes.
4. Actual test, validation, or command results, including failures and skipped
   checks.
5. Tools, processes, terminals, sessions, or tabs that must remain running or
   must not be closed.
6. Unresolved errors, blockers, risks, and unknowns.
7. The exact next action to take.

A checkpoint must describe the real workspace state at the time it is written.
Do not mark incomplete work as complete, and do not rely on chat history alone
for information needed to resume safely.

## End-of-Session Procedure

Before declaring a session complete, the agent must:

1. Inspect the actual changed files and the current repository state.
2. Run checks or tests appropriate to the work and record the real results.
3. Review all seven documents and bring them into agreement with the current
   project state.
4. Always update `AI_SESSION.md` with the session outcome, including files
   changed, decisions, verification performed, failures, and remaining risks.
5. Always update `DIRECTIVES.md` so the next session has a precise, prioritized
   handoff. If no work remains, state that explicitly.
6. Update `RESEARCH.md`, `ARCHITECTURE.md`, `DATA_LOCATIONS.md`, `RULES.md`, and
   `IMPORTANT.md` whenever the session changed or invalidated their contents.
7. Re-read the final documents for contradictions and remove instructions that
   are obsolete or already completed.

Every document must be considered at the end of every session, but agents must
not create meaningless timestamp-only edits. If a document remains accurate,
leave it unchanged and note the review in `AI_SESSION.md`.

## Documentation Standard

- Use clear English suitable for a public GitHub repository.
- Use ISO 8601 timestamps with a timezone when time matters.
- Reference exact file paths, symbols, commands, commits, issues, or evidence.
- Keep entries concise, but include enough context for a new agent to reproduce
  the result without guessing.
- Record why a major decision was made, not only what changed.
- Mark obsolete information explicitly or remove it when history is already
  preserved in version control.
- Do not mark work complete until the stated acceptance criteria are verified.

## Conflict Resolution

Within repository documentation, use this priority order:

1. The user's current explicit instruction.
2. Active constraints in `IMPORTANT.md`.
3. Durable rules in `RULES.md`.
4. Current work in `DIRECTIVES.md`.
5. Verified architecture and location records.
6. Research conclusions.
7. Historical session notes.

Higher-level platform, safety, and legal requirements always take precedence.
If two active instructions still conflict, do not guess. Preserve the current
state, document the conflict, and ask the user before taking an irreversible or
project-wide action.

## Definition of a Complete Handoff

A session is ready to hand off only when a new agent can determine, without
searching the entire codebase again:

- what the project is currently trying to achieve;
- what was already attempted and what actually worked;
- how the system is structured;
- where important data and artifacts are located;
- which rules and critical constraints apply; and
- what exact action should happen next.
