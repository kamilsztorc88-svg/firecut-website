import type { ConfiguratorState } from "@/types/configurator";
import { timingOptions } from "@/data/configurator";

type Contact = ConfiguratorState["contact"];

export function StepContact({
  contact,
  onContactChange,
  consentContact,
  consentPrivacy,
  consentProcessing,
  onConsentChange,
  honeypot,
  onHoneypotChange,
  errors,
}: {
  contact: Contact;
  onContactChange: (key: keyof Contact, value: string) => void;
  consentContact: boolean;
  consentPrivacy: boolean;
  consentProcessing: boolean;
  onConsentChange: (key: "consentContact" | "consentPrivacy" | "consentProcessing", value: boolean) => void;
  honeypot: string;
  onHoneypotChange: (value: string) => void;
  errors: Record<string, string>;
}) {
  const field = (
    key: keyof Contact,
    label: string,
    type: string = "text",
    required = false,
  ) => (
    <label className="flex flex-col gap-1.5 text-sm text-mist">
      {label}
      {required && <span className="sr-only">wymagane</span>}
      <input
        type={type}
        value={contact[key]}
        onChange={(e) => onContactChange(key, e.target.value)}
        aria-invalid={Boolean(errors[key])}
        className={`rounded-md border bg-anthracite px-3 py-2.5 text-paper focus:outline-none ${
          errors[key] ? "border-alarm" : "border-steel focus:border-alarm"
        }`}
      />
      {errors[key] && <span className="text-xs text-alarm">{errors[key]}</span>}
    </label>
  );

  return (
    <div>
      <h3 className="font-display text-lg font-semibold uppercase text-paper">Dane kontaktowe</h3>
      <p className="mt-1 text-sm text-mist">Podaj dane, na które przygotujemy odpowiedź.</p>

      {/* Honeypot — hidden from real users, catches basic bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Zostaw puste
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => onHoneypotChange(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {field("fullName", "Imię i nazwisko *")}
        {field("company", "Firma")}
        {field("nip", "NIP")}
        {field("phone", "Numer telefonu")}
        {field("email", "Adres e-mail", "email")}
        {field("location", "Miejscowość realizacji *")}
        <label className="flex flex-col gap-1.5 text-sm text-mist">
          Planowany termin
          <select
            value={contact.plannedDate}
            onChange={(e) => onContactChange("plannedDate", e.target.value)}
            className="rounded-md border border-steel bg-anthracite px-3 py-2.5 text-paper focus:border-alarm focus:outline-none"
          >
            <option value="">Wybierz</option>
            {timingOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 flex flex-col gap-1.5 text-sm text-mist">
        Dodatkowe informacje
        <textarea
          rows={3}
          value={contact.notes}
          onChange={(e) => onContactChange("notes", e.target.value)}
          className="rounded-md border border-steel bg-anthracite px-3 py-2.5 text-paper focus:border-alarm focus:outline-none"
        />
      </label>

      {errors.contactMethod && (
        <p className="mt-3 text-xs text-alarm">{errors.contactMethod}</p>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t border-steel pt-6">
        <label className="flex items-start gap-2.5 text-xs text-mist">
          <input
            type="checkbox"
            checked={consentContact}
            onChange={(e) => onConsentChange("consentContact", e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[var(--color-alarm)]"
          />
          Wyrażam zgodę na kontakt w sprawie zgłoszenia. *
        </label>
        <label className="flex items-start gap-2.5 text-xs text-mist">
          <input
            type="checkbox"
            checked={consentProcessing}
            onChange={(e) => onConsentChange("consentProcessing", e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[var(--color-alarm)]"
          />
          Wyrażam zgodę na przetwarzanie danych w celu przygotowania oferty. *
        </label>
        <label className="flex items-start gap-2.5 text-xs text-mist">
          <input
            type="checkbox"
            checked={consentPrivacy}
            onChange={(e) => onConsentChange("consentPrivacy", e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[var(--color-alarm)]"
          />
          Zapoznałem się z{" "}
          <a href="/polityka-prywatnosci" target="_blank" className="text-alarm underline">
            polityką prywatności
          </a>
          . *
        </label>
        {errors.consents && <p className="text-xs text-alarm">{errors.consents}</p>}
      </div>

      {/* CAPTCHA insertion point — enable via NEXT_PUBLIC_ENABLE_CAPTCHA and
          render the chosen provider's widget here before production launch. */}
      {process.env.NEXT_PUBLIC_ENABLE_CAPTCHA === "true" && (
        <div className="mt-6 rounded-md border border-dashed border-steel-light p-4 text-xs text-mist-dim">
          Miejsce na widżet CAPTCHA.
        </div>
      )}
    </div>
  );
}
