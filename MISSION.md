# Mission: Database layer for rag-video-search (Drizzle ORM + Neon Postgres)

## Why
I'm building rag-video-search, a Next.js app that ingests WDS videos/articles, chunks them, and stores vector embeddings for semantic search (see `docs/product-list.md`). I need to actually understand the database tooling I'm wiring up — Drizzle ORM, Neon serverless Postgres, migrations — well enough to design the schema, write queries, and run migrations myself, not just paste commands I don't understand.

## Success looks like
- Can explain what each installed package does (drizzle-orm, @neondatabase/serverless, drizzle-kit, dotenv, tsx) and why this app needs it
- Can design and write a Drizzle schema (content, chunks/embeddings, users, rate limits, search history) matching `docs/product-list.md`
- Can generate and run migrations against Neon confidently, and knows the difference between `push`, `generate`, and `migrate`
- Can write and reason about Drizzle queries, including vector similarity search for the embeddings table
- Can debug a broken connection/migration without guessing

## Constraints
- Learning happens alongside actually building the app — lessons should map directly onto real steps in this repo, not toy examples in a vacuum
- Keep lessons short; time is limited between building sessions

## Out of scope
- Deep Postgres internals / DBA-level tuning (only what's needed to operate this app)
- Other ORMs (Prisma, Kysely, etc.) — Drizzle is the chosen tool, not up for debate right now
- Vector DB alternatives (Pinecone, etc.) — Neon + pgvector is the chosen path per `docs/product-list.md`
