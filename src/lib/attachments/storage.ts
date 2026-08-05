import { put } from "@vercel/blob";
import { randomUUID } from "crypto";

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9.\-_]/g, "_").slice(-100);
}

// conversationId comes straight from the client request body and is used to
// build a blob pathname below — must never allow path traversal (e.g.
// "../../"), so it's restricted to a safe identifier shape rather than just
// stripped like a filename.
function sanitizeConversationId(id: string): string {
  const cleaned = id.replace(/[^a-zA-Z0-9\-_]/g, "").slice(0, 100);
  if (!cleaned) throw new Error("Nieprawidłowy identyfikator rozmowy.");
  return cleaned;
}

export interface StagedAttachment {
  name: string;
  storedPath: string;
  size: number;
  type: string;
}

export interface UploadableFile {
  name: string;
  size: number;
  type: string;
  arrayBuffer: () => Promise<ArrayBuffer>;
}

/**
 * Writes an uploaded file to a private, per-conversation Vercel Blob (never
 * a local disk — Vercel's serverless functions have no persistent
 * filesystem). `storedPath` holds the blob's URL, readable only with the
 * server-side BLOB_READ_WRITE_TOKEN, never exposed to the browser. Nothing
 * here links the file to any Lead — that only happens later if the draft
 * (which carries this returned reference) is included in a confirmed
 * `createLead` call, per RODO (no persistence of contact-adjacent data
 * before consent). Files staged for a conversation that never confirms are
 * simply left orphaned in Blob storage; see README for the documented
 * manual-cleanup caveat.
 */
export async function saveStagedAttachment(
  conversationId: string,
  file: UploadableFile,
): Promise<StagedAttachment> {
  const pathname = `attachments/${sanitizeConversationId(conversationId)}/${randomUUID()}-${sanitizeFileName(file.name)}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const blob = await put(pathname, buffer, {
    access: "private",
    addRandomSuffix: false,
    contentType: file.type || "application/octet-stream",
  });

  return {
    name: file.name,
    storedPath: blob.url,
    size: file.size,
    type: file.type,
  };
}
