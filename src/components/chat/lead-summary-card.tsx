"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";

export function LeadSummaryCard({
  onSend,
  onEdit,
  onAddAttachment,
  onHumanContact,
  onCancel,
  disabled,
}: {
  onSend: () => void;
  onEdit: () => void;
  onAddAttachment: () => void;
  onHumanContact: () => void;
  onCancel: () => void;
  disabled?: boolean;
}) {
  const [consent, setConsent] = useState(false);
  const [showConsentHint, setShowConsentHint] = useState(false);

  return (
    <div className="mx-4 mb-3 flex flex-col gap-3 rounded-lg border border-steel bg-anthracite p-4">
      <label className="flex items-start gap-2.5 text-xs text-mist">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setShowConsentHint(false);
          }}
          className="mt-0.5 h-4 w-4 accent-[var(--color-alarm)]"
        />
        Wyrażam zgodę na kontakt i przetwarzanie danych w celu przygotowania zgłoszenia. Zapoznałem
        się z{" "}
        <Link href="/polityka-prywatnosci" target="_blank" className="text-alarm underline">
          polityką prywatności
        </Link>
        .
      </label>
      {showConsentHint && (
        <p className="text-xs text-alarm">Zaznacz zgodę, aby wysłać zgłoszenie.</p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => (consent ? onSend() : setShowConsentHint(true))}
          className="inline-flex items-center gap-1.5 rounded-sm bg-alarm px-4 py-2 text-xs font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-alarm-bright disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon name="check" className="h-3.5 w-3.5" />
          Wyślij zgłoszenie
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={onEdit}
          className="rounded-sm border border-steel-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-paper hover:border-alarm hover:text-alarm disabled:cursor-not-allowed disabled:opacity-50"
        >
          Popraw dane
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={onAddAttachment}
          className="rounded-sm border border-steel-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-paper hover:border-alarm hover:text-alarm disabled:cursor-not-allowed disabled:opacity-50"
        >
          Dodaj załącznik
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={onHumanContact}
          className="rounded-sm border border-steel-light px-4 py-2 text-xs font-semibold uppercase tracking-wide text-paper hover:border-alarm hover:text-alarm disabled:cursor-not-allowed disabled:opacity-50"
        >
          Porozmawiaj z człowiekiem
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={onCancel}
          className="rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wide text-mist hover:text-paper disabled:cursor-not-allowed disabled:opacity-50"
        >
          Anuluj
        </button>
      </div>
    </div>
  );
}
