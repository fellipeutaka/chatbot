import type { ChatStatus } from "ai";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  type PromptInputMessage,
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/components/ai-elements/prompt-input";
import { ThemeToggle } from "@/components/chat/theme-toggle";
import type { NormalizedMessage } from "./types";
import { MessageList } from "./message-list";

interface ChatLayoutProps {
  title: string;
  messages: NormalizedMessage[];
  isStreaming: boolean;
  status: ChatStatus;
  input: string;
  onInputChange: (value: string) => void;
  onSubmit: (message: PromptInputMessage) => void;
  onStop?: () => void;
};

export function ChatLayout({
  title,
  messages,
  isStreaming,
  status,
  input,
  onInputChange,
  onSubmit,
  onStop,
}: ChatLayoutProps) {
  return (
    <div className="flex h-dvh flex-col">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <h1 className="font-semibold text-sm">{title}</h1>
          <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-muted-foreground text-xs">
            llama3.2
          </span>
        </div>
        <ThemeToggle />
      </header>

      <Conversation className="flex-1">
        <ConversationContent>
          <MessageList messages={messages} isStreaming={isStreaming} />
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t p-4">
        <PromptInput
          onSubmit={onSubmit}
          className="mx-auto w-full max-w-3xl"
        >
          <PromptInputBody>
            <PromptInputTextarea
              value={input}
              placeholder="Message llama3.2..."
              onChange={(e) => onInputChange(e.target.value)}
            />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools />
            <PromptInputSubmit
              status={status}
              onStop={onStop}
              disabled={!input.trim() && !isStreaming}
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
