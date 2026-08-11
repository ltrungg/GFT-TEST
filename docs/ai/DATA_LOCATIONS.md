# Data Locations

This file is the authoritative index of important project locations. Verify an
entry before relying on it when files may have moved or been regenerated.

## Registered Locations

| Item | Location | Type | Status | Notes |
| --- | --- | --- | --- | --- |
| Workspace/Git root | `.` | Canonical | Verified | Git initialized on branch `main`; initial release commit `94ac70c` is published and the worktree is clean. |
| Human introduction | `README.md` | Canonical | Verified | FitLance product overview and local setup. |
| License | `LICENSE` | Canonical | Verified | MIT License for FitLance. |
| Agent entry point | `AGENTS.md` | Canonical | Verified | Mandatory workflow for compatible agents. |
| Agent memory | `docs/ai/` | Canonical | Verified | Contains all seven required documents. |
| Product architecture | `docs/ARCHITECTURE.md` | Canonical | Verified | Current FitLance boundaries and planned API shape. |
| Product design specification | `docs/DESIGN.txt` | Canonical | Verified | Source design requirements for all MVP screens and states. |
| Design implementation notes | `design.md` | Canonical | Verified | Route map and visual tokens derived from the design spec and preview. |
| Current directives | `docs/ai/DIRECTIVES.md` | Canonical | Verified | Active priorities and handoff. |
| Session history | `docs/ai/AI_SESSION.md` | Canonical | Verified | Chronological durable work record. |
| Test brief | `ĐỀ BÀI.txt` | Canonical | Verified | Track A requirements and submission checklist. |
| AI pipeline sketch | `AI PIPELINE.txt` | Canonical | Verified | Intended extraction, matching, and roadmap flow. |
| Working guide | `HUONGDAN.md` | Canonical | Verified | FitLance local setup, security rules, and demo path. |
| Local configuration notes | `info.txt` | Temporary | Sensitive | Contains credential material; rotate values, do not commit, and do not copy into documentation. |
| Local environment | `.env` | Temporary | Sensitive | Populated from local configuration notes; ignored by Git and must never be committed or logged. |
| Application manifest | `package.json` | Canonical | Verified | FitLance scripts and dependency declarations. |
| Dependency lockfile | `package-lock.json` | Generated | Verified | Created by `npm install`; safe to recreate from `package.json`. |
| Web application | `src/` | Canonical | Verified | Next.js shell, domain types, AI contracts, and matcher scaffold. |
| Database schema | `prisma/schema.prisma` | Canonical | Verified | PostgreSQL model for jobs, freelancers, matches, and roadmaps. |
| Synthetic fixtures | `data/seed/` | Canonical | Verified | Non-sensitive job and freelancer JSON for local testing. |
| Installed dependencies | `node_modules/` | Generated | Verified | Local install output; ignored by Git and safe to recreate. |
| Next build output | `.next/` | Generated | Verified | Created by `npm run build`; ignored and safe to recreate. |

## External Locations

- GitHub remote: `https://github.com/ltrungg/GFT-TEST.git`.
  Status: Verified and configured as `origin`; `origin/main` points to
  `771414f`, with the initial application commit `94ac70c` as its parent.
- Candidate sample CV: `C:\Users\ADMIN\Desktop\cv\GFT\Le_Trung_CV_Nhan_Vien_AI_Ung_Dung_GFT.pdf`.
  Status: Verified external input; copy or reference only with user authorization.

## Artifact Locations for Adopters

Projects adopting this template should register important locations such as:

- Ghidra projects and decompiler output;
- original and working copies of binaries such as `libmod.so`;
- symbol, string, and disassembly dumps;
- runtime logs, crash dumps, and test captures;
- generated assets and build output; and
- external datasets, mounted directories, and tool workspaces.

## Entry Requirements

For every important location, record:

- a stable item name and its exact path;
- whether the path is repository-relative or external;
- whether the item is canonical, generated, temporary, or safe to recreate;
- current existence and verification status;
- version, checksum, architecture, or build identifier when applicable;
- the command or tool that creates it; and
- any handling rule needed to prevent accidental overwrite or deletion.

Never store credentials or secret values in this file.
