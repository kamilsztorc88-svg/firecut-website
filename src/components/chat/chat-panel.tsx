"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { AiDisclosureBanner } from "./ai-disclosure-banner";
import { MessageList } from "./message-list";
import { QuickReplyButtons } from "./quick-reply-buttons";
import { LeadSummaryCard } from "./lead-summary-card";
import { AttachmentUpload, type UploadedAttachmentRef } from "./attachment-upload";
import { OfflineBanner } from "./offline-banner";
import { siteConfig } from "@/lib/site-config";
import type { AgentChatMessage, ConversationStage } from "@/lib/ai/agent-types";

interface ChatPanelProps {
  conversationId: string;
  messages: AgentChatMessage[];
  quickReplies: string[];
  stage: ConversationStage;
  isLoading: boolean;
  error: string | null;
  lead: { leadId: string; leadNumber: string } | null;
  fileNames: string[];
  onSend: (text: string) => void;
  onConfirmSend: () => void;
  onEdit: () => void;
  onAttachmentUploaded: (attachment: UploadedAttachmentRef) => void;
  onRemoveFile: (name: string) => void;
  onRetry: () => void;
  onClose: () => void;
  onNewConversation: () => void;
}

export function ChatPanel({
  conversationId,
  messages,
  quickReplies,
  stage,
  isLoading,
  error,
  lead,
  fileNames,
  onSend,
  onConfirmSend,
  onEdit,
  onAttachmentUploaded,
  onRemoveFile,
  onRetry,
  onClose,
  onNewConversation,
}: ChatPanelProps) {
  const [inputValue, setInputValue] = useState("");
  const [showAttachmentPicker, setShowAttachmentPicker] = useState(false);

  const disabled = isLoading || stage === "created";

  const submitFreeText = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInputValue("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-label="Czat z asystentem AI FIRE CUT"
      className="fixed inset-x-3 bottom-[4.75rem] top-16 z-40 flex flex-col overflow-hidden rounded-lg border border-steel bg-graphite shadow-2xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:top-auto sm:h-[36rem] sm:w-[24rem]"
    >
      <div className="flex items-center justify-between border-b border-steel px-4 py-3">
        <Logo className="scale-90" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Zamknij czat"
          className="flex h-8 w-8 items-center justify-center rounded-full text-mist hover:text-paper"
        >
          ✕
        </button>
      </div>

      <AiDisclosureBanner />

      <MessageList messages={messages} isLoading={isLoading} />

      {stage === "human_requested" && (
        <div className="mx-4 mb-3 flex flex-col gap-2 rounded-lg border border-steel bg-anthracite p-4 text-sm text-paper">
          <p>Możesz skontaktować się z nami bezpośrednio:</p>
          <a href={siteConfig.contact.phoneHref} className="text-alarm hover:text-alarm-bright">
            {siteConfig.contact.phone}
          </a>
          <a href={siteConfig.contact.emailHref} className="text-alarm hover:text-alarm-bright">
            {siteConfig.contact.email}
          </a>
        </div>
      )}

      {stage === "summary" && !showAttachmentPicker && (
        <LeadSummaryCard
          disabled={isLoading}
          onSend={onConfirmSend}
          onEdit={onEdit}
          onAddAttachment={() => setShowAttachmentPicker(true)}
          onHumanContact={() => onSend("Porozmawiaj z człowiekiem")}
          onCancel={() => onSend("Anuluj")}
        />
      )}

      {stage === "summary" && showAttachmentPicker && (
        <div className="flex flex-col gap-2">
          <AttachmentUpload
            conversationId={conversationId}
            fileNames={fileNames}
            onUploaded={onAttachmentUploaded}
            onRemoveFile={onRemoveFile}
          />
          <button
            type="button"
            onClick={() => setShowAttachmentPicker(false)}
            className="mx-4 mb-3 self-start rounded-sm border border-steel-light px-3 py-1.5 text-xs uppercase text-mist hover:border-alarm hover:text-paper"
          >
            Gotowe, wróć do podsumowania
          </button>
        </div>
      )}

      {stage === "created" && (
        <div className="mx-4 mb-3 flex flex-col gap-3 rounded-lg border border-steel bg-anthracite p-4 text-sm text-paper">
          {lead && <p className="font-display text-xs uppercase tracking-wide text-alarm">Zgłoszenie {lead.leadNumber}</p>}
          <button
            type="button"
            onClick={onNewConversation}
            className="self-start rounded-sm border border-steel-light px-3 py-1.5 text-xs uppercase text-mist hover:border-alarm hover:text-paper"
          >
            Rozpocznij nową rozmowę
          </button>
        </div>
      )}

      {stage !== "summary" && stage !== "created" && (
        <QuickReplyButtons options={quickReplies} onSelect={onSend} disabled={disabled} />
      )}

      {error && <OfflineBanner message={error} onRetry={onRetry} />}

      {stage !== "created" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitFreeText();
          }}
          className="flex items-center gap-2 border-t border-steel p-3"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={disabled}
            placeholder="Napisz wiadomość…"
            className="flex-1 rounded-sm border border-steel bg-anthracite px-3 py-2 text-sm text-paper placeholder:text-mist-dim focus:border-alarm focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={disabled || !inputValue.trim()}
            className="rounded-sm bg-alarm px-3.5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-alarm-bright disabled:cursor-not-allowed disabled:opacity-40"
          >
            Wyślij
          </button>
        </form>
      )}
    </motion.div>
  );
}
