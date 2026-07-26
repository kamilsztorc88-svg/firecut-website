"use client";

import { useReducedMotion, motion } from "framer-motion";
import type { IconKey } from "@/types/content";
import { Icon } from "./icons";

const nodes: { label: string; icon: IconKey }[] = [
  { label: "Przycisk PWP", icon: "power" },
  { label: "Linia sterująca", icon: "signal" },
  { label: "Układ wykonawczy", icon: "select" },
  { label: "Rozdzielnica", icon: "factory" },
  { label: "Potwierdzenie zadziałania", icon: "check" },
];

export function SignalFlow() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-0 md:flex-row md:items-center">
      {nodes.map((node, i) => (
        <div key={node.label} className="flex flex-1 flex-col items-center md:flex-row">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-steel-light bg-graphite">
              <Icon name={node.icon} className="h-7 w-7 text-alarm" />
            </div>
            <span className="max-w-[9rem] text-xs font-medium uppercase tracking-wide text-mist">
              {node.label}
            </span>
          </div>

          {i < nodes.length - 1 && (
            <div className="relative my-4 h-10 w-px shrink-0 self-stretch bg-steel md:my-0 md:h-px md:w-full md:min-w-[2rem] md:self-auto">
              {!reduceMotion && (
                <>
                  <motion.span
                    aria-hidden
                    className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-alarm md:hidden"
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.25, ease: "linear" }}
                  />
                  <motion.span
                    aria-hidden
                    className="absolute top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-alarm md:block"
                    animate={{ left: ["0%", "100%"] }}
                    transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.25, ease: "linear" }}
                  />
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
