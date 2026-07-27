"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";

export interface UploadedAttachmentRef {
  name: string;
  storedPath: string;
  size: number;
  type: string;
}

/**
 * Uploads picked files to /api/agent/attachment as soon as they're chosen.
 * Files are staged server-side (not yet linked to any lead) — linking only
 * happens if/when the draft carrying this reference ends up in a confirmed
 * createLead call. Per-file status is tracked locally so a failed upload
 * shows an inline error instead of silently vanishing from the picker.
 */
export function AttachmentUpload({
  conversationId,
  fileNames,
  onUploaded,
  onRemoveFile,
}: {
  conversationId: string;
  fileNames: string[];
  onUploaded: (attachment: UploadedAttachmentRef) => void;
  onRemoveFile: (name: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Record<string, "uploading" | "error">>({});

  const uploadFile = async (file: File) => {
    setPending((prev) => ({ ...prev, [file.name]: "uploading" }));
    try {
      const formData = new FormData();
      formData.append("conversationId", conversationId);
      formData.append("file", file);
      const res = await fetch("/api/agent/attachment", { method: "POST", body: formData });
      const body = await res.json().catch(
        () => ({}) as { ok?: boolean; error?: string; attachment?: UploadedAttachmentRef },
      );
      if (!res.ok || !body.ok || !body.attachment) throw new Error(body.error || "Błąd przesyłania");

      onUploaded(body.attachment);
      setPending((prev) => {
        const next = { ...prev };
        delete next[file.name];
        return next;
      });
    } catch {
      setPending((prev) => ({ ...prev, [file.name]: "error" }));
    }
  };

  return (
    <div className="mx-4 mb-3 flex flex-col gap-2 rounded-lg border border-dashed border-steel-light bg-anthracite p-3">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.jpg,.jpeg,.png,.docx,.dwg"
        className="hidden"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          files.forEach((file) => void uploadFile(file));
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex items-center justify-center gap-2 rounded-sm border border-steel-light py-2 text-xs text-mist hover:border-alarm hover:text-paper"
      >
        <Icon name="upload" className="h-4 w-4" />
        Dodaj plik (PDF, JPG, PNG, DOCX, DWG)
      </button>
      {(fileNames.length > 0 || Object.keys(pending).length > 0) && (
        <ul className="flex flex-col gap-1.5">
          {fileNames.map((name) => (
            <li
              key={name}
              className="flex items-center justify-between gap-2 rounded-sm bg-graphite px-2.5 py-1.5 text-[11px] text-mist"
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
          {Object.entries(pending).map(([name, status]) => (
            <li
              key={name}
              className={`flex items-center justify-between gap-2 rounded-sm bg-graphite px-2.5 py-1.5 text-[11px] ${
                status === "error" ? "text-alarm" : "text-mist-dim"
              }`}
            >
              <span className="truncate">{name}</span>
              <span>{status === "uploading" ? "Wysyłanie…" : "Błąd"}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
