# Project Rules

These rules are durable and apply to every work session unless the user
explicitly replaces them with a newer instruction.

## Session Discipline

1. Read `AGENTS.md` and all seven files in `docs/ai/` before project work.
2. Review all seven files before handing the work to another session.
3. Always update `AI_SESSION.md` and `DIRECTIVES.md` at the end of a session.
4. Update the other documents whenever their content changes or becomes stale.
5. Create a mid-session checkpoint after every important phase when a session
   is long, contains many tasks, or may lose important context.
6. Do not repeat completed work without first checking the recorded evidence.

## Mid-Session Checkpoints

1. Record checkpoints in `AI_SESSION.md` and keep the active handoff in
   `DIRECTIVES.md`.
2. Record the current objective and the work completed so far.
3. List files currently being edited or left with uncommitted changes.
4. Record actual test and validation results, including failures and skipped
   checks.
5. List tools, processes, terminals, sessions, and tabs that must remain open.
6. Record unresolved errors, blockers, risks, and unknowns.
7. State the exact next action required to resume work safely.
8. Create a checkpoint before context compaction or a major task switch when
   losing recent context could affect correctness.

## Evidence and Reasoning

1. Do not invent missing project facts, tool results, paths, or requirements.
2. Distinguish verified facts from inferences, proposals, and unknowns.
3. Cite reproducible evidence for technical findings and completion claims.
4. Verify potentially stale documentation before making risky decisions.
5. Record failed approaches when repeating them would waste time or create
   risk.

## State and Tool Safety

1. Preserve user-created files, changes, processes, tabs, and tool sessions.
2. Do not close, kill, overwrite, delete, or reset state without authorization.
3. Do not substitute required tools or authoritative data sources without user
   approval.
4. Confirm exact targets before any destructive or irreversible operation.
5. Keep secrets and sensitive data out of documentation and version control.

## Documentation Quality

1. Write public-facing documentation in clear English.
2. Use exact paths and ISO 8601 timestamps when they are relevant.
3. Keep current instructions separate from historical records.
4. Keep implemented architecture separate from proposed architecture.
5. Avoid empty edits made only to change a timestamp.

## Git Discipline

1. Inspect the working tree before and after making changes.
2. Do not revert unrelated user changes.
3. Record which checks and tests actually ran; do not imply that skipped checks
   passed.
4. Keep generated or large binary artifacts out of Git unless the project
   explicitly requires them to be versioned.
