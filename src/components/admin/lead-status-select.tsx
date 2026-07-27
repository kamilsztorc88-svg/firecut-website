"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LEAD_STATUSES, type LeadStatus } from "@/types/lead";

export function LeadStatusSelect({ leadId, status }: { leadId: string; status: LeadStatus }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = async (next: LeadStatus) => {
    setValue(next);
    setIsSaving(true);
    try {
      const res = await fetch(`/api/leads/${leadId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (!res.ok) throw new Error();
      router.refresh();
    } catch {
      setValue(status);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <select
      value={value}
      disabled={isSaving}
      onChange={(e) => handleChange(e.target.value as LeadStatus)}
      className="rounded-sm border border-steel bg-anthracite px-2 py-1.5 text-xs text-paper focus:border-alarm focus:outline-none disabled:opacity-50"
    >
      {LEAD_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
