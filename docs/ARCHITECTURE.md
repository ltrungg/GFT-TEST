# FitLance Architecture

Status: Initial implementation baseline. The application scaffold and route
sample UI exist; AI, PDF, persistence, and full matching workflows are not
complete yet.

## Product boundary

FitLance connects a customer job to a freelancer profile. The first release
optimizes for one explainable end-to-end demonstration rather than a complete
marketplace.

## Runtime layers

```text
src/app                 Web shell, pages, and HTTP routes
src/components          Shared header, footer, and match preview UI
src/features            Domain models grouped by business capability
src/lib/ai              Provider boundary and structured AI contracts
src/lib/matching        Deterministic scoring and skill normalization
prisma                  Persistence schema and database lifecycle
data/seed               Synthetic fixtures for local demonstrations
docs                    Human-facing architecture and delivery documents
design.md               Implemented route map and visual design notes
```

Implemented UI routes:

- `/`
- `/jobs`
- `/jobs/create`
- `/freelancers`
- `/freelancers/create`
- `/how-it-works`
- `/jobs/[jobId]/matches`
- `/matches/[matchId]`

The create pages currently use mock analysis states. The matching pages use
synthetic fixtures and demonstrate score breakdown, explanations, missing
skills, and a four-week roadmap.

## Data flow

```text
Customer job text
       |
       v
Job extraction adapter -> Job contract validation -> Job record
       |
       +-----------------------------------+
                                           |
Freelancer PDF -> text extraction -> Freelancer contract validation
                                           |
                                           v
                                  deterministic matcher
                                    |              |
                                    v              v
                             MatchResult       skill gap
                                                   |
                                                   v
                                            roadmap adapter
```

## Component responsibilities

### Web layer: `src/app`

Owns routing, forms, upload progress, result presentation, and user-visible
errors. It must not contain Gemini credentials or own scoring rules.

### Domain features: `src/features`

Own stable business types for jobs, freelancers, matches, roadmaps, and shared
skill/experience concepts. These types should not depend on a specific AI
provider or database client.

### AI boundary: `src/lib/ai`

Owns prompt adapters and schema validation. Gemini is allowed to normalize
unstructured text and draft a roadmap. Invalid output must fail validation or
follow an explicit repair path.

### Matching boundary: `src/lib/matching`

Owns skill aliases, score weights, evidence rules, score calculation, and
human-readable reasons. For the same normalized inputs, the output must be
reproducible.

### Persistence boundary: `prisma`

Stores raw source references, normalized job/freelancer JSON, match results, and
roadmaps. Raw CV text should have a retention policy before production use.

## Initial API shape

The first implementation should expose these server-side operations:

| Operation | Responsibility |
| --- | --- |
| `POST /api/jobs/normalize` | Convert job text into validated Job JSON |
| `POST /api/freelancers/parse` | Extract and normalize a CV PDF |
| `POST /api/matches` | Calculate a deterministic match result |
| `POST /api/roadmaps` | Generate a roadmap from stored skill gaps |
| `GET /api/health` | Confirm the web process is running |

Only `GET /api/health` is scaffolded at this stage.

## Initial non-goals

- Full authentication and authorization.
- Messaging or contract/payment workflows.
- Portfolio crawling.
- Embeddings/vector search.
- Multi-tenant billing or analytics.
