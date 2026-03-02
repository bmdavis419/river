## Cursor Cloud specific instructions

**River** is a TypeScript library for type-safe, resumable/durable streaming (primarily AI agent streams). It's a Turborepo + Bun workspaces monorepo.

### Structure

- `packages/core` — core streaming primitives (built with tsdown)
- `packages/adapter-sveltekit` — SvelteKit adapter (built with svelte-package)
- `packages/adapter-tanstack` — TanStack Start adapter (built with tsdown)
- `packages/provider-redis` — Redis provider for durable streams (built with tsdown)
- `apps/sv-sandbox` — SvelteKit demo app (port 5173)
- `apps/tan-sandbox` — TanStack Start demo app (port 3000)
- `apps/docs` — documentation site

### Key commands

See root `package.json` for all scripts. Most useful:

- `bun install` — install deps
- `bun run build:all` — build all packages (turborepo, required before dev servers work)
- `bun lint` — lint all packages (prettier-based for most, biome for tan-sandbox)
- `bun run check-types` — type check (turbo task, but individual packages use `bun run check`)

### Running dev servers

Library packages must be built before sandbox apps can run (`bun run build:all`).

- sv-sandbox: `cd apps/sv-sandbox && bun run dev` (port 5173)
- tan-sandbox: `cd apps/tan-sandbox && bun run dev` (port 3000)

### Non-obvious notes

- `REDIS_URL` env var is optional; without it the sv-sandbox's Redis-backed resume stream features won't work but the basic stream works fine.
- There is a pre-existing type error in `apps/sv-sandbox/src/lib/db/index.ts` related to `env.REDIS_URL` being possibly undefined — this is expected when Redis is not configured.
- There is a pre-existing lint (prettier formatting) issue in `packages/core/src/router.ts`.
- The `check-types` turbo task has no matching scripts in individual packages — use `bun run check` inside `apps/sv-sandbox` or `apps/tan-sandbox` for type checking those apps.
- The `.cursor/rules/global.mdc` specifies `bun check`, `bun format`, `bun lint` as the only project-specific commands allowed.
