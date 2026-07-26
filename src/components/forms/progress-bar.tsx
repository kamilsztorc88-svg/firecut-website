"use client";

import { motion } from "framer-motion";

const stepLabels = [
  "Typ zapytania",
  "Rodzaj obiektu",
  "Układ zasilania",
  "Zakres realizacji",
  "Dokumentacja",
  "Kontakt",
];

export function ProgressBar({ step }: { step: number }) {
  const percent = (step / stepLabels.length) * 100;

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-mist-dim">
        <span>
          Krok {step} z {stepLabels.length}
        </span>
        <span className="hidden sm:inline">{stepLabels[step - 1]}</span>
      </div>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-steel">
        <motion.div
          className="h-full rounded-full bg-alarm"
          initial={false}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
