import type { IconKey } from "@/types/content";
import { Icon } from "./icons";

const steps: { label: string; description: string; icon: IconKey }[] = [
  {
    label: "Przycisk PWP",
    description: "Uruchamia wyłączenie zasilania w razie pożaru.",
    icon: "power",
  },
  {
    label: "Linia sterująca",
    description: "Przekazuje sygnał z przycisku do aparatu wykonawczego.",
    icon: "signal",
  },
  {
    label: "Układ wykonawczy",
    description: "Otwiera rozłącznik i odcina dopływ prądu.",
    icon: "select",
  },
  {
    label: "Rozdzielnica",
    description: "Obwody są bez napięcia, poza tymi potrzebnymi podczas pożaru.",
    icon: "factory",
  },
  {
    label: "Potwierdzenie zadziałania",
    description: "Sygnalizacja pokazuje, że wyłączenie nastąpiło.",
    icon: "check",
  },
];

/**
 * Pięć równych kolumn (poziomo od lg) lub oś pionowa na mniejszych ekranach.
 * Łącznik jest pozycjonowany względem kółka, więc długość podpisu nie przesuwa linii.
 */
export function SignalFlow() {
  return (
    <ol className="flex flex-col lg:grid lg:grid-cols-5">
      {steps.map((step, i) => (
        <li
          key={step.label}
          className="relative flex gap-5 pb-8 last:pb-0 lg:flex-col lg:items-center lg:gap-4 lg:px-3 lg:pb-0 lg:text-center"
        >
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute left-7 top-[3.75rem] h-[calc(100%-4rem)] w-px bg-steel-light lg:left-[calc(50%+2.25rem)] lg:top-7 lg:h-px lg:w-[calc(100%-4.5rem)]"
            />
          )}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-steel-light bg-graphite">
            <Icon name={step.icon} className="h-6 w-6 text-alarm" />
          </div>
          <div>
            <span className="text-[11px] font-semibold tracking-[0.2em] text-alarm">0{i + 1}</span>
            <h3 className="mt-1 text-sm font-semibold uppercase tracking-wide text-paper">{step.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
