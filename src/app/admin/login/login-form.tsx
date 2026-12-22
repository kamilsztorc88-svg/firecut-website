"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const inputClass =
  "rounded-sm border border-steel bg-anthracite px-3 py-2.5 text-paper focus:border-alarm focus:outline-none";

export function LoginForm({ linkExpired }: { linkExpired: boolean }) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(
    linkExpired ? "Link jest nieprawidłowy lub wygasł. Poproś o nowy." : null,
  );
  const [isSending, setIsSending] = useState(false);

  const [token, setToken] = useState("");
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const requestLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setEmailError(null);
    try {
      const res = await fetch("/api/admin/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) {
        setEmailError(body.error || "Nie udało się wysłać linku.");
        return;
      }
      setEmailSent(true);
    } catch {
      setEmailError("Brak połączenia z serwerem. Spróbuj ponownie.");
    } finally {
      setIsSending(false);
    }
  };

  const loginWithToken = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTokenError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) {
        setTokenError(body.error || "Nieprawidłowy token dostępu.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setTokenError("Brak połączenia z serwerem. Spróbuj ponownie.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="w-full max-w-sm rounded-lg border border-steel bg-graphite p-8">
      <h1 className="font-display text-lg font-bold uppercase text-paper">Panel FIRE CUT</h1>

      {emailSent ? (
        <div className="mt-4 text-sm text-mist" role="status">
          <p className="text-paper">Sprawdź skrzynkę.</p>
          <p className="mt-2">
            Jeśli <strong className="text-paper">{email}</strong> ma dostęp, wysłaliśmy tam link do
            logowania. Jest ważny 15 minut. Nie widzisz maila? Zajrzyj do spamu.
          </p>
          <button
            type="button"
            onClick={() => setEmailSent(false)}
            className="mt-4 text-xs text-mist underline hover:text-paper"
          >
            Wyślij ponownie lub zmień adres
          </button>
        </div>
      ) : (
        <form onSubmit={requestLink}>
          <p className="mt-2 text-sm text-mist">
            Podaj swój adres e-mail — wyślemy link do logowania. Bez hasła.
          </p>
          <label className="mt-6 flex flex-col gap-1.5 text-sm text-mist">
            Adres e-mail
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              autoFocus
              required
              className={inputClass}
            />
          </label>
          {emailError && <p className="mt-3 text-xs text-alarm">{emailError}</p>}
          <Button type="submit" variant="primary" className="mt-6 w-full">
            {isSending ? "Wysyłanie…" : "Wyślij link do logowania"}
          </Button>
        </form>
      )}

      <details className="mt-8 border-t border-steel pt-4 text-sm text-mist" open={Boolean(tokenError)}>
        <summary className="cursor-pointer text-xs hover:text-paper">Zaloguj tokenem dostępu</summary>
        <form onSubmit={loginWithToken} className="mt-4">
          <label className="flex flex-col gap-1.5">
            Token dostępu
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className={inputClass}
            />
          </label>
          {tokenError && <p className="mt-3 text-xs text-alarm">{tokenError}</p>}
          <Button type="submit" variant="outline" className="mt-4 w-full">
            {isLoggingIn ? "Logowanie…" : "Zaloguj"}
          </Button>
        </form>
      </details>
    </div>
  );
}
