"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

export function TrackedLink({
  event,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: string; children: ReactNode }) {
  return (
    <a {...props} onClick={() => trackEvent(event)}>
      {children}
    </a>
  );
}
