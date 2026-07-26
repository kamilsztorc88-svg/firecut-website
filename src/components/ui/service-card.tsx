"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./icons";
import type { ServiceTile } from "@/types/content";

export function ServiceCard({ service }: { service: ServiceTile & { details: string[] } }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col rounded-lg border border-steel bg-graphite p-7 transition-colors hover:border-alarm/50"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-md border border-steel-light bg-anthracite text-alarm">
        <Icon name={service.icon} className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-display text-base font-semibold uppercase tracking-wide text-paper">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{service.description}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            id={detailsId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-3 overflow-hidden"
          >
            {service.details.map((d) => (
              <li key={d} className="flex gap-2 py-1 text-xs text-mist-dim">
                <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-alarm" />
                {d}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="mt-6 flex items-center gap-4 border-t border-steel pt-4 text-xs font-semibold uppercase tracking-wide">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={() => setOpen((v) => !v)}
          className="text-mist transition-colors hover:text-paper"
        >
          {open ? "Zwiń" : "Dowiedz się więcej"}
        </button>
        <a href="#konfigurator" className="text-alarm transition-colors hover:text-alarm-bright">
          Zapytaj o usługę →
        </a>
      </div>
    </motion.div>
  );
}
