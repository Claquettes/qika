# Personal Chinese Revision App

Personal full-stack Chinese revision and flashcard app inspired by Anki + Duolingo.

## Stack

- Frontend: React + Vite + TypeScript + Tailwind
- Backend: NestJS + TypeScript + TypeORM
- Database: PostgreSQL
- Auth: JWT (single personal user account)
- Infra: Docker + Docker Compose

## Why PostgreSQL

PostgreSQL fits this project well because the data is relational and query-heavy:
words belong to categories, reviews generate daily stats, and dashboard/sorting queries benefit from structured tables and indexes.

## Features

- Email/password login for one personal account
- Chinese vocabulary CRUD (dictionary-like page)
- Search by Chinese characters, pinyin with tones, pinyin without tones, and English meaning
- Category CRUD with dependency checks
- Add word suggestions from seeded beginner Chinese dictionary
- Flashcard review modes:
  - Chinese -> English
  - English -> Chinese
  - Audio -> Meaning
  - Pinyin -> Chinese
- Review ratings: Again, Hard, Good, Easy
- Spaced-repetition style scheduling with difficulty-based intervals
- Points and streak tracking
- Dashboard + stats endpoints and pages
- Chinese pronunciation button using Web Speech API (`zh-CN`)

## Quick Start (Docker)

1. Copy environment variables:

```bash
cp .env.example .env
```

2. Start everything:

```bash
docker compose up --build
```

3. Open:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:3000](http://localhost:3000)
- Swagger docs: [http://localhost:3000/docs](http://localhost:3000/docs)
- Adminer: [http://localhost:8080](http://localhost:8080)

Default seeded login credentials:
- Email: `DEFAULT_USER_EMAIL` from `.env` (default: `user@example.com`)
- Password: `DEFAULT_USER_PASSWORD` from `.env` (default: `password123`)

## Project Structure

- `backend/` NestJS API
- `backend/src/modules/database/entities/*` data model
- `backend/src/scripts/seed.ts` default user/categories/starter vocabulary
- `frontend/` React app with protected routes and pages
- `docker-compose.yml` full local stack

## API Overview

- `POST /auth/login`
- `GET /users/me`
- `GET/POST/PATCH/DELETE /categories`
- `GET/POST/PATCH/DELETE /vocabulary`
- `GET /chinese-dictionary/suggest?query=...`
- `GET /review/session?mode=CHINESE_TO_ENGLISH`
- `POST /review/submit`
- `GET /stats/dashboard`
- `GET /stats/overview`

## Env Vars

Root `.env`:

- `JWT_SECRET`
- `DEFAULT_USER_EMAIL`
- `DEFAULT_USER_PASSWORD`

Backend runtime:
- `DATABASE_URL` is set from compose to point at postgres container.

## Testing

### Test Stack

- Backend: Jest + ts-jest + Supertest
- Frontend: Jest + React Testing Library + user-event
- Database integration tests: PostgreSQL test DB (running in Docker)

### Run tests (root)

```bash
npm run test
```

### Backend tests

Run unit tests:

```bash
npm run test:backend:unit
```

Run integration/API tests:

```bash
npm run test:backend:integration
```

Integration tests require PostgreSQL available on:
`postgresql://postgres:postgres@localhost:5432/chinois`

If needed, start DB first:

```bash
docker compose up -d db
```

### Frontend tests

```bash
npm run test:frontend
```

### Coverage

```bash
npm run test:coverage
```

### Docker test commands

```bash
docker compose run --rm backend npm run test
docker compose run --rm backend npm run test:integration
docker compose run --rm frontend npm run test
```

### How test database works

- Integration tests bootstrap the full Nest app.
- They connect to PostgreSQL using `DATABASE_URL` (or `TEST_DATABASE_URL` if provided).
- Tests call `dataSource.synchronize(true)` once at startup to reset schema.
- Seed test user is inserted in test setup and each suite is deterministic.

### Frontend API mocking

- Frontend tests mock the shared `api` client (`src/services/api.ts`) with Jest.
- Component/page tests control API responses in each test file via `mockResolvedValue` / `mockRejectedValue`.
- This keeps tests deterministic and independent from real backend services.

## Future Improvements

- Add persistent dictionary table and dedicated module for external dictionary API integration
- Better review queue balancing across modes
- Rich charts and heatmap calendar for long-term progress
- Add audio URL ingestion and caching alongside browser TTS fallback
- Add frontend state/query library for caching and optimistic updates
