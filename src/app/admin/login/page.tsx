"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const body = await res.json();
      if (!res.ok || !body.ok) {
        setError(body.error || "Nieprawidłowy token dostępu.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Brak połączenia z serwerem. Spróbuj ponownie.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg border border-steel bg-graphite p-8"
      >
        <h1 className="font-display text-lg font-bold uppercase text-paper">Panel FIRE CUT</h1>
        <p className="mt-2 text-sm text-mist">Podaj token dostępu administratora.</p>

        <label className="mt-6 flex flex-col gap-1.5 text-sm text-mist">
          Token dostępu
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            autoFocus
            className="rounded-sm border border-steel bg-anthracite px-3 py-2.5 text-paper focus:border-alarm focus:outline-none"
          />
        </label>

        {error && <p className="mt-3 text-xs text-alarm">{error}</p>}

        <Button type="submit" variant="primary" className="mt-6 w-full">
          {isSubmitting ? "Logowanie…" : "Zaloguj"}
        </Button>
      </form>
    </div>
  );
}
