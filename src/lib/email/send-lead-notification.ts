import type { Lead } from "@/types/lead";
import { siteConfig } from "@/lib/site-config";

/**
 * Sends a plain-text/HTML notification email via Resend's HTTP API using
 * `fetch` — no SDK dependency. Swapping providers later only means editing
 * this one function (e.g. Postmark/Mailgun/Brevo all expose an equally
 * simple JSON POST endpoint).
 *
 * Never sends the raw conversation transcript — only the AI-generated
 * summary and structured fields, per spec.
 */
export async function sendLeadNotification(lead: Lead): Promise<{ ok: boolean }> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const recipient = process.env.LEAD_NOTIFICATION_EMAIL;

  if (!apiKey || !recipient) {
    console.info(
      `[email] EMAIL_PROVIDER_API_KEY / LEAD_NOTIFICATION_EMAIL not configured — skipping notification for lead ${lead.leadNumber}`,
    );
    return { ok: true };
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const html = `
    <h2>Nowe zgłoszenie ${lead.leadNumber}</h2>
    <p><strong>Źródło:</strong> ${lead.source === "agent" ? "Agent AI" : "Formularz"}</p>
    <p><strong>Kategoria:</strong> ${lead.serviceCategory ?? "nieznana"}</p>
    <p><strong>Lokalizacja:</strong> ${lead.investmentLocation}</p>
    <p><strong>Kontakt:</strong> ${lead.customerName}${lead.companyName ? ` (${lead.companyName})` : ""}
      — ${[lead.phone, lead.email].filter(Boolean).join(" / ") || "brak danych kontaktowych"}</p>
    ${lead.aiSummary ? `<p><strong>Podsumowanie:</strong> ${lead.aiSummary}</p>` : ""}
    <p><a href="${siteUrl}/admin?lead=${lead.leadId}">Zobacz zgłoszenie w panelu</a></p>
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
        to: recipient,
        subject: `Nowe zgłoszenie ${lead.leadNumber} — ${lead.serviceCategory ?? "PWP"}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error(`[email] notification delivery failed for lead ${lead.leadNumber}: HTTP ${res.status}`);
      return { ok: false };
    }
    return { ok: true };
  } catch {
    console.error(`[email] notification delivery threw for lead ${lead.leadNumber}`);
    return { ok: false };
  }
}
