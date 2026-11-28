import { ui, type Locale, type Period } from "@/data";

/** `2022 — 2025`, ou `2025 — Atual` para a posição em curso. */
export function formatPeriod(period: Period, locale: Locale): string {
  const end = period.end ? period.end.slice(0, 4) : ui.timeline.current[locale];
  return `${period.start.slice(0, 4)} — ${end}`;
}
