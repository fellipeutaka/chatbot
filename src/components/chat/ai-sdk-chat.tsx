"use client";

import { DefaultChatTransport } from "ai";
import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { ChatLayout } from "./chat-layout";
import type { NormalizedMessage } from "./types";

export function AiSdkChat() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/ai-sdk/api/chat" }),
  });

  const normalized: NormalizedMessage[] = messages.flatMap((msg) =>
    msg.parts
      .filter((p) => p.type === "text")
      .map((p) => ({
        id: `${msg.id}-${p.type}`,
        role: msg.role as "user" | "assistant",
        text: p.text,
      }))
  );

  const isStreaming = status === "streaming" || status === "submitted";

  function handleSubmit({ text }: { text: string }) {
    if (!text.trim()) return;
    sendMessage({ text });
    setInput("");
  }

  return (
    <ChatLayout
      title="AI SDK"
      messages={normalized}
      isStreaming={isStreaming}
      status={status}
      input={input}
      onInputChange={setInput}
      onSubmit={handleSubmit}
      onStop={stop}
    />
  );
}
