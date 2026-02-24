import { AiSdkChat } from "@/components/chat/ai-sdk-chat";
import { Metadata } from "next";

export const metadata: Metadata = { title: "AI SDK — Chatbot" };

export default function AiSdkPage() {
  return <AiSdkChat />;
}
