"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/ui/icons";

export function ChatLauncherButton({
  isOpen,
  onClick,
  hasUnread,
}: {
  isOpen: boolean;
  onClick: () => void;
  hasUnread: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Zamknij czat z asystentem AI" : "Otwórz czat z asystentem AI"}
      aria-expanded={isOpen}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-alarm text-paper shadow-[0_8px_28px_rgba(226,35,26,0.45)] transition-colors hover:bg-alarm-bright md:bottom-6 md:right-6"
    >
      {isOpen ? (
        <span className="text-xl leading-none">✕</span>
      ) : (
        <Icon name="power" className="h-6 w-6" />
      )}
      {hasUnread && !isOpen && (
        <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-ink bg-alarm-bright" />
      )}
    </motion.button>
  );
}
