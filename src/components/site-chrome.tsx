"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { ChatWidgetProvider } from "@/components/chat/chat-widget-provider";

/**
 * The marketing site's chrome (nav, footer, AI sales widget) wraps every
 * page except /admin — the internal leads panel gets a clean, distraction-
 * free shell instead (see app/admin/layout.tsx).
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <ChatWidgetProvider />
    </>
  );
}
