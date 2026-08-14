# FitLance Run Guide

## Prerequisites

- Node.js 20 or newer.
- npm 10 or newer.
- A local PostgreSQL database or a verified hosted PostgreSQL database.
- A Gemini API key is optional. Leave `GEMINI_API_KEY` blank to use the
  deterministic fallback provider during local testing.

## First run

```text
copy .env.example .env
npm install
npx prisma generate
npx prisma db push --schema .\\prisma\\schema.prisma
npm run db:seed
npm run dev
```

Open `http://localhost:3000` after the development server starts.

`npx prisma db push` is authorized for the empty development database used by
this FitLance setup. Inspect the Prisma diff before applying it to any other
database, and use reviewed migrations for production.

## Deployment status

The previous Vercel production deployment at
<https://fitlance-sigma.vercel.app> was taken offline on 2026-08-14 by removing
its deployment. The `fitlance` project remains configured with the Next.js
framework preset, but its GitHub integration for
`https://github.com/ltrungg/GFT-TEST.git` is disconnected. Pushes to `main` no
longer trigger automatic deployments.

Older generated deployment URLs may still exist in Vercel. They were not
removed by this targeted shutdown; any authorized manual deployment must use
synthetic data until the exposed database and Gemini credentials are rotated.

## Environment

Set these variables in the ignored `.env` file:

- `DATABASE_URL`: pooled PostgreSQL connection used by Prisma Client.
- `DIRECT_URL`: direct PostgreSQL connection used for Prisma schema commands.
- `GEMINI_API_KEY`: optional server-side Gemini key.
- `GEMINI_MODEL`: optional model override; defaults to `gemini-flash-latest`.
- `NEXT_PUBLIC_APP_NAME`: browser-safe product name.

Never copy values from `info.txt` into source files or documentation. The
credential material in that file is considered exposed and must be rotated
before production use.

## Validation commands

```text
npm run typecheck
npm run test
npm run build
npx prisma validate --schema .\\prisma\\schema.prisma
```

Database commands require verified environment values and are available for
the current PostgreSQL-backed scaffold:

```text
npm run db:generate
npm run db:push
npm run db:seed
```

## Demo path

1. Sign in at `/login`.
2. Use the customer account to post a job and inspect ranked matches.
3. Use a freelancer account to upload a PDF CV or paste profile text.
4. Open a match detail page and generate the skill-gap roadmap.

Seeded account credentials are stored in the local file
`..\Account.txt` outside the repository and are never rendered by the web
application. Keep that file private and replace the synthetic accounts before
using real users or data.

## Runtime boundaries

- Gemini calls stay on the server and their JSON output is validated with Zod.
- If the key is absent, the fallback provider extracts the supported IT skill
  catalog and generates a deterministic roadmap.
- Scores, matched skills, missing skills, and reasons come from the code-based
  matcher, not from the language model.
- PDF uploads are limited to PDF files up to 5 MB and must contain readable
  text.
- The session token is stored in an HttpOnly cookie and only its hash is stored
  in the database.

## Security and deferred hardening

- Never commit `.env`, `info.txt`, API keys, database passwords, CV files, or
  raw uploaded documents.
- Raw CV text is persisted by the MVP and needs a retention/deletion policy.
- Production still needs credential rotation, rate limiting, CSRF review,
  registration/password reset, stronger provider retry handling, and reviewed
  Prisma migrations.
