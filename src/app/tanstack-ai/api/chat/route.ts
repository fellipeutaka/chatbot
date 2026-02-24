import { chat, toServerSentEventsResponse } from "@tanstack/ai";
import { ollamaText } from "@tanstack/ai-ollama";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const stream = chat({
    adapter: ollamaText("llama3.2"),
    messages,
    systemPrompts: ["You are a helpful assistant."],
  });

  return toServerSentEventsResponse(stream);
}
