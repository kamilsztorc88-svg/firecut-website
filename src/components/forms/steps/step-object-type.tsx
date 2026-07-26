import { OptionGrid } from "@/components/forms/option-grid";
import { objectTypes } from "@/data/configurator";

export function StepObjectType({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold uppercase text-paper">Rodzaj obiektu</h3>
      <p className="mt-1 text-sm text-mist">Jakiego obiektu dotyczy realizacja?</p>
      <div className="mt-6">
        <OptionGrid options={objectTypes} value={value} onSelect={onChange} />
      </div>
    </div>
  );
}
