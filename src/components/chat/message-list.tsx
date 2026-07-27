import { useEffect, useRef } from "react";
import type { AgentChatMessage } from "@/lib/ai/agent-types";
import { MessageBubble } from "./message-bubble";

export function MessageList({
  messages,
  isLoading,
}: {
  messages: AgentChatMessage[];
  isLoading: boolean;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, isLoading]);

  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
      {messages.map((message, i) => (
        <MessageBubble key={i} message={message} />
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="flex items-center gap-1.5 rounded-lg border border-steel bg-anthracite px-4 py-3">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-alarm" />
            <span
              className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-alarm"
              style={{ animationDelay: "0.2s" }}
            />
            <span
              className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-alarm"
              style={{ animationDelay: "0.4s" }}
            />
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
