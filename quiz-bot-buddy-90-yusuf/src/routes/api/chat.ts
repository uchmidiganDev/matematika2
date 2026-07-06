import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = (await request.json()) as { messages: UIMessage[] };
          if (!Array.isArray(messages)) {
            return new Response("messages required", { status: 400 });
          }
          const { createGateway, MATH_SYSTEM_PROMPT } = await import("@/lib/ai-gateway.server");
          const gateway = createGateway();
          const result = streamText({
            model: gateway("gemini-2.5-flash"),
            system: MATH_SYSTEM_PROMPT,
            messages: await convertToModelMessages(messages),
            temperature: 0.3,
          });
          return result.toUIMessageStreamResponse({ originalMessages: messages });
        } catch (err: any) {
          console.error("/api/chat error", err);
          return new Response(JSON.stringify({ error: err?.message ?? "AI error" }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }
      },
    },
  },
});
