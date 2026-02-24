import { TanstackChat } from "@/components/chat/tanstack-chat";
import { Metadata } from "next";

export const metadata: Metadata = { title: "TanStack AI — Chatbot" };

export default function TanstackAiPage() {
  return <TanstackChat />;
}
