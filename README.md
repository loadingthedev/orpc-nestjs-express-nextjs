# orpc-node

This project was created with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), a modern TypeScript stack that combines Next.js, Express, ORPC, and more.

## Features

- **TypeScript** - For type safety and improved developer experience
- **Next.js** - Full-stack React framework
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **shadcn/ui** - Reusable UI components
- **Express** - Fast, unopinionated web framework
- **NestJS** - Progressive Node.js framework for building scalable server-side applications
- **oRPC** - End-to-end type-safe APIs with OpenAPI integration
- **Node.js** - Runtime environment
- **Mongoose** - TypeScript-first ORM
- **MongoDB** - Database engine
- **Authentication** - Email & password authentication with Better Auth
- **PWA** - Progressive Web App support
- **Turborepo** - Optimized monorepo build system
- **Shared Contracts** - Type-safe API contracts shared across applications

## Getting Started

First, install the dependencies:

```bash
pnpm install
```

## Database Setup

This project uses MongoDB with Mongoose.

1. Make sure you have MongoDB set up.
2. Update your `apps/server/.env` file with your MongoDB connection URI.

3. Apply the schema to your database:

```bash
pnpm db:push
```

Then, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the web application.
The Express API is running at [http://localhost:3000](http://localhost:3000).
The NestJS API is running at [http://localhost:3002](http://localhost:3002).

## Project Structure

```
orpc-node/
├── apps/
│   ├── web/              # Frontend application (Next.js)
│   ├── server/           # Backend API (Express, ORPC)
│   └── nestjs-orpc/      # Backend API (NestJS, ORPC)
└── packages/
    └── contracts/        # Shared API contracts and types
```

## Available Scripts

- `pnpm dev`: Start all applications in development mode
- `pnpm build`: Build all applications
- `pnpm dev:web`: Start only the web application
- `pnpm dev:server`: Start only the Express server
- `pnpm dev:nestjs`: Start only the NestJS server
- `pnpm check-types`: Check TypeScript types across all apps
- `pnpm db:push`: Push schema changes to database
- `pnpm db:studio`: Open database studio UI
- `cd apps/web && pnpm generate-pwa-assets`: Generate PWA assets
