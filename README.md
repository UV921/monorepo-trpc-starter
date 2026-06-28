# Mcaly Monorepo

A starter monorepo with end-to-end type-safe APIs using [tRPC](https://trpc.io), [Turborepo](https://turbo.build), and [pnpm workspaces](https://pnpm.io/workspaces).

## Tech stack

| Layer | Tools |
| --- | --- |
| Monorepo | pnpm workspaces, Turborepo |
| Frontend | Next.js 16, React 19, Tailwind CSS |
| Backend | Express, tRPC server |
| Shared | tRPC router, Zod schemas |
| Data fetching | TanStack React Query + tRPC React |

## Project structure

```
.
├── apps/
│   ├── api/          # Express server — exposes tRPC at /trpc
│   └── web/          # Next.js app — tRPC client + React Query
├── packages/
│   ├── trpc/         # Shared router, procedures, AppRouter type
│   └── utils/        # Shared Zod schemas and utilities
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

## Architecture

The API contract lives in one place (`packages/trpc`). Both the server and the client import from it, so procedure inputs, outputs, and errors stay in sync without code generation.

```mermaid
flowchart LR
  subgraph web [apps/web]
    UI[React components]
    Client[tRPC + React Query client]
  end

  subgraph api [apps/api]
    Express[Express server]
    Middleware[tRPC middleware]
  end

  subgraph shared [packages]
    Router[@mcaly/trpc router]
    Utils[@mcaly/utils schemas]
  end

  UI --> Client
  Client -->|HTTP /trpc| Middleware
  Middleware --> Router
  Express --> Middleware
  Router --> Utils
```

**Request flow**

1. A React component calls `trpc.<procedure>.useQuery()` or `useMutation()`.
2. The tRPC client sends a request to `http://localhost:3001/trpc`.
3. Express forwards it to the shared `appRouter` in `@mcaly/trpc`.
4. The response is typed on the client via `AppRouter`.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+

### Install

```bash
pnpm install
```

### Development

Run all apps in parallel:

```bash
pnpm dev
```

Or run individually:

```bash
pnpm --filter web dev    # http://localhost:3000
pnpm --filter @mcaly/api dev   # http://localhost:3001
```

### Build

```bash
pnpm build
```

## Workspace packages

### `@mcaly/trpc`

Defines the tRPC router and exports the `AppRouter` type used by the web client.

```ts
// packages/trpc/src/router.ts
export const appRouter = router({
  health: publicProcedure.query(() => ({
    message: "hello from trpc",
  })),
});

export type AppRouter = typeof appRouter;
```

### `@mcaly/utils`

Shared validation schemas and types (Zod). Import these in tRPC procedures for input validation.

```ts
import { CreateUserSchema } from "@mcaly/utils";
```

### `web`

Next.js frontend. tRPC is configured in `apps/web/trpc/`:

- `trpc.ts` — typed React hooks via `createTRPCReact<AppRouter>()`
- `providers.tsx` — React Query + tRPC provider (wrapped in `app/layout.tsx`)

Example usage:

```tsx
"use client";

import { trpc } from "@/trpc/trpc";

export default function Health() {
  const { data } = trpc.health.useQuery();
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

Visit [http://localhost:3000/health](http://localhost:3000/health) to see this in action.

### `@mcaly/api`

Express server that mounts the shared router:

```ts
app.use(
  "/trpc",
  createExpressMiddleware({ router: appRouter })
);
```

## Adding a new procedure

1. **Define the procedure** in `packages/trpc/src/router.ts`:

   ```ts
   export const appRouter = router({
     health: publicProcedure.query(() => ({ message: "ok" })),

     greet: publicProcedure
       .input(z.object({ name: z.string() }))
       .query(({ input }) => ({ message: `Hello, ${input.name}` })),
   });
   ```

2. **Use it on the client** — types update automatically:

   ```tsx
   const { data } = trpc.greet.useQuery({ name: "world" });
   ```

3. **Restart dev servers** if you add new packages or change exports.

No OpenAPI spec or client codegen required — TypeScript infers everything from `AppRouter`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start all apps in dev mode (via Turbo) |
| `pnpm build` | Build all packages and apps |
| `pnpm --filter web dev` | Start Next.js only |
| `pnpm --filter @mcaly/api dev` | Start API only |

## Environment

The web app expects the API at `http://localhost:3001/trpc` (see `apps/web/trpc/providers.tsx`). For other environments, update that URL or move it to an env variable such as `NEXT_PUBLIC_API_URL`.

## License

ISC
