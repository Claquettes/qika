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

## Sentences

- Generated in the browser by `frontend/src/sentences/`: `lexicon.ts` (pinyin and HSK level), `bank.ts` (nouns with gender and classifier, verbs with the nouns they accept), `generate.ts` (structures, Chinese and French built together). Loaded on demand, no endpoint, nothing saved.
- To add a word: one line in `lexicon.ts`, one in `bank.ts`. The tests check that both agree.
- 我 and 你 have no known gender: structures that need a French agreement skip them.

## Voice

- `voice/`: a container that turns a text into a WAV file (Kokoro through sherpa-onnx, voice 57, chosen by ear by the owner). The model is downloaded at build time and pinned by its checksum. The image is Debian: the engine needs glibc.
- Never published: only the API reaches it, through `GET /speech` (signed-in accounts, Chinese only, 60 characters, 60 requests a minute). It speaks one text at a time, with a bounded queue and a bounded memory cache, and never logs a text.
- MeloTTS and Piper Chaowen were tried and dropped: single words were too faint or unclear.

## Data

- Locally, TypeORM `synchronize` follows the entities. In production only the migrations in `modules/database/migrations` run, at startup: every entity change needs one.
- The seed runs at every local start, only adds data and refuses production.
- Integration tests rebuild the schema: they only accept a database whose name ends in `_test`.

## Deployment

- `deploy.sh SITE [APP]` on the server: `.env` with generated secrets, database backup, containers, nginx of the host. App on `app.SITE` by default.
- Only `web` is published, on 127.0.0.1. The app and the API share one origin (`/api`), so there is no CORS in production.
- `TRUST_PROXY_HOPS` must match the number of proxies (3 with the Cloudflare proxy, 2 with DNS only; `deploy.sh` sets it), otherwise the rate limits see the wrong address.
- Production: `qika.ponton-mathi.eu` (promo) and `app.qika.ponton-mathi.eu` (app), DNS only, in `~/qika` on a server shared with other projects. That folder is a copy of the tracked files, not a git clone: `git pull` does not work there.

## Known pitfalls

- Sound goes through `services/speech.ts`. iOS only starts it inside a tap: load the clip beforehand with `prepareSpeech()`, and keep the single `<audio>` element, which stays allowed once a tap has started it. A sound refused outside a tap is played by the next one. The voice of the device is only a fallback: it can stay mute on iPhones without any error.
- The dev containers keep their own `node_modules`: after a dependency change, use `./start.sh`, which renews them.
- Major versions are held back on purpose (NestJS 11, TypeORM 0.3, TypeScript). PostgreSQL stays on 16: moving up needs a dump and restore.
