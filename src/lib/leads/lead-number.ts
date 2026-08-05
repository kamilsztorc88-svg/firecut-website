/** Human-readable lead number, e.g. FC-2026-000123. Pure function for easy testing. */
export function formatLeadNumber(counter: number, year: number = new Date().getFullYear()): string {
  return `FC-${year}-${String(counter).padStart(6, "0")}`;
}
