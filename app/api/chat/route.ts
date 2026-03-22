import { openai } from "@ai-sdk/openai";
import {
    streamText,
    type UIMessage,
    convertToModelMessages,
} from "ai";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
    // --- Auth: require signed-in user ---
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return new Response("Unauthorized", { status: 401 });
    }

    const userId = session.user.id;
    const ip =
        (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ??
        "unknown";

    // --- Rate limit: per-user + per-IP ---
    const rules = {
        burst: { limit: 1, windowSeconds: 10 },       // max 1 req / 10 sec
        sustained: { limit: 20, windowSeconds: 600 }, // max 20 req / 10 min
    };

    const [userLimit, ipLimit] = await Promise.all([
        rateLimit(`chat:user:${userId}`, rules),
        rateLimit(`chat:ip:${ip}`, rules),
    ]);

    const denied = !userLimit.allowed
        ? userLimit
        : !ipLimit.allowed
            ? ipLimit
            : null;

    if (denied) {
        return new Response(
            JSON.stringify({
                error: "Too many requests",
                rule: denied.rule,
                retryAfter: denied.retryAfter,
            }),
            {
                status: 429,
                headers: {
                    "Content-Type": "application/json",
                    "Retry-After": String(denied.retryAfter ?? 6),
                },
            }
        );
    }

    // --- Stream the AI response ---
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
        model: openai("gpt-4o-mini"),
        system: `You are a friendly and helpful assistant embedded in a web application. Your role is to help users navigate and interact with the app.

When users ask for help:
- Guide them to the right pages and features
- Explain how to use different parts of the application
- Offer tips for getting the most out of the app
- Answer general questions clearly and concisely

Keep your responses short, friendly, and actionable. Use bullet points or numbered steps when explaining processes.`,
        messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
}
