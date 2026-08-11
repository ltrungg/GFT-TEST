# FitLance UI Design Notes

Status: Implemented from the canonical `docs/DESIGN.txt` specification and the
supplied preview reference. This file is the concise implementation note.

Reference: `https://preview--talent-match-ai-74.lovable.app/`
Canonical spec: `docs/DESIGN.txt`

## Visual direction

- Light, calm workspace with white cards on a very pale blue background.
- Blue is the primary action color; green communicates a strong match or
  availability; warm amber marks missing information.
- Rounded cards, restrained borders, small shadows, and generous whitespace.
- Sans-serif interface typography with a heavier display face for page titles.
- Every page keeps the same header, navigation, footer, button, chip, and card
  language.

## Route map

| Route | Purpose |
| --- | --- |
| `/` | Product landing page with match preview and four capabilities |
| `/jobs` | Customer job directory with structured-status cards |
| `/login` | Session login for the seeded role accounts |
| `/dashboard` | Role-aware workspace entry point |
| `/jobs/create` | Protected job input form with server-side analysis |
| `/freelancers` | Role-aware freelancer directory with profile and fit cards |
| `/freelancers/create` | Protected CV upload/paste form with server-side analysis |
| `/how-it-works` | Explainable matching workflow and score boundary |
| `/jobs/[jobId]/matches` | Ranked freelancers for a job |
| `/matches/[matchId]` | Score breakdown, skill gap, and roadmap |
| `/admin` | Admin-only role and skill-catalog view |

## Interaction boundary

The create pages submit to server actions backed by Prisma. Job creation
normalizes the description, stores the structured job, calculates and stores
matches, and redirects to the ranking page. Profile creation accepts a PDF or
pasted text, extracts/normalizes the profile, and upserts the signed-in
freelancer profile.

`GEMINI_API_KEY` selects the server-side Gemini provider. When it is absent,
the deterministic fallback provider keeps the UI and end-to-end demo usable.
Provider and validation errors are returned as visible form errors. The visual
UI retains the loading, warning, and empty-state language from the canonical
design specification.

The authentication extension is intentionally small: session cookies are
HttpOnly and role guards protect customer, freelancer, and admin actions. The
full marketplace features listed as non-MVP in `docs/DESIGN.txt` remain out of
scope.
