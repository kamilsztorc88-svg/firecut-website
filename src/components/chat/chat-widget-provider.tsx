"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChatLauncherButton } from "./chat-launcher-button";
import { ChatPanel } from "./chat-panel";
import type { UploadedAttachmentRef } from "./attachment-upload";
import { SWITCH_TO_FORM_REPLY } from "@/data/agent-conversation";
import type { AgentChatMessage, AgentTurnResult, ConversationStage } from "@/lib/ai/agent-types";
import type { LeadDraft } from "@/types/lead";

const STORAGE_KEY = "fc_agent_session_v1";

interface PersistedSession {
  conversationId: string;
  isOpen: boolean;
  messages: AgentChatMessage[];
  draft: LeadDraft;
  stage: ConversationStage;
  quickReplies: string[];
  lead: { leadId: string; leadNumber: string } | null;
}

function createConversationId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `conv-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function freshSession(): PersistedSession {
  return {
    conversationId: createConversationId(),
    isOpen: false,
    messages: [],
    draft: {},
    stage: "intro",
    quickReplies: [],
    lead: null,
  };
}

/**
 * Reads any persisted conversation content from sessionStorage, but always
 * forces `isOpen: false`. The panel's presence/absence is the only part of
 * this state that affects the very first rendered DOM (server-rendered
 * markup always has the panel closed), so keeping `isOpen` deterministic
 * avoids a hydration mismatch entirely — no post-mount `setState` effect
 * needed for the rest, since messages/draft/stage don't render anything
 * until the user actually opens the panel via a real click, well after
 * hydration.
 */
function initialSession(): PersistedSession {
  if (typeof window === "undefined") return freshSession();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return freshSession();
    const stored = JSON.parse(raw) as PersistedSession;
    return { ...stored, isOpen: false };
  } catch {
    return freshSession();
  }
}

export function ChatWidgetProvider() {
  const enabled = process.env.NEXT_PUBLIC_CHAT_WIDGET_ENABLED !== "false";

  const [session, setSession] = useState<PersistedSession>(initialSession);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastAttempt = useRef<{ text: string; confirmed?: boolean } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }, [session]);

  const sendTurn = useCallback(
    async (text: string, confirmed?: boolean) => {
      setIsLoading(true);
      setError(null);
      lastAttempt.current = { text, confirmed };

      try {
        const res = await fetch("/api/agent/message", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversationId: session.conversationId,
            history: session.messages,
            draft: session.draft,
            userMessage: text,
            confirmed,
          }),
        });

        if (!res.ok) {
          const body = await res.json().catch(() => ({}) as { error?: string });
          throw new Error(body.error || "Wystąpił błąd. Spróbuj ponownie.");
        }

        const result: AgentTurnResult = await res.json();
        setSession((prev) => {
          const nextMessages = [...prev.messages];
          if (text) nextMessages.push({ role: "user", text });
          nextMessages.push({ role: "assistant", text: result.message });
          return {
            ...prev,
            messages: nextMessages,
            draft: result.draft,
            stage: result.stage,
            quickReplies: result.quickReplies,
            lead: result.lead ?? prev.lead,
          };
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Brak połączenia. Sprawdź internet i spróbuj ponownie.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [session.conversationId, session.messages, session.draft],
  );

  const handleToggleOpen = () => {
    const next = !session.isOpen;
    setSession((prev) => ({ ...prev, isOpen: next }));
    if (next && session.messages.length === 0 && !isLoading) {
      void sendTurn("");
    }
  };

  const handleSend = (text: string) => {
    if (text === SWITCH_TO_FORM_REPLY) {
      setSession((prev) => ({ ...prev, isOpen: false }));
      document.getElementById("konfigurator")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    void sendTurn(text);
  };

  const handleConfirmSend = () => {
    void sendTurn("Wyślij zgłoszenie", true);
  };

  const handleAttachmentUploaded = (attachment: UploadedAttachmentRef) => {
    setSession((prev) => ({
      ...prev,
      draft: {
        ...prev.draft,
        attachments: [...(prev.draft.attachments ?? []), attachment],
      },
    }));
  };

  const handleRemoveFile = (name: string) => {
    setSession((prev) => ({
      ...prev,
      draft: {
        ...prev.draft,
        attachments: (prev.draft.attachments ?? []).filter((a) => a.name !== name),
      },
    }));
  };

  const handleRetry = () => {
    if (lastAttempt.current) void sendTurn(lastAttempt.current.text, lastAttempt.current.confirmed);
  };

  const handleNewConversation = () => {
    setSession({ ...freshSession(), isOpen: true });
    setError(null);
  };

  if (!enabled) return null;

  return (
    <>
      <ChatLauncherButton
        isOpen={session.isOpen}
        onClick={handleToggleOpen}
        hasUnread={false}
      />
      <AnimatePresence>
        {session.isOpen && (
          <ChatPanel
            conversationId={session.conversationId}
            messages={session.messages}
            quickReplies={session.quickReplies}
            stage={session.stage}
            isLoading={isLoading}
            error={error}
            lead={session.lead}
            fileNames={(session.draft.attachments ?? []).map((a) => a.name)}
            onSend={handleSend}
            onConfirmSend={handleConfirmSend}
            onEdit={() => sendTurn("Popraw dane")}
            onAttachmentUploaded={handleAttachmentUploaded}
            onRemoveFile={handleRemoveFile}
            onRetry={handleRetry}
            onClose={() => setSession((prev) => ({ ...prev, isOpen: false }))}
            onNewConversation={handleNewConversation}
          />
        )}
      </AnimatePresence>
    </>
  );
}
