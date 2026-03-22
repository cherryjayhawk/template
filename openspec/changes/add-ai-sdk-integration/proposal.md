## Why

We want to enhance the user experience by providing an interactive floating window chatbot assistant. This assistant will help users seamlessly navigate and interact with the web app. Integrating the Vercel AI SDK provides a robust, modern foundation for building AI-powered features within our Next.js App Router environment.

## What Changes

- Install `@ai-sdk/react`, `ai` and an AI model provider package (e.g. `@ai-sdk/openai`).
- Implement an API route to handle AI SDK stream responses.
- Create a reusable, global floating chatbot UI component that users can toggle from anywhere in the app.
- Provide the chatbot with context about the application's navigation and interactive elements so it can correctly guide users.

## Capabilities

### New Capabilities
- `ai-chatbot`: A floating assistant that helps users navigate and interact with the application.

### Modified Capabilities

## Impact

- Adds Vercel AI SDK dependencies to the project stack.
- Introduces a new persistent floating window in the global application layout.
- Adds new server-side capabilities (likely API routes since Next.js Server Actions are preferred, but Vercel AI SDK stream hooks typically use API routes or specialized Server Actions).
