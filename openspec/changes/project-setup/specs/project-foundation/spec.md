## ADDED Requirements

### Requirement: Next.js App Router project with TypeScript
The project SHALL be initialized as a Next.js 15 application using the App Router and TypeScript, managed with PNPM.

#### Scenario: Project initializes without errors
- **WHEN** a developer runs `pnpm install` followed by `pnpm dev`
- **THEN** the development server starts on port 3000 with no TypeScript or build errors

#### Scenario: TypeScript strict mode is enabled
- **WHEN** a developer introduces a type error in any `.ts` or `.tsx` file
- **THEN** `pnpm build` fails with a descriptive TypeScript error

### Requirement: Tailwind CSS v4 is configured
The project SHALL use Tailwind CSS v4 with a CSS-first configuration (no `tailwind.config.js`) defined via `@theme` directives in `app/globals.css`.

#### Scenario: Tailwind utility classes apply correctly
- **WHEN** a component uses a Tailwind utility class (e.g., `className="text-sm font-medium"`)
- **THEN** the compiled CSS includes the corresponding rule and the style is visible in the browser

### Requirement: Shadcn UI is initialized
The project SHALL have Shadcn UI initialized with the CLI (`shadcn init`), producing `components/ui/` and the `cn()` utility in `lib/utils.ts`.

#### Scenario: A Shadcn component can be added
- **WHEN** a developer runs `pnpm dlx shadcn add button`
- **THEN** `components/ui/button.tsx` is created and importable without errors

### Requirement: Environment variable template is provided
A `.env.example` file SHALL list all required environment variable keys with placeholder values and inline comments.

#### Scenario: Developer can onboard without documentation
- **WHEN** a developer copies `.env.example` to `.env.local` and fills in real values
- **THEN** the application runs without missing-variable errors

### Requirement: Canonical directory structure exists
The project SHALL include the directory structure defined in `openspec/config.yaml` (`app/`, `actions/`, `components/`, `lib/`, `hooks/`, `store/`, `prisma/`) with `.gitkeep` files where needed.

#### Scenario: All directories are present after cloning
- **WHEN** a developer clones the repository
- **THEN** all defined directories exist and are tracked by git
