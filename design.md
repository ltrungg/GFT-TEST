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
| `/jobs/create` | Job input form with mock AI analysis state |
| `/freelancers` | Freelancer directory with profile and fit cards |
| `/freelancers/create` | CV upload/paste form with mock profile analysis |
| `/how-it-works` | Explainable matching workflow and score boundary |
| `/jobs/[jobId]/matches` | Ranked freelancers for a job |
| `/matches/[matchId]` | Score breakdown, skill gap, and roadmap |

## Interaction boundary

The create pages currently demonstrate the intended loading/result states with
local mock data. They do not send form values to Gemini or persist records yet.
The visual UI must remain useful when those provider calls fail or return
incomplete data.
