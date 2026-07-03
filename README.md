# Serva

A multi-tenant task board built with Next.js. Users sign in to their workspace (tenant) and manage work on a simple **Todo / Doing / Done** board. All data is scoped and isolated per tenant — signing into a different workspace shows a completely separate board.

This is the frontend. It talks to a separate NestJS + Prisma API that resolves each tenant to its own database.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Demo Accounts](#demo-accounts)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Architecture](#architecture)

## Features

- **Workspace-based login** — the workspace slug identifies the tenant and is resolved by the backend at sign-in.
- **Tenant-scoped board** — Todo / Doing / Done columns, with the current tenant's name shown in the header.
- **Drag and drop** — move cards between columns with smooth animations, applied optimistically so the UI never waits on the network.
- **Full task CRUD** — quick-add, move (drag or menu), and delete.
- **Resilient auth** — JWT access/refresh with automatic, single-flight token refresh on `401`.
- **Route protection** — handled in middleware, with a client-side guard for hydration and session expiry.
- **Light / dark theme**, toast notifications, and schema-validated forms.

## Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Radix primitives) |
| Server state | TanStack Query v5 |
| Client state | Zustand v5 (persisted) |
| Validation | Zod v4 |
| Forms | React Hook Form + `@hookform/resolvers` |
| Drag & drop | dnd-kit |
| Animation | Motion (Framer Motion) |
| Misc | next-themes, sonner, lucide-react |

## Prerequisites

- **Node.js 20+** and npm
- The **backend API running on `http://localhost:3001`**. The frontend cannot log in or load tasks without it. Start the NestJS service (with its database seeded) before running the app.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local

# 3. Start the dev server (make sure the backend is running first)
npm run dev
```

The app runs at **http://localhost:3333**.

The defaults in `.env.example` already point at a locally running backend, so no changes are needed for local development.

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | `http://localhost:3001/api/v1` | Base URL of the backend API, including the `/api/v1` prefix. |
| `NEXT_PUBLIC_APP_URL` | No | `http://localhost:3333` | The app's own public URL. |

Copy `.env.example` to `.env.local` and adjust if your backend runs elsewhere. `.env.local` is git-ignored and should never be committed.

## Demo Accounts

The seeded backend ships with two isolated tenants. Sign in with the **workspace** slug plus the matching credentials — or use the one-click fill buttons on the login screen.

| Workspace | Email | Password | Tenant |
| --- | --- | --- | --- |
| `acme` | `user@acme.com` | `Password123!` | Acme Inc |
| `globex` | `user@globex.com` | `Password123!` | Globex Corp |

To see tenant isolation in action, sign in as one workspace, note the tasks, then sign out and sign in as the other — the boards are entirely separate.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server on port 3333 (Turbopack). |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build on port 3333. |
| `npm run lint` | Run ESLint. |

## Project Structure

The codebase follows a **feature-based architecture**: each feature is a self-contained module, and cross-cutting concerns live in shared layers.

```
src/
├── app/                  # Next.js App Router (routes, layouts, global styles)
│   ├── (app)/            # Authenticated area (guarded)
│   │   ├── board/        # Task board page
│   │   └── layout.tsx    # Auth boundary + app header
│   ├── login/            # Login page
│   ├── layout.tsx        # Root layout + providers
│   └── globals.css       # Tailwind + design tokens
├── features/             # Self-contained feature modules
│   ├── auth/             # Login, session store, route guard
│   └── tasks/            # Board, columns, cards, mutations
│       ├── api/          # Requests, query keys, optimistic updates
│       ├── components/   # Board UI
│       ├── hooks/        # Feature hooks
│       ├── config.ts     # Column definitions
│       └── schemas.ts    # Zod schemas
├── components/           # Shared UI
│   ├── ui/               # shadcn/ui primitives
│   ├── common/           # LoadingButton, EmptyState, ...
│   ├── form/             # TextField, FormError
│   └── layout/           # AppHeader
├── hooks/                # Shared hooks (e.g. useZodForm)
├── lib/                  # Framework-agnostic core
│   ├── api-client.ts     # Fetch wrapper: envelope, auth, refresh
│   ├── session.ts        # Decoupling seam between auth and transport
│   ├── query-client.ts   # TanStack Query configuration
│   ├── validation.ts     # Shared Zod primitives
│   └── ...
├── providers/            # App-wide React providers
├── config/               # Site configuration
└── middleware.ts         # Route protection
```

Each feature exposes a public API through an `index.ts` barrel, so the rest of the app imports from `@/features/tasks` rather than reaching into internal files.

## Architecture

### Multi-tenancy

At login, the user enters a **workspace** (tenant slug), which is sent to the backend as an `X-Tenant-Id` header. The backend resolves the tenant to its own database, authenticates the user, and returns a JWT plus the tenant's details. Every subsequent request is authorized with the bearer token, and the backend keeps all data scoped to that tenant. The query cache is cleared on login and logout, so data can never leak across tenants when switching accounts.

### Authentication & session

Tokens and the current user/tenant live in a persisted Zustand store. The API client never imports the auth feature directly — instead it depends on a small **session seam** (`lib/session.ts`) that the store wires up at startup. This keeps the transport layer decoupled and lets it refresh tokens on demand. On a `401`, the client performs a single-flight token refresh (concurrent requests share one refresh) and retries once; if that fails, the session is cleared.

### Routing

`middleware.ts` gates routes for fast redirects using an auth cookie that mirrors the token's presence. On the client, an `AuthBoundary` handles the hydration gap and reacts to session expiry. The backend's JWT remains the real security boundary — the cookie is only a UX signal for routing.

### Data & optimistic updates

Server state is managed by TanStack Query. Task create, update, and delete are **optimistic**: the board updates instantly, snapshots the cache for rollback on error, and re-syncs with the server once the request settles. This is what makes drag and drop feel immediate.

### Forms, validation & UI

Forms use React Hook Form with a `useZodForm` helper that derives types straight from the Zod schema. Shared validation primitives keep field rules consistent. The UI is built on Tailwind CSS v4 and shadcn/ui with centralized design tokens, and supports light and dark themes via next-themes.
