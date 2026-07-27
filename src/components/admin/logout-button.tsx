"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-sm border border-steel-light px-3 py-1.5 text-xs uppercase text-mist hover:border-alarm hover:text-paper"
    >
      Wyloguj
    </button>
  );
}
