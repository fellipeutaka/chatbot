"use client";

import { useChat, fetchServerSentEvents } from "@tanstack/ai-react";
import { useState } from "react";
import { ChatLayout } from "./chat-layout";
import type { NormalizedMessage } from "./types";
import { PromptInputMessage } from "../ai-elements/prompt-input";

export function TanstackChat() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, isLoading, stop, status } = useChat({
    connection: fetchServerSentEvents("/tanstack-ai/api/chat"),
  });

  const normalized: NormalizedMessage[] = messages.flatMap((msg) =>
    msg.parts
      .filter((p) => p.type === "text")
      .map((p) => ({
        id: `${msg.id}-${p.type}`,
        role: msg.role as "user" | "assistant",
        text: p.content,
      }))
  );

  function handleSubmit({ text }: PromptInputMessage) {
    if (!text.trim()) return;
    sendMessage(text);
    setInput("");

  }

  return (
    <ChatLayout
      title="TanStack AI"
      messages={normalized}
      isStreaming={isLoading}
      status={status}
      input={input}
      onInputChange={setInput}
      onSubmit={handleSubmit}
      onStop={stop}
    />
  );
}
