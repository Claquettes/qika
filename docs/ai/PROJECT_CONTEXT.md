# Project Context

Durable knowledge only. No secrets, temporary notes or personal data.

## Overview

Qika (七卡) is a Chinese vocabulary app: HSK lists, personal words, spaced repetition. French interface, English available. Code and commits are in English, client text in French.

## Architecture

- `backend/`: NestJS, TypeORM, PostgreSQL. `app.setup.ts` holds the HTTP settings shared by the server and the integration tests.
- `frontend/`: React, Vite, React Query, React Router. No CSS framework: every style and token is in `src/index.css`.
- `frontend/promo/`: static promo page, served by the same nginx container as the app, on another host name.

## Conventions

- Every word, category, review and statistic belongs to one account. A query always filters on `userId`; a foreign id answers 404.
- Interface texts go through `t()` with the French text as key (`src/i18n/en.ts`). Call it while rendering, never in a module constant.
- The theme is `data-theme` on `<html>`, set by `public/theme.js` before the first paint, then by `src/store/settings.ts`. Keep both in step.
- HSK lists follow HSK 2.0 (2012, six levels). `hsk.spec.ts` checks their size.
- Regression and security tests carry `@nr`.

## Data

- Locally, TypeORM `synchronize` follows the entities. In production only the migrations in `modules/database/migrations` run, at startup: every entity change needs one.
- The seed runs at every local start, only adds data and refuses production.
- Integration tests rebuild the schema: they only accept a database whose name ends in `_test`.

## Deployment

- `deploy.sh SITE [APP]` on the server: `.env` with generated secrets, database backup, containers, nginx of the host. App on `app.SITE` by default.
- Only `web` is published, on 127.0.0.1. The app and the API share one origin (`/api`), so there is no CORS in production.
- `TRUST_PROXY_HOPS` must match the number of proxies (3 with Cloudflare), otherwise the rate limits see the wrong address.

## Known pitfalls

- The dev containers keep their own `node_modules`: after a dependency change, use `./start.sh`, which renews them.
- Major versions are held back on purpose (NestJS 11, TypeORM 0.3, TypeScript). PostgreSQL stays on 16: moving up needs a dump and restore.
