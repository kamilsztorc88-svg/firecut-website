import { powerSystemFields } from "@/data/configurator";

export function StepPowerSystem({
  values,
  onFieldChange,
  unknown,
  onUnknownChange,
}: {
  values: Record<string, string>;
  onFieldChange: (key: string, value: string) => void;
  unknown: boolean;
  onUnknownChange: (v: boolean) => void;
}) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold uppercase text-paper">Układ zasilania</h3>
      <p className="mt-1 text-sm text-mist">
        Podaj podstawowe parametry, jeśli je znasz — reszta zostanie ustalona na etapie analizy.
      </p>

      <fieldset disabled={unknown} className="mt-6 grid gap-4 sm:grid-cols-2 disabled:opacity-40">
        {powerSystemFields.map((field) => (
          <label key={field.key} className="flex flex-col gap-1.5 text-sm text-mist">
            {field.label}
            {field.type === "select" ? (
              <select
                value={values[field.key] ?? ""}
                onChange={(e) => onFieldChange(field.key, e.target.value)}
                className="rounded-md border border-steel bg-anthracite px-3 py-2.5 text-paper focus:border-alarm focus:outline-none"
              >
                <option value="">Wybierz</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type === "number" ? "number" : "text"}
                min={field.type === "number" ? 0 : undefined}
                value={values[field.key] ?? ""}
                onChange={(e) => onFieldChange(field.key, e.target.value)}
                className="rounded-md border border-steel bg-anthracite px-3 py-2.5 text-paper focus:border-alarm focus:outline-none"
              />
            )}
          </label>
        ))}
      </fieldset>

      <label className="mt-5 flex items-center gap-2.5 text-sm text-mist">
        <input
          type="checkbox"
          checked={unknown}
          onChange={(e) => onUnknownChange(e.target.checked)}
          className="h-4 w-4 accent-[var(--color-alarm)]"
        />
        Nie znam parametrów
      </label>
    </div>
  );
}
