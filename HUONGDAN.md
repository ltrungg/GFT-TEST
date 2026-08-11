# FitLance Run Guide

## Prerequisites

- Node.js 20 or newer.
- npm 10 or newer.
- A local PostgreSQL database or a verified hosted PostgreSQL database for the
  persistence phase.
- A rotated Gemini API key for the AI integration phase.

## First run

```text
copy .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` after the development server starts.

## Validation commands

```text
npm run typecheck
npm run test
npm run build
```

Database commands require verified environment values and are available for
the current PostgreSQL-backed scaffold:

```text
npm run db:generate
npm run db:push
npm run db:seed
```

## Security rules

- Never commit `.env.local`, `info.txt`, API keys, database passwords, CV files,
  or raw uploaded documents.
- Rotate the credential material currently recorded in `info.txt` before any
  external API or database request.
- Keep Gemini calls on the server; never expose the API key in browser code.

## Demo path

The target demo is: enter a job, upload a CV PDF, review normalized data, see a
deterministic score with reasons, inspect skill gaps, and read the roadmap.
Authentication, chat, payments, crawling, and vector search are not required
for the first GFT submission.
