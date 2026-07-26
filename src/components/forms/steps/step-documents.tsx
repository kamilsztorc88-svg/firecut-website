import { useRef } from "react";
import { OptionGrid } from "@/components/forms/option-grid";
import { Icon } from "@/components/ui/icons";
import { documentTypes, acceptedFileExtensions } from "@/data/configurator";

export function StepDocuments({
  selectedTypes,
  onToggleType,
  fileNames,
  onAddFiles,
  onRemoveFile,
}: {
  selectedTypes: string[];
  onToggleType: (v: string) => void;
  fileNames: string[];
  onAddFiles: (names: string[]) => void;
  onRemoveFile: (name: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div>
      <h3 className="font-display text-lg font-semibold uppercase text-paper">Dokumentacja</h3>
      <p className="mt-1 text-sm text-mist">
        Zaznacz, jakie materiały możesz przesłać. Ten krok jest opcjonalny.
      </p>
      <div className="mt-6">
        <OptionGrid options={documentTypes} multi values={selectedTypes} onToggle={onToggleType} />
      </div>

      <div className="mt-6">
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={acceptedFileExtensions}
          className="hidden"
          onChange={(e) => {
            const names = Array.from(e.target.files ?? []).map((f) => f.name);
            if (names.length) onAddFiles(names);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-steel-light bg-anthracite px-4 py-6 text-sm text-mist transition-colors hover:border-alarm hover:text-paper"
        >
          <Icon name="upload" className="h-5 w-5" />
          Dodaj pliki (PDF, JPG, PNG, DOCX, DWG)
        </button>

        {fileNames.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {fileNames.map((name) => (
              <li
                key={name}
                className="flex items-center justify-between gap-3 rounded-md border border-steel bg-graphite px-3 py-2 text-xs text-mist"
              >
                <span className="truncate">{name}</span>
                <button
                  type="button"
                  onClick={() => onRemoveFile(name)}
                  aria-label={`Usuń plik ${name}`}
                  className="shrink-0 text-mist-dim hover:text-alarm"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-xs text-mist-dim">
          Pliki zostaną wysłane po przejściu do integracji z systemem przechowywania danych. Na
          tym etapie interfejs demonstracyjny zapisuje wyłącznie nazwy plików.
        </p>
      </div>
    </div>
  );
}
