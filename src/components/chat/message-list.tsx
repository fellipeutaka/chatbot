"use client";

import { ConversationEmptyState } from "@/components/ai-elements/conversation";
import { MessageSquareIcon } from "lucide-react";
import { MessageItem } from "./message-item";
import type { NormalizedMessage } from "./types";

interface MessageListProps {
  messages: NormalizedMessage[];
  isStreaming: boolean;
};

export function MessageList({ messages, isStreaming }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <ConversationEmptyState
        icon={<MessageSquareIcon className="size-10" />}
        title="Start a conversation"
        description="Type a message below to chat with llama3.2"
      />
    );
  }

  return messages.map((message, index) => (
    <MessageItem
      key={message.id}
      message={message}
      isStreaming={isStreaming}
      isLast={index === messages.length - 1}
    />
  ));
}
