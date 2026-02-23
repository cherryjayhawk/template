## ADDED Requirements

### Requirement: Better Auth server instance is configured in lib/auth.ts
`lib/auth.ts` SHALL export a Better Auth instance configured with the Prisma adapter, the Resend email plugin (for verification), and the `emailAndPassword` provider with `requireEmailVerification: true`.

#### Scenario: Auth instance initializes without errors
- **WHEN** the Next.js server starts
- **THEN** `lib/auth.ts` is imported without throwing and the auth handler is ready

### Requirement: Better Auth client instance is configured in lib/auth-client.ts
`lib/auth-client.ts` SHALL export a Better Auth browser client that matches the server configuration, usable in client components for sign-in, sign-up, and session reads.

#### Scenario: Client can read the session
- **WHEN** a client component calls `authClient.useSession()`
- **THEN** it returns the current session or `null` when unauthenticated

### Requirement: Auth API route is registered
`app/api/auth/[...all]/route.ts` SHALL export `GET` and `POST` handlers that delegate to the Better Auth handler, making `/api/auth/*` the auth endpoint.

#### Scenario: Sign-up request is handled
- **WHEN** a `POST` request is made to `/api/auth/sign-up/email` with valid credentials
- **THEN** a new `User` row is created and a verification email is dispatched

#### Scenario: Sign-in request is handled
- **WHEN** a `POST` request is made to `/api/auth/sign-in/email` with correct credentials for a verified user
- **THEN** a session cookie is set and the response includes the session data

### Requirement: Sign-up page exists at /register
`app/(auth)/register/page.tsx` SHALL render a sign-up form (email, password, confirm password) using React Hook Form + Zod + Shadcn `<Form>`. On success, it SHALL redirect to a "check your email" confirmation page.

#### Scenario: Valid registration triggers verification email
- **WHEN** a user submits the registration form with a valid email and password (≥ 8 chars)
- **THEN** a verification email is sent and the user sees a confirmation message

#### Scenario: Weak password is rejected client-side
- **WHEN** a user enters a password shorter than 8 characters
- **THEN** a validation error is shown without submitting the form

### Requirement: Sign-in page exists at /login
`app/(auth)/login/page.tsx` SHALL render a sign-in form (email, password) using React Hook Form + Zod + Shadcn `<Form>`. On success, it SHALL redirect to `/dashboard`.

#### Scenario: Unverified user cannot sign in
- **WHEN** a user attempts to sign in before verifying their email
- **THEN** an error message is shown: "Please verify your email before signing in."

#### Scenario: Incorrect credentials show an error
- **WHEN** a user submits the sign-in form with a wrong password
- **THEN** a generic "Invalid credentials" error is shown (no detail about which field is wrong)

### Requirement: Email verification page exists at /verify-email
`app/(auth)/verify-email/page.tsx` SHALL handle the token query parameter from the verification email link and call Better Auth's email verification endpoint.

#### Scenario: Valid token verifies the account
- **WHEN** a user clicks the verification link from their email
- **THEN** their account is marked as verified and they are redirected to `/login` with a success message

#### Scenario: Expired token shows an error
- **WHEN** a user clicks a verification link that has expired
- **THEN** a clear error message is shown with an option to resend the verification email

### Requirement: Protected routes require a verified session
`middleware.ts` SHALL redirect unauthenticated or unverified requests to `/login` for any route under `/(dashboard)`.

#### Scenario: Unauthenticated user is redirected
- **WHEN** a user visits `/dashboard` without a session cookie
- **THEN** they are redirected to `/login?redirect=/dashboard`

#### Scenario: Authenticated user with verified email can access dashboard
- **WHEN** a user visits `/dashboard` with a valid session cookie
- **THEN** the dashboard page is rendered without redirect
