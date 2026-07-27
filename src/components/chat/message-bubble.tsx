import type { AgentChatMessage } from "@/lib/ai/agent-types";

export function MessageBubble({ message }: { message: AgentChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] whitespace-pre-line rounded-lg px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "bg-alarm text-paper"
            : "border border-steel bg-anthracite text-paper"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
