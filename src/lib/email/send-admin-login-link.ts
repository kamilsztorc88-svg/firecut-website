import { siteConfig } from "@/lib/site-config";

/** Emails a one-time admin login link via Resend (same provider/key as lead notifications). */
export async function sendAdminLoginLink(email: string, link: string): Promise<{ ok: boolean }> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  if (!apiKey) {
    console.info("[email] EMAIL_PROVIDER_API_KEY not configured — admin login link not sent");
    return { ok: false };
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const html = `
    <h2>Logowanie do panelu FIRE CUT</h2>
    <p>Kliknij przycisk, aby zalogować się do panelu. Link jest ważny 15 minut.</p>
    <p><a href="${link}" style="display:inline-block;padding:12px 24px;background:#d4121a;color:#fff;text-decoration:none;border-radius:4px;font-weight:bold">Zaloguj do panelu</a></p>
    <p style="color:#666;font-size:12px">Jeśli to nie Ty prosiłeś o logowanie, zignoruj tę wiadomość.</p>
  `.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `FIRE CUT <zgloszenia@${new URL(siteUrl).hostname}>`,
        to: email,
        subject: "Link do logowania — panel FIRE CUT",
        html,
      }),
    });
    if (!res.ok) {
      console.error(`[email] admin login link failed: HTTP ${res.status}`);
      return { ok: false };
    }
    return { ok: true };
  } catch {
    console.error("[email] admin login link threw");
    return { ok: false };
  }
}
