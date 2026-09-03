# Drizzle ORM + Neon Resources

## Knowledge

- [Drizzle ORM: Get Started with Neon](https://orm.drizzle.team/docs/get-started/neon-new)
  Official quickstart: package install, `.env` / `DATABASE_URL` setup, `drizzle.config.ts`, connecting via `drizzle()` or the `neon()` client, and the push/generate/migrate workflow. Use for: any "how do I wire this up" question.
- [Drizzle ORM: Connect Neon](https://orm.drizzle.team/docs/connect-neon)
  Reference page for the Neon driver connection options (HTTP vs WebSocket). Use for: choosing single-query HTTP vs session/WebSocket connections.
- [Drizzle ORM: Drizzle with Neon Postgres (tutorial)](https://orm.drizzle.team/docs/tutorials/drizzle-with-neon)
  Longer walkthrough building a real schema and querying it. Use for: schema design lessons.
- [Drizzle ORM: Latest releases](https://orm.drizzle.team/docs/latest-releases)
  Tracks what changed in each version, including the 1.0 RC line this project is pinned to (`drizzle-orm@rc`, `drizzle-kit@rc`). Use for: understanding why we're on `@rc` and what's different from the stable v0.x docs found elsewhere online.
- [Drizzle ORM GitHub releases](https://github.com/drizzle-team/drizzle-orm/releases)
  Primary source for RC-specific breaking changes (e.g. reworked casing API, JIT row mappers). Use for: verifying anything that looks off relative to older tutorials/blog posts, which likely predate v1.0.
- [Neon docs: Serverless driver](https://neon.tech/docs/serverless/serverless-driver)
  `@neondatabase/serverless` package docs — how the HTTP/WebSocket driver works, why it exists (Neon Postgres over HTTP for serverless/edge runtimes like Next.js on Vercel). Use for: understanding why this app doesn't use `pg` directly.

## Gaps

- No resource yet on pgvector + Drizzle for the embeddings/chunks table (needed for the vector similarity search part of the mission) — search for this before the lesson that covers the chunks schema.
- No resource yet on Vercel Workflows (mentioned in `docs/product-list.md` for durable ingestion) — out of scope for the DB-focused lessons so far, but will need one when ingestion lessons start.

## Wisdom (Communities)

- [Drizzle Discord](https://driz.link/discord) — linked from the official docs footer; official support/community channel. Use for: RC-specific questions, edge cases the docs don't cover yet. Not yet confirmed with user whether they want to join — ask before recommending further.
