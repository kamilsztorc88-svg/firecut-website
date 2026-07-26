"use client";

import { Icon } from "@/components/ui/icons";

export function OptionGrid({
  options,
  value,
  onSelect,
  multi = false,
  values = [],
  onToggle,
}: {
  options: string[];
  value?: string;
  onSelect?: (v: string) => void;
  multi?: boolean;
  values?: string[];
  onToggle?: (v: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const active = multi ? values.includes(option) : value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => (multi ? onToggle?.(option) : onSelect?.(option))}
            className={`flex items-center justify-between gap-3 rounded-md border px-4 py-3.5 text-left text-sm transition-colors ${
              active
                ? "border-alarm bg-alarm/10 text-paper"
                : "border-steel bg-anthracite text-mist hover:border-steel-light hover:text-paper"
            }`}
          >
            {option}
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                active ? "border-alarm bg-alarm" : "border-steel-light"
              }`}
            >
              {active && <Icon name="check" className="h-3 w-3 text-paper" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
