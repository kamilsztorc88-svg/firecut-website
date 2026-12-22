import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { defaultOgImage, defaultOpenGraph } from "@/lib/seo";
import { serializeJsonLd, siteJsonLdGraph } from "@/lib/structured-data";
import { SiteChrome } from "@/components/site-chrome";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.tagline,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "wyłączniki PWP",
    "wyłącznik przeciwpożarowy prądu",
    "przeciwpożarowy wyłącznik prądu",
    "zestawy PWP",
    "certyfikowany wyłącznik PWP",
    "wyłącznik PWP CNBOP",
    "dopuszczenie jednostkowe PWP",
    "produkcja wyłączników PWP",
    "projekt wyłącznika przeciwpożarowego",
    "uzgodnienie PWP z rzeczoznawcą",
  ],
  // Celowo BRAK `alternates.canonical` w layoucie: Next.js dziedziczyłby go do
  // każdej podstrony i wskazywał na stronę główną. Canonical i og:url ustawia
  // każda strona sama przez buildPageMetadata() z lib/seo.ts.
  openGraph: {
    ...defaultOpenGraph,
    title: siteConfig.tagline,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.tagline,
    description: siteConfig.description,
    images: [defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper antialiased">
        <SiteChrome>{children}</SiteChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLdGraph) }}
        />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
