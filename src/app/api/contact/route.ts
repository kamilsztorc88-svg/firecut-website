import { NextResponse } from "next/server";
import { isValidEmail, isValidPhone } from "@/lib/validation";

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

export async function POST(request: Request) {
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

  // Integration point: forward `payload` to CRM/e-mail/CRM webhook here.
  // Configure the destination via environment variables (e.g. CONTACT_WEBHOOK_URL)
  // and swap this block for the real integration before going live.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Swallow delivery errors so the user still gets a clear confirmation;
      // log to server-side monitoring once one is configured.
      console.error("CONTACT_WEBHOOK_URL delivery failed");
    }
  } else {
    console.info("[contact] no CONTACT_WEBHOOK_URL configured — payload received:", payload);
  }

  return NextResponse.json({ ok: true });
}
