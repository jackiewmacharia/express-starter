# Express + TypeScript Starter

Express starter.

## Setup
pnpm install

Server on http://localhost:3000 (override with PORT).

## Scripts
- pnpm dev
- pnpm build
- pnpm start
- pnpm lint
- pnpm lint:fix
- pnpm test
- pnpm test:e2e

## Routes
- `GET /` `{ "message": "Hello, World!" }`
- `GET /health` `{ "status": "ok", "uptime": <seconds>, "timestamp": "<ISO date>" }`

## Errors
Endpoints go through a single global error-handling middleware (`src/common/filters/all-exceptions.filter.ts`) to normalize responses.

```json
{
  "statusCode": 404,
  "timestamp": "2026-08-07T12:00:00.000Z",
  "path": "/unknown",
  "message": "Cannot GET /unknown"
}
```
