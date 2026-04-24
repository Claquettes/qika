# CLAUDE.md

## Project Overview

Personal full-stack Chinese revision web app, now oriented around:

- French-first language learning flow
- spaced-repetition flashcards
- dictionary/vocabulary management
- gamification with casino chips and virtual dollars

The app is monorepo-style with separate `backend` and `frontend` apps, orchestrated by Docker Compose.

## Tech Stack

- Frontend: React + Vite + TypeScript + React Router + Tailwind-style utility classes
- Backend: NestJS + TypeScript + TypeORM
- Database: PostgreSQL
- Auth: JWT (single personal account)
- Testing:
  - Backend: Jest + ts-jest + Supertest
  - Frontend: Jest + React Testing Library
- Runtime: Docker / Docker Compose

## Repository Structure

- `backend/`: NestJS API
- `frontend/`: React app
- `docker-compose.yml`: local stack (db, backend, frontend, optional adminer)
- `project.sh`: root launcher script (`start`, `stop`, `test`)
- `package.json` (root): monorepo test scripts

## Product Model

### Learning

Primary use-case: revise Chinese vocabulary using multiple directions:

- French -> Chinese (default training direction)
- Chinese -> French
- English -> Chinese
- Chinese -> English
- Audio -> Meaning

Review uses ratings (`AGAIN`, `HARD`, `GOOD`, `EASY`) to update:

- next review time
- difficulty score
- seen/correct/wrong counters
- streak and points

### Gamification

Two virtual currencies:

- `chipsBalance`: earned through review answers
- `dollarsBalance`: won/lost through casino games

Casino games currently implemented server-side:

- Roulette
- Blackjack
- Plinko
- Slots

Every economic action is tracked via `casino_transactions`.

## Backend Architecture

### Core Modules

- `AuthModule`: login + JWT strategy/guard
- `UsersModule`: profile/current user summary
- `CategoriesModule`: category CRUD (+ dependency checks)
- `VocabularyModule`: word CRUD + search/filter/sort
- `ChineseDictionaryModule`: local dictionary suggestion/normalization
- `ReviewModule`: due session + answer submission + SRS updates
- `StatsModule`: dashboard + extended stats
- `CasinoModule`: wallet, play endpoints, transaction history

### Main Entities (TypeORM)

- `User`
- `Category`
- `VocabularyWord`
- `ReviewEvent`
- `DailyStat`
- `CasinoTransaction`

### API Highlights

- Auth:
  - `POST /auth/login`
- User:
  - `GET /users/me`
- Dictionary/Vocabulary:
  - `GET /chinese-dictionary/suggest`
  - `GET/POST/PATCH/DELETE /vocabulary`
  - `GET/POST/PATCH/DELETE /categories`
- Review:
  - `GET /review/session`
  - `POST /review/submit`
- Casino:
  - `GET /casino/wallet`
  - `GET /casino/transactions`
  - `POST /casino/play`
- Stats:
  - `GET /stats/dashboard`
  - `GET /stats/overview`

## Frontend Architecture

### Routing

Protected app routes include:

- `/welcome` (training-first entry)
- `/review`
- `/dashboard`
- `/dictionary`
- `/words/new`
- `/words/:id/edit`
- `/categories`
- `/casino`
- `/casino/roulette`
- `/casino/blackjack`
- `/casino/plinko`
- `/casino/slots`
- `/stats`

### Key Pages/Components

- `WelcomePage`: directs users to training first, then casino
- `ReviewPage`: multi-direction flashcard session
- `AddWordPage`: practical input flow (French/Chinese/plain pinyin)
- `CasinoHubPage`: wallet + recent activity
- `CasinoGamePage`: reusable game play UI
- `DashboardPage` / `StatsPage`: learning + economy metrics

## Data/Flow Summary

1. User reviews cards -> gets points and chips.
2. Chips can be bet in casino games.
3. Casino outcomes settle in dollars.
4. Stats aggregate both learning and casino activity.

## Local Run

### Preferred helper

- `./project.sh start`
- `./project.sh stop`
- `./project.sh test`

### Manual Docker

- `docker compose up --build`
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`
- Swagger: `http://localhost:3000/docs`

## Environment

Root `.env` typically includes:

- `JWT_SECRET`
- `DEFAULT_USER_EMAIL`
- `DEFAULT_USER_PASSWORD`

Database URL is provided via compose to backend.

## Testing

### Root

- `npm run test`
- `npm run test:coverage`

### Backend

- Unit: `npm --prefix backend run test:unit`
- Integration: `npm --prefix backend run test:integration`

### Frontend

- `npm --prefix frontend run test`

## Current Assumptions / Constraints

- Single-user personal app
- Virtual currencies only (no real money/payment flows)
- TypeORM currently uses `synchronize: true` for schema sync
- Dictionary uses local seeded data and simple matching logic

## Suggested Next Improvements

- Replace `synchronize: true` with real migrations
- Expand dictionary corpus and ranking relevance
- Improve UX polish for casino visuals/animations
- Add richer stats charts (time-series)
- Add anti-abuse balancing/tuning for casino payout rates
