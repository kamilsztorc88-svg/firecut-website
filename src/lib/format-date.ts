/** "2026-12-23" → "23 grudnia 2026" (strefa UTC, żeby data nie przesuwała się o dzień). */
export function formatPolishDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
