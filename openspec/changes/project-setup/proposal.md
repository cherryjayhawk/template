## Why

This is a greenfield project initialization. A structured, production-ready scaffold is needed so that every future feature starts from a consistent, well-wired foundation — avoiding the common pain of retrofitting auth, database plumbing, or email infrastructure mid-project.

## What Changes

- Initialize a Next.js 15 App Router project with TypeScript using PNPM
- Configure Tailwind CSS v4 and Shadcn UI (with Radix UI primitives)
- Add Motion for animations and Zustand for client-side state
- Set up Prisma ORM with a PostgreSQL database connection and a base schema
- Integrate Better Auth for authentication (sign-up, sign-in, session management, email verification)
- Wire Resend for transactional email delivery (verification, password reset)
- Configure React Hook Form + Zod for all form handling and input validation
- Establish the canonical directory structure (`app/`, `actions/`, `components/`, `lib/`, `hooks/`, `store/`, `prisma/`)
- Provide a `.env.example` with all required environment variable keys
- Set up Conventional Commits convention (documented in README)

## Capabilities

### New Capabilities

- `project-foundation`: Next.js + Tailwind CSS v4 + Shadcn UI base setup, directory structure, and tooling (PNPM, ESLint, TypeScript config)
- `database`: Prisma ORM + PostgreSQL wiring — `prisma/schema.prisma`, `lib/db.ts` singleton, and migration workflow
- `auth`: Better Auth integration — sign-up, sign-in, sign-out, session management, and email verification via Resend; includes `lib/auth.ts`, `lib/auth-client.ts`, and `app/(auth)/` routes
- `email`: Resend integration with React Email templates for verification and password-reset emails

### Modified Capabilities

*(none — this is a greenfield project)*

## Impact

- `package.json` / `pnpm-lock.yaml`: all new dependencies added
- `prisma/schema.prisma`: User, Session, Account, Verification tables (Better Auth base schema)
- `lib/` directory: `auth.ts`, `auth-client.ts`, `db.ts`, `utils.ts`, `validations/`
- `app/` directory: root layout, `(auth)/` group with login/register/verify-email pages
- `middleware.ts`: session-based route protection
- `.env.example`: all required keys documented

## Non-goals

- No application-specific business logic or domain models beyond auth
- No UI design system customization beyond Shadcn defaults
- No CI/CD pipeline setup in this change
- No production deployment configuration (Vercel, Docker, etc.)
