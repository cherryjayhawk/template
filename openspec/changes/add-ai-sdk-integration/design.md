## Context

We want to integrate a floating chatbot assistant into our application to help users navigate and interact with the web app. The application is built on Next.js App Router using Server Actions, but streaming responses typically require Edge or Node.js API routes with the Vercel AI SDK. We will implement this using `@ai-sdk/react` for the frontend `useChat` hook, and an AI model provider (e.g., `@ai-sdk/openai`) on the backend for model execution.

## Goals / Non-Goals

**Goals:**
- Implement the Vercel AI SDK to stream chat responses from an LLM.
- Build an interactive, floating chatbot UI component using Shadcn UI and Tailwind CSS.
- Ensure the floating window is globally accessible across the application.
- Use `motion` for smooth toggling animations (open/close).

**Non-Goals:**
- Implementing complex multi-agent flows or persistent conversation history in the database (for this initial integration).
- Fully autonomous execution of web app commands without user confirmation.

## Decisions

- **Streaming Architecture:** We will use a Next.js API Route (`app/api/chat/route.ts`) to handle chat streaming. The `ai-sdk`'s `streamText` function works seamlessly with Next.js Route Handlers to stream real-time text back to the client.
- **State Management:** We will use Zustand (`store/chat.ts`) to manage the chatbot's UI state (open/close) globally so users can interact with it across different pages without losing the toggle state. The conversation state itself will be managed securely and efficiently by `useChat` from `@ai-sdk/react`.
- **UI Implementation:** We will build the chatbot interface using existing Shadcn UI primitives (`Card`, `Button`, `ScrollArea`, `Input`) and `motion` for polished animations, such as sliding up from the bottom-right corner.

## Risks / Trade-offs

- **Risk: Unrestricted LLM token usage** → Mitigation: In the future, we should add API rate limiting tied to Better Auth user sessions to prevent abuse.
- **Risk: Complex context gathering** → Mitigation: For the simple use case, the initial system prompt will define general navigation help. Future iterations can inject more dynamic page context into the prompt or use tool calling.
