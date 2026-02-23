## ADDED Requirements

### Requirement: Resend client is configured
The project SHALL include a `lib/email.ts` module that exports a configured Resend client instance using the `RESEND_API_KEY` environment variable.

#### Scenario: Resend client initializes without errors
- **WHEN** `RESEND_API_KEY` is set and the server starts
- **THEN** `lib/email.ts` is importable without throwing

### Requirement: Email verification template exists
A React Email template SHALL exist at `emails/verify-email.tsx` that accepts `{ verificationUrl: string, userName: string }` props and renders a branded HTML email with a verification link button.

#### Scenario: Template renders valid HTML
- **WHEN** the template is rendered with valid props
- **THEN** the output is valid HTML containing the verification URL as an `<a>` href

### Requirement: Password reset email template exists
A React Email template SHALL exist at `emails/reset-password.tsx` that accepts `{ resetUrl: string, userName: string }` props and renders a branded HTML email with a password-reset link button.

#### Scenario: Template renders valid HTML
- **WHEN** the template is rendered with valid props
- **THEN** the output is valid HTML containing the reset URL as an `<a>` href

### Requirement: Better Auth uses Resend for email dispatch
The Better Auth server instance SHALL use the Resend plugin so that verification and password-reset emails are dispatched via Resend automatically, using the React Email templates.

#### Scenario: Verification email is delivered via Resend
- **WHEN** a new user registers
- **THEN** a request is made to the Resend API with the rendered `verify-email` template and the user's email address as the recipient

### Requirement: Sender address is configurable via environment variable
The `from` address used in all transactional emails SHALL be sourced from the `RESEND_FROM_EMAIL` environment variable (defaulting to `noreply@resend.dev` in development).

#### Scenario: Custom sender address is used in production
- **WHEN** `RESEND_FROM_EMAIL` is set to `no-reply@myapp.com`
- **THEN** all emails sent via Resend show that address as the sender
