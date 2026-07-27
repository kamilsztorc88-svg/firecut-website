import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

// Mirrors the LEADS_DATA_DIR convention in lib/leads/json-store.ts so staged
// attachments live next to leads.json and share the same test-isolation hook.
const DATA_DIR = process.env.LEADS_DATA_DIR ?? path.join(process.cwd(), "data");

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9.\-_]/g, "_").slice(-100);
}

// conversationId comes straight from the client request body and is used to
// build a filesystem path below — must never allow path traversal (e.g.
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
 * Writes an uploaded file to a per-conversation staging folder. Nothing here
 * links the file to any Lead — that only happens later if the draft (which
 * carries this returned reference) is included in a confirmed `createLead`
 * call, per RODO (no persistence of contact-adjacent data before consent).
 * Files staged for a conversation that never confirms are simply left
 * orphaned on disk; see README for the documented manual-cleanup caveat.
 */
export async function saveStagedAttachment(
  conversationId: string,
  file: UploadableFile,
): Promise<StagedAttachment> {
  const dir = path.join(DATA_DIR, "attachments", sanitizeConversationId(conversationId));
  await fs.mkdir(dir, { recursive: true });

  const storedName = `${randomUUID()}-${sanitizeFileName(file.name)}`;
  const storedPath = path.join(dir, storedName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(storedPath, buffer);

  return {
    name: file.name,
    storedPath,
    size: file.size,
    type: file.type,
  };
}
