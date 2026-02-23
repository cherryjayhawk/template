## 1. Project Initialization

- [x] 1.1 Initialize Next.js 15 App Router project with TypeScript using `pnpm create next-app@latest`
- [x] 1.2 Add `.npmrc` with `public-hoist-pattern[]=*` for pnpm peer dependency compatibility
- [x] 1.3 Initialize Shadcn UI with `pnpm dlx shadcn init` (select neutral color, CSS variables on)
- [x] 1.4 Install Motion: `pnpm add motion`
- [x] 1.5 Install Zustand: `pnpm add zustand`
- [x] 1.6 Create canonical empty directories with `.gitkeep`: `actions/`, `hooks/`, `store/`, `lib/validations/`, `components/`
- [x] 1.7 Create `.env.example` with all required keys: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NEXT_PUBLIC_APP_URL`

## 2. Tailwind CSS v4 Configuration

- [x] 2.1 Verify Tailwind CSS v4 is installed (comes with `create-next-app` if selected, or install `tailwindcss@next`)
- [x] 2.2 Move any Tailwind config into `app/globals.css` using `@theme` directive (remove `tailwind.config.js` if present)
- [x] 2.3 Confirm Shadcn CSS variables are defined in `globals.css` under `:root` and `.dark`

## 3. Database Layer

- [x] 3.1 Install Prisma: `pnpm add -D prisma` and `pnpm add @prisma/client`
- [x] 3.2 Initialize Prisma: `pnpm prisma init` (sets up `prisma/schema.prisma` and `.env`)
- [x] 3.3 Set `provider = "postgresql"` in `prisma/schema.prisma`
- [x] 3.4 Add Better Auth base models to `prisma/schema.prisma`: `User`, `Session`, `Account`, `Verification` (exact field names per Better Auth Prisma adapter docs)
- [x] 3.5 Create `lib/db.ts` with the Prisma client singleton pattern (global instance reuse in dev)
- [x] 3.6 Add `postinstall` script to `package.json`: `"postinstall": "prisma generate"`
- [x] 3.7 Run `pnpm prisma migrate dev --name init` to create the initial migration

## 4. Email Setup (Resend + React Email)

- [x] 4.1 Install Resend and React Email: `pnpm add resend @react-email/components react-email`
- [x] 4.2 Create `lib/email.ts` exporting a configured `Resend` client using `RESEND_API_KEY`
- [x] 4.3 Create `emails/verify-email.tsx` — React Email template accepting `{ verificationUrl, userName }` with a verification button
- [x] 4.4 Create `emails/reset-password.tsx` — React Email template accepting `{ resetUrl, userName }` with a reset button
- [x] 4.5 Add `RESEND_FROM_EMAIL` env var usage in `lib/email.ts` with fallback to `noreply@resend.dev`

## 5. Authentication (Better Auth)

- [x] 5.1 Install Better Auth and adapter: `pnpm add better-auth @better-auth/prisma`
- [x] 5.2 Create `lib/auth.ts` — Better Auth server instance with Prisma adapter, `emailAndPassword` provider (`requireEmailVerification: true`), and Resend email plugin using the `verify-email` template
- [x] 5.3 Create `lib/auth-client.ts` — Better Auth browser client matching the server config
- [x] 5.4 Create `app/api/auth/[...all]/route.ts` — export `GET` and `POST` handlers delegating to the Better Auth handler
- [x] 5.5 Create `lib/validations/auth.ts` — Zod schemas for sign-up (`email`, `password` ≥8 chars, `confirmPassword`), sign-in (`email`, `password`), and resend-verification (`email`)

## 6. Auth UI Pages

- [x] 6.1 Install Shadcn form components: `pnpm dlx shadcn add form input button label card`
- [x] 6.2 Create `app/(auth)/layout.tsx` — centered layout wrapper for auth pages
- [x] 6.3 Create `app/(auth)/register/page.tsx` — sign-up form using RHF + Zod + Shadcn `<Form>`; on success redirect to `/register/check-email`
- [x] 6.4 Create `app/(auth)/register/check-email/page.tsx` — static "Check your email" confirmation page with resend-link option
- [x] 6.5 Create `app/(auth)/login/page.tsx` — sign-in form using RHF + Zod + Shadcn `<Form>`; on success redirect to `/dashboard`
- [x] 6.6 Create `app/(auth)/verify-email/page.tsx` — reads `?token=` query param, calls Better Auth verification endpoint, redirects to `/login` with success message or shows error with resend option

## 7. Route Protection

- [x] 7.1 Create `middleware.ts` at the project root — intercept requests to `/(dashboard)/**`, check for a valid Better Auth session cookie, redirect unauthenticated users to `/login?redirect=<path>`
- [x] 7.2 Create `app/(dashboard)/layout.tsx` — server component that double-checks the session and redirects if missing (defense in depth)
- [x] 7.3 Create `app/(dashboard)/page.tsx` — minimal placeholder dashboard page (e.g., "Welcome, {user.name}")

## 8. End-to-End Verification

- [x] 8.1 Verify `pnpm dev` starts without TypeScript or build errors
- [ ] 8.2 Verify sign-up flow: register a new user → receive verification email → click link → account verified
- [ ] 8.3 Verify sign-in flow: sign in with verified credentials → redirected to `/dashboard`
- [ ] 8.4 Verify route protection: visit `/dashboard` without a session → redirected to `/login`
- [ ] 8.5 Verify unverified user cannot sign in (receives appropriate error message)
- [x] 8.6 Run `pnpm build` and confirm zero errors
