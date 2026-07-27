import { NextResponse } from "next/server";
import { isValidEmail, isValidPhone } from "@/lib/validation";
import { mapConfiguratorStateToLeadCreateInput } from "@/lib/leads/reconcile";
import { createLead } from "@/lib/leads/create-lead";
import { isSameOriginRequest } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import type { ConfiguratorState } from "@/types/configurator";

interface ContactPayload {
  queryType?: string;
  objectType?: string;
  powerSystem?: Record<string, string>;
  unknownParameters?: boolean;
  scope?: string[];
  documentTypes?: string[];
  fileNames?: string[];
  contact?: {
    fullName?: string;
    company?: string;
    nip?: string;
    phone?: string;
    email?: string;
    location?: string;
    plannedDate?: string;
    notes?: string;
  };
  consentContact?: boolean;
  consentPrivacy?: boolean;
  consentProcessing?: boolean;
  honeypot?: string;
}

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  const rateLimit = checkRateLimit(`contact:${getClientKey(request)}`, {
    max: 10,
    windowMs: 10 * 60 * 1000,
  });
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Zbyt wiele zgłoszeń. Spróbuj ponownie za chwilę." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rateLimit.retryAfterMs ?? 0) / 1000)) } },
    );
  }

  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe dane." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (payload.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const contact = payload.contact ?? {};
  const fullName = contact.fullName?.trim() ?? "";
  const location = contact.location?.trim() ?? "";
  const phone = contact.phone?.trim() ?? "";
  const email = contact.email?.trim() ?? "";

  const errors: Record<string, string> = {};
  if (!fullName) errors.fullName = "Podaj imię i nazwisko.";
  if (!location) errors.location = "Podaj miejscowość realizacji.";
  if (!phone && !email) errors.contactMethod = "Podaj telefon lub adres e-mail.";
  if (phone && !isValidPhone(phone)) errors.phone = "Podaj poprawny numer telefonu.";
  if (email && !isValidEmail(email)) errors.email = "Podaj poprawny adres e-mail.";
  if (!payload.consentContact || !payload.consentPrivacy || !payload.consentProcessing) {
    errors.consents = "Wymagane zgody nie zostały zaznaczone.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const state: ConfiguratorState = {
    queryType: payload.queryType ?? "",
    objectType: payload.objectType ?? "",
    powerSystem: payload.powerSystem ?? {},
    unknownParameters: payload.unknownParameters ?? false,
    scope: payload.scope ?? [],
    documentTypes: payload.documentTypes ?? [],
    fileNames: payload.fileNames ?? [],
    contact: {
      fullName,
      company: contact.company ?? "",
      nip: contact.nip ?? "",
      phone,
      email,
      location,
      plannedDate: contact.plannedDate ?? "",
      notes: contact.notes ?? "",
    },
    consentContact: Boolean(payload.consentContact),
    consentPrivacy: Boolean(payload.consentPrivacy),
    consentProcessing: Boolean(payload.consentProcessing),
    honeypot: payload.honeypot ?? "",
  };

  try {
    await createLead(mapConfiguratorStateToLeadCreateInput(state));
  } catch (err) {
    console.error("[contact] failed to create lead:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { ok: false, error: "Nie udało się zapisać zgłoszenia. Spróbuj ponownie." },
      { status: 500 },
    );
  }

  // Legacy integration point kept as an additional side effect so any
  // existing external webhook consumer keeps working unchanged.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      console.error("CONTACT_WEBHOOK_URL delivery failed");
    }
  }

  return NextResponse.json({ ok: true });
}
