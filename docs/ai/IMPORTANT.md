# Important Project Constraints

Everything active in this file is project-wide and non-negotiable. Read this
file before starting tools, editing code, changing architecture, or closing
any process or tab.

## Active Constraints

1. The seven-document memory system defined by `AGENTS.md` is required for
   every AI-assisted work session in this repository.
2. The files in `docs/ai/` must not be deleted, renamed, or bypassed unless
   the protocol and every reference to them are updated together.
3. The seven document roles must remain distinct: directives, history,
   research, architecture, locations, rules, and critical constraints.
4. Unknown project facts must remain marked `Unknown`; an agent must not fill
   gaps with invented assumptions.
5. User tools, tabs, processes, and analysis state are protected unless an
   explicit active instruction authorizes changing or closing them.
6. `docs/DESIGN.txt` is the canonical visual/product brief. `design.md` records
   the implemented route and interaction interpretation of that brief.
7. The current FitLance runtime is an MVP implementation, not a complete
   marketplace. Deferred features and production hardening must remain
   explicitly documented.
8. The connected PostgreSQL database was synchronized with the Prisma schema
   under explicit user authorization. `db push` is for the empty development
   setup; production changes require reviewed migrations and a schema diff.
9. Synthetic seed records are safe for local demonstrations only. Do not copy
   real CV content or personal profiles into source, fixtures, logs, or the
   seven memory documents.
10. The values in `info.txt` are treated as exposed. Never print, commit, or
    copy them into documentation. Rotate the database and Gemini credentials
    before production use.
11. Vercel project `fitlance` remains in the `le-trungs-projects-df4775cd`
    scope, but the deployment serving `https://fitlance-sigma.vercel.app` was
    removed on 2026-08-14 and the URL is offline. Its GitHub integration is
    disconnected, so automatic GitHub deployments are disabled. Do not
    reconnect GitHub, delete the project, or remove remaining generated
    deployments without an explicit user request. Until the exposed
    credentials are rotated, any remaining deployment is restricted to
    synthetic test data.
12. Synthetic seed account values live only in the external
    `C:\Users\ADMIN\Desktop\cv\GFT\Account.txt` file. Never stage, commit,
    render, log, or copy that file's values into the repository. The seed
    loader may use `FITLANCE_ACCOUNT_FILE` for a different local path.

## Security Boundaries

- `.env` is local and ignored by Git. `.env.example` may contain names and
  placeholders only.
- `GEMINI_API_KEY` is server-only. It must not be placed in client-side code or
  `NEXT_PUBLIC_*` variables.
- `Account.txt`, `.env`, `info.txt`, and `.vercel/project.json` must remain
  untracked; verify with `git ls-files` and `git check-ignore` before commit.
- Session cookies are HttpOnly; only hashed session tokens belong in the
  database.
- Raw CV text is currently retained in `FreelancerProfile.rawText` for the MVP.
  A documented retention and deletion policy is required before real uploads.

## Obsolete Constraints

- None.
