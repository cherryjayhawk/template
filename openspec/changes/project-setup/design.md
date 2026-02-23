## Context

This is a fresh Next.js project with no existing code. The goal is to wire up every layer of the stack (framework, database, auth, email) so that future feature work starts from a known-good, fully integrated baseline — not a partially configured scaffold.

The key integration challenge is **Better Auth + Prisma + Resend**: these three systems must be co-configured before any feature work begins because auth depends on a Prisma-managed schema, and email verification depends on Resend being wired into Better Auth's plugin system.

## Goals / Non-Goals

**Goals:**
- Deliver a runnable Next.js app with all stack layers wired and verified end-to-end
- Establish canonical file locations for every shared concern (db client, auth config, utils)
- Wire email verification as part of the auth setup (not deferred)
- Provide `.env.example` so any developer can onboard without guessing required vars

**Non-Goals:**
- Application-specific business logic or domain models
- Shadcn UI theme customization beyond base defaults
- CI/CD, Docker, or production deployment setup
- Dashboard or protected-route UI beyond a minimal placeholder

## Decisions

### Next.js App Router (not Pages Router)
Server Actions are only available in the App Router. Since server actions are the project's primary data-mutation mechanism, Pages Router is not an option.
_Alternative considered_: Pages Router + tRPC — rejected because it adds indirection and the team prefers the ergonomics of server actions.

### Better Auth over NextAuth / Lucia
Better Auth ships with a Prisma adapter, a Resend email plugin, and email verification out-of-the-box — removing the need for manual token tables or custom email hooks.
_Alternative considered_: NextAuth v5 — rejected because its email verification story requires custom adapter work; Lucia — rejected because it's lower-level and requires building more plumbing manually.

### Prisma ORM (not Drizzle)
Prisma's schema-first approach, strong TypeScript codegen, and rich migration tooling make it a better fit for schema-driven teams. Drizzle would be preferred if raw performance at scale were the primary concern — it is not for this template.

### Tailwind CSS v4 (not v3)
v4 ships with a CSS-first config (`@theme` in `globals.css`) and removes `tailwind.config.js`. Shadcn UI has v4-compatible versions of all components. The project targets v4 from day one to avoid a migration later.
_Risk_: v4 is newer; some community plugins may not yet support it. Mitigation: limit third-party Tailwind plugins to core ones.

### Resend + React Email for transactional emails
Resend's API is simple, React Email provides type-safe HTML email templates, and Better Auth has a first-class Resend plugin. This avoids writing raw SMTP config.

### Server Actions as primary mutation path
All data mutations go through `actions/` (Next.js Server Actions) unless a webhook, streaming response, or third-party OAuth callback is involved. This keeps the payload layer thin and collocated with the server.

## Risks / Trade-offs

- **Better Auth schema migration**: Better Auth generates its own Prisma models (`User`, `Session`, `Account`, `Verification`). These must not be renamed or removed. → Mitigation: document in README and add a comment in `schema.prisma`.
- **Tailwind CSS v4 Shadcn compatibility**: Not all Shadcn community components have been updated for v4 yet. → Mitigation: only install Shadcn components on-demand; document the `shadcn add` workflow.
- **`pnpm` workspace hoisting**: Some packages may have peer dependency issues under pnpm's strict hoisting. → Mitigation: add `.npmrc` with `public-hoist-pattern[]=*` for mismatched peers if needed.
- **Resend free tier limits**: 100 emails/day on the free tier. → Mitigation: not relevant at dev time; document in README for production setup.

## Migration Plan

This is a greenfield project — no migration from an existing system. Deployment sequence:

1. Clone repo, run `pnpm install`
2. Copy `.env.example` → `.env.local`, fill in values
3. Run `pnpm prisma migrate dev --name init` to create tables
4. Run `pnpm dev` and verify auth pages load and email verification flow works end-to-end

Rollback: N/A (no existing system).

## Open Questions

- Should the base Shadcn theme use a neutral palette or a branded colour? → Default to neutral; override in a future change.
- Should `app/(dashboard)/` include a real dashboard page or just a redirect placeholder? → Placeholder redirect to avoid scope creep.
