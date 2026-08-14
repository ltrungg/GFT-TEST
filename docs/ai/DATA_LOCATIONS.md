# Data Locations

This file is the authoritative index of important project locations. Verify an
entry before relying on it when files may have moved or been regenerated.

## Registered Locations

| Item | Location | Type | Status | Notes |
| --- | --- | --- | --- | --- |
| Workspace/Git root | `.` | Canonical | Verified | Repository root on branch `main`; the current published tip is resolved with `git ls-remote origin refs/heads/main` at session close. |
| Human introduction | `README.md` | Canonical | Verified | FitLance product overview, setup, demo flow, routes, and limitations. |
| Local run guide | `HUONGDAN.md` | Canonical | Verified | Environment, Prisma, seed, demo, and security instructions. |
| License | `LICENSE` | Canonical | Verified | MIT License for FitLance. |
| Agent entry point | `AGENTS.md` | Canonical | Verified | Mandatory workflow for compatible agents. |
| Agent memory | `docs/ai/` | Canonical | Verified | Contains all seven required documents. |
| Product architecture | `docs/ARCHITECTURE.md` | Canonical | Verified | Current MVP boundaries, data flow, API routes, and role matrix. |
| Product design specification | `docs/DESIGN.txt` | Canonical | Verified | Original visual and product requirements. |
| Design implementation notes | `design.md` | Canonical | Verified | FitLance route map and implementation notes derived from the specification and preview. |
| Test brief | `ĐỀ BÀI.txt` | Canonical | Verified | Track A requirements and submission checklist. |
| AI pipeline sketch | `AI PIPELINE.txt` | Canonical | Verified | Intended extraction, deterministic matching, and roadmap flow. |
| Current directives | `docs/ai/DIRECTIVES.md` | Canonical | Verified | Active priorities and handoff. |
| Session history | `docs/ai/AI_SESSION.md` | Canonical | Verified | Chronological durable work record. |
| Research record | `docs/ai/RESEARCH.md` | Canonical | Verified | Evidence-backed technical findings. |
| Durable rules | `docs/ai/RULES.md` | Canonical | Verified | Session and Git discipline. |
| Critical constraints | `docs/ai/IMPORTANT.md` | Canonical | Verified | Active project-wide boundaries. |
| Local configuration notes | `info.txt` | Temporary | Sensitive | Contains exposed credential material; ignored by Git and must not be copied or printed. |
| Local environment | `.env` | Temporary | Sensitive | Contains local database/API configuration; ignored by Git and must never be committed or logged. |
| Local seed account sheet | `C:\Users\ADMIN\Desktop\cv\GFT\Account.txt` | External | Sensitive | Synthetic seed account values used by `prisma/seed.ts`; outside the repository, ignored by Git, and never rendered by the web application. |
| Application manifest | `package.json` | Canonical | Verified | FitLance scripts and dependency declarations. |
| Dependency lockfile | `package-lock.json` | Generated | Verified | Reproducible npm dependency lockfile. |
| Web application | `src/` | Canonical | Verified | Next.js pages/API routes, auth, AI providers, PDF boundary, matching, and MVP services. |
| Database schema | `prisma/schema.prisma` | Canonical | Verified | PostgreSQL models for users, sessions, skills, jobs, profiles, matches, and roadmaps. |
| Database seed | `prisma/seed.ts` | Canonical | Verified | Upserts synthetic accounts loaded from `FITLANCE_ACCOUNT_FILE` or the external account sheet, plus skills, jobs, profiles, matches, and fallback roadmaps. |
| Synthetic fixtures | `data/seed/` | Canonical | Verified | Non-sensitive IT job and freelancer JSON for local testing. |
| Installed dependencies | `node_modules/` | Generated | Verified | Local install output; ignored and safe to recreate. |
| Next build output | `.next/` | Generated | Verified | Created by `npm run build`; ignored and safe to recreate. |

## External Locations

- GitHub remote: `https://github.com/ltrungg/GFT-TEST.git`.
  Status: Verified and configured as `origin`; the implementation and handoff
  commits are published on `origin/main`. Run
  `git ls-remote origin refs/heads/main` to resolve the current tip because
  this value changes whenever the repository is updated.
- Vercel project: `fitlance` in the `le-trungs-projects-df4775cd` scope.
  Status: Verified; the project uses the Next.js framework preset, but the
  GitHub integration was disconnected on 2026-08-14, so `main` no longer
  triggers automatic deployments.
- Vercel production deployment: `https://fitlance-sigma.vercel.app`.
  Status: Removed on 2026-08-14; deployment
  `dpl_9MqkVoHU2d5kxMN7xjMqvWjUt6iU` was deleted and the URL returned HTTP 404
  afterward. Other generated deployment URLs were not removed.
- Supabase-hosted PostgreSQL configured through local `.env`.
  Status: Verified by `npx prisma db push` and a Prisma count query; secret
  values are intentionally not recorded here.
- Lovable preview: `https://preview--talent-match-ai-74.lovable.app/`.
  Status: Read-only visual reference used for the FitLance UI interpretation.

## Artifact Handling

- Raw CV files are ignored by the repository (`*.pdf`) and must not be added to
  the seed fixtures or documentation.
- Large logs and generated binaries belong outside Markdown files. Record a
  path, checksum, and reproduction method only when such an artifact becomes
  necessary.
- Generated `node_modules/` and `.next/` can be recreated with `npm install`
  and `npm run build`.

Never store credentials or secret values in this file.
