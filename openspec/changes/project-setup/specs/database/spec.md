## ADDED Requirements

### Requirement: Prisma is configured with a PostgreSQL provider
The project SHALL include a `prisma/schema.prisma` with `provider = "postgresql"` and the `DATABASE_URL` environment variable as the connection string.

#### Scenario: Prisma can connect to the database
- **WHEN** `DATABASE_URL` is set and `pnpm prisma migrate dev` is run
- **THEN** tables are created in the PostgreSQL database without errors

### Requirement: Better Auth base schema is defined in Prisma
The `prisma/schema.prisma` SHALL include the four tables required by Better Auth: `User`, `Session`, `Account`, and `Verification`, using the exact field names specified by Better Auth's Prisma adapter.

#### Scenario: Better Auth adapter resolves user sessions
- **WHEN** a user signs in
- **THEN** a `Session` row is created in the database linked to the correct `User` row

#### Scenario: Schema fields are not renamed
- **WHEN** a developer runs `pnpm prisma migrate dev` after modifying field names
- **THEN** Better Auth's adapter still reads/writes rows correctly (i.e., field names match the adapter contract)

### Requirement: Prisma client is a singleton in lib/db.ts
`lib/db.ts` SHALL export a single `PrismaClient` instance, reusing the global instance in development to prevent connection pool exhaustion under hot-reloading.

#### Scenario: Hot reload does not exhaust connections
- **WHEN** the Next.js dev server reloads due to a file change more than 10 times
- **THEN** no "too many connections" error appears in the console

### Requirement: Prisma generate runs after schema changes
The project SHALL document and enforce running `pnpm prisma generate` after any `schema.prisma` change (via README and package.json postinstall script).

#### Scenario: Prisma client types reflect schema
- **WHEN** a new model is added to `schema.prisma` and `pnpm prisma generate` is run
- **THEN** the model's TypeScript types are available via `import { PrismaClient } from '@prisma/client'`
