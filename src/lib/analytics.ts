type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    lintrk?: (...args: unknown[]) => void;
  }
}

/**
 * Central event tracking helper. Pushes to GA4/GTM's dataLayer and forwards
 * to Meta Pixel / LinkedIn Insight Tag when their scripts are loaded (see
 * components/analytics-scripts.tsx, gated behind NEXT_PUBLIC_* env vars).
 * Safe to call unconditionally — every branch checks the API exists first.
 */
export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });

  window.fbq?.("trackCustom", name, params);
  window.lintrk?.("track", { conversion_id: name });
}

export const analyticsEvents = {
  formSubmit: "form_submit",
  phoneClick: "phone_click",
  emailClick: "email_click",
  configuratorStart: "configurator_start",
  configuratorComplete: "configurator_complete",
  documentDownload: "document_download",
  videoPlay: "video_play",
} as const;
