## 1. Setup

- [x] 1.1 Install AI SDK dependencies (`@ai-sdk/react`, `ai`, `@ai-sdk/openai`).
- [x] 1.2 Setup environment variables (e.g. `OPENAI_API_KEY`) for the AI model provider.

## 2. Server Implementation

- [x] 2.1 Create the API Route handler in `app/api/chat/route.ts`.
- [x] 2.2 Implement `streamText` with the chosen AI model provider in the API Route.
- [x] 2.3 Configure a base system prompt for the assistant to help users navigate.

## 3. UI and State

- [x] 3.1 Create a Zustand store (`store/chat.ts`) to manage the chatbot toggle state (open/close).
- [x] 3.2 Build the floating `Chatbot` UI component using Shadcn UI (`Card`, `Button`, `ScrollArea`, `Input`) and Tailwind CSS.
- [x] 3.3 Add `motion` for the floating window enter/exit animations.
- [x] 3.4 Integrate the `useChat` hook from `@ai-sdk/react` into the `Chatbot` component.
- [x] 3.5 Implement auto-scrolling to the bottom as new messages stream in.

## 4. Integration

- [x] 4.1 Mount the `Chatbot` component safely in the global `app/layout.tsx` so it is accessible on all pages.
- [x] 4.2 Add a floating action button in the bottom right corner to toggle the chatbot using the Zustand store state.
