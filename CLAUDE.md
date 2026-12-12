# SIlink Admin — instructions for working in this repo

React + TypeScript (Vite) web admin panel used by the SIlink team.

- Product and technical decisions: Confluence space **SIAKB** (SIlink Knowledge Base).
  Admin features: page "11. Admin Panel". Build/test guide: page "19. Local Build and Test Guide".
- Work items: Jira project **SIL**. One branch per ticket (`SIL-<n>-short-name`), merged by pull request.
- All API calls go through `src/api/client.ts`. Every rule is enforced by the API;
  hiding a button here is never the only protection.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Dev server | `npm run dev` (http://localhost:5173) |
| Tests | `npm test` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| Production build | `npm run build` (needs `VITE_API_BASE_URL`) |

## Environment

Copy `.env.example` to `.env.local`. `VITE_API_BASE_URL=http://localhost:5080` points at
the local SIlink API. The API allows this origin through CORS in its Development settings.

## Local check for SIL-13

Tests, typecheck, lint and build already pass. Still to confirm with the API running
(after SIL-11's first local build): `npm run dev`, open http://localhost:5173, and the
dashboard shows **API status: Connected (Healthy)**.

Jira ticket: "Verify admin panel against the local API" under epic SIL-1.

## Every later ticket

Before pushing: `npm run typecheck`, `npm run lint` and `npm test` must pass.
