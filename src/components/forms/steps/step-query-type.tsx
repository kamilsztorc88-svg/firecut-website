import { OptionGrid } from "@/components/forms/option-grid";
import { queryTypes } from "@/data/configurator";

export function StepQueryType({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold uppercase text-paper">Typ zapytania</h3>
      <p className="mt-1 text-sm text-mist">Czego dotyczy Twoje zgłoszenie?</p>
      <div className="mt-6">
        <OptionGrid options={queryTypes} value={value} onSelect={onChange} />
      </div>
    </div>
  );
}
