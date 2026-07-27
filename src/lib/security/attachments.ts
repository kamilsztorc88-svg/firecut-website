export interface AttachmentValidationResult {
  ok: boolean;
  error?: string;
}

export interface AttachmentLike {
  name: string;
  size: number;
}

function getExtension(filename: string): string | null {
  const idx = filename.lastIndexOf(".");
  if (idx === -1) return null;
  return filename.slice(idx).toLowerCase();
}

/** Reads limits from env at call time (not module load) so tests/config changes apply immediately. */
export function validateAttachment(file: AttachmentLike): AttachmentValidationResult {
  const maxSizeMb = Number(process.env.MAX_ATTACHMENT_SIZE_MB || "5");
  const allowedExtensions = (process.env.ALLOWED_ATTACHMENT_TYPES || ".pdf,.jpg,.jpeg,.png,.docx,.dwg")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const maxSizeBytes = maxSizeMb * 1024 * 1024;
  if (!Number.isFinite(maxSizeMb) || maxSizeMb <= 0) {
    return { ok: false, error: "Konfiguracja limitu rozmiaru załącznika jest nieprawidłowa." };
  }
  if (file.size > maxSizeBytes) {
    return { ok: false, error: `Plik przekracza dozwolony rozmiar ${maxSizeMb} MB.` };
  }

  const ext = getExtension(file.name);
  if (!ext || !allowedExtensions.includes(ext)) {
    return { ok: false, error: `Niedozwolony typ pliku (${ext ?? "brak rozszerzenia"}).` };
  }

  return { ok: true };
}
