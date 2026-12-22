import type { Lead } from "@/types/lead";
import { siteConfig } from "@/lib/site-config";

/**
 * Sends the customer-facing confirmation email summarizing their inquiry,
 * via the same Resend HTTP API / API key as send-lead-notification.ts.
 * Skips silently if no provider key is configured or the lead has no email
 * (phone-only leads can't receive this).
 */
export async function sendCustomerConfirmation(lead: Lead): Promise<{ ok: boolean }> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;

  if (!apiKey || !lead.email) {
    return { ok: true };
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const scopeList = lead.requestedScope.length
    ? `<ul>${lead.requestedScope.map((item) => `<li>${item}</li>`).join("")}</ul>`
    : "";

  const html = `
    <h2>Dziękujemy za zgłoszenie, ${lead.customerName}</h2>
    <p>Otrzymaliśmy zgłoszenie <strong>${lead.leadNumber}</strong> i wkrótce się z Tobą skontaktujemy.</p>
    <h3>Podsumowanie zgłoszenia</h3>
    <p><strong>Kategoria:</strong> ${lead.serviceCategory ?? "nieznana"}</p>
    <p><strong>Lokalizacja realizacji:</strong> ${lead.investmentLocation}</p>
    ${scopeList ? `<p><strong>Zakres:</strong></p>${scopeList}` : ""}
    ${lead.aiSummary ? `<p><strong>Opis zapytania:</strong> ${lead.aiSummary}</p>` : ""}
    <p>W razie pytań odpowiedz na tego maila lub zadzwoń: <a href="${siteConfig.contact.phoneHref}">${siteConfig.contact.phone}</a>.</p>
    <p>Pozdrawiamy,<br/>Zespół ${siteConfig.company.legalName}</p>
  `.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `FIRE CUT <zgloszenia@${new URL(siteUrl).hostname}>`,
        to: lead.email,
        reply_to: siteConfig.contact.email,
        subject: `Potwierdzenie zgłoszenia ${lead.leadNumber} — FIRE CUT`,
        html,
      }),
    });
    if (!res.ok) {
      console.error(`[email] customer confirmation failed for lead ${lead.leadNumber}: HTTP ${res.status}`);
      return { ok: false };
    }
    return { ok: true };
  } catch {
    console.error(`[email] customer confirmation threw for lead ${lead.leadNumber}`);
    return { ok: false };
  }
}
