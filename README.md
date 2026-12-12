# SIlink Admin

Web admin panel for **SIlink**, used by the SIlink team to verify members, handle reports and appeals, manage master lists and settings, and send announcements.

- React + TypeScript
- Vite

Talks only to the SIlink API (`SIlink-API`).

## Running locally

```bash
npm install
cp .env.example .env.local   # set VITE_API_BASE_URL to your local API
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run the tests (Vitest + Testing Library) |
| `npm run typecheck` | Type-check the project |
| `npm run lint` | Lint with oxlint |
| `npm run build` | Production build (needs `VITE_API_BASE_URL` set) |

## Structure

| Folder | Purpose |
| --- | --- |
| `src/config` | Environment configuration (`env.ts`) |
| `src/api` | API client and one module per API area |
| `src/layout` | Page shell and navigation |
| `src/pages` | One component per screen |
| `src/test` | Test setup |

## Documentation

Product and technical decisions live in the Confluence space **SIAKB** (SIlink Knowledge Base). Work is tracked in the Jira project **SIL**.

## Branches

One branch per Jira ticket, named after the ticket, for example `SIL-13-admin-setup`, merged into `main` through a pull request.
