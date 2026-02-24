"use client";

import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import type { NormalizedMessage } from "./types";

interface MessageItemProps {
  message: NormalizedMessage;
  isStreaming: boolean;
  isLast: boolean;
};

export function MessageItem({ message, isStreaming, isLast }: MessageItemProps) {
  const streaming = isLast && isStreaming && message.role === "assistant";

  return (
    <Message from={message.role}>
      <MessageContent>
        <MessageResponse
          animated={{ animation: "blurIn" }}
          isAnimating={streaming}
          caret="block"
        >
          {message.text}
        </MessageResponse>
      </MessageContent>
    </Message>
  );
}
