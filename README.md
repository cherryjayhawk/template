# Next.js Full-Stack Template

A production-ready [Next.js](https://nextjs.org) template with a curated, opinionated stack for building modern full-stack web applications.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router, TypeScript) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| UI Components | [Shadcn UI](https://ui.shadcn.com) |
| Animations | [Motion](https://motion.dev) |
| State Management | [Zustand](https://zustand-demo.pmnd.rs) |
| Database | PostgreSQL |
| ORM | [Prisma](https://www.prisma.io) |
| Authentication | [Better Auth](https://www.better-auth.com) |
| Forms | [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) |
| Email | [Resend](https://resend.com) |
| AI Integration | [Vercel AI SDK](https://ai-sdk.dev) + OpenAI |
| Package Manager | [PNPM](https://pnpm.io) |

## Getting Started

### Prerequisites

- Node.js 22+
- PNPM (`npm install -g pnpm`)
- PostgreSQL database

### Installation

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd <project-name>
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Set up environment variables**

   Copy the example environment file and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   Required variables:

   ```env
   DATABASE_URL=postgresql://user:password@host:5432/dbname
   BETTER_AUTH_SECRET=your-secret-key
   BETTER_AUTH_URL=http://localhost:3000
   RESEND_API_KEY=re_xxxxxxxxxxxx
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   OPENAI_API_KEY=sk-xxxxxxxxxxxx
   ```

4. **Set up the database**

   ```bash
   pnpm prisma migrate dev
   pnpm prisma generate
   ```

5. **Run the development server**

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
├── app/
│   ├── (auth)/           # Auth pages (login, register, verify-email)
│   ├── (dashboard)/      # Protected dashboard routes
│   ├── api/              # API routes (webhooks, callbacks only)
│   ├── layout.tsx
│   └── page.tsx
├── actions/              # Server actions (grouped by feature)
├── components/
│   ├── ui/               # Shadcn UI base components
│   └── [feature]/        # Feature-specific components
├── hooks/                # Custom React hooks
├── lib/
│   ├── auth.ts           # Better Auth server config
│   ├── auth-client.ts    # Better Auth client config
│   ├── db.ts             # Prisma client singleton
│   └── validations/      # Zod schemas
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── migrations/
├── public/
└── store/                # Zustand store slices
```

## Key Conventions

### Data Fetching & Mutations
- **Server Actions** are preferred for all data mutations and most data fetching
- Fall back to **API Routes** only for: webhooks, third-party OAuth callbacks, or streaming responses
- Server actions always validate inputs with Zod and return `{ success: true, data }` or `{ success: false, error }`

### Authentication
- Better Auth handles sessions, sign-in, sign-up, and **email verification**
- Email verification emails are sent via Resend
- Protected routes use middleware or layout-level session checks

### AI Chatbot
- A floating assistant is integrated using the **Vercel AI SDK** and **OpenAI**.
- It is available exclusively within the authenticated dashboard (`app/(dashboard)/layout.tsx`).
- Powered by the streaming endpoint in `app/api/chat/route.ts`.
- Chat history automatically persists in browser `localStorage` with a 7-day TTL per message via custom hooks.

### Commits
This project follows [Conventional Commits](https://www.conventionalcommits.org):

```
feat(auth): add email verification flow
fix(db): prevent connection pool exhaustion
chore(deps): update prisma to v6
```

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm prisma migrate dev` | Run database migrations |
| `pnpm prisma generate` | Regenerate Prisma client |
| `pnpm prisma studio` | Open Prisma Studio |

## OpenSpec

This project uses [OpenSpec](https://openspec.dev) for structured, spec-driven development. See [`openspec/config.yaml`](./openspec/config.yaml) for the project context and AI rules.

To start a new feature:

```bash
openspec new change "feature-name"
```
