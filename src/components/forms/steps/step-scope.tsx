import { OptionGrid } from "@/components/forms/option-grid";
import { scopeOptions } from "@/data/configurator";

export function StepScope({
  values,
  onToggle,
}: {
  values: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold uppercase text-paper">Zakres realizacji</h3>
      <p className="mt-1 text-sm text-mist">Zaznacz elementy, które ma obejmować realizacja.</p>
      <div className="mt-6">
        <OptionGrid options={scopeOptions} multi values={values} onToggle={onToggle} />
      </div>
    </div>
  );
}
