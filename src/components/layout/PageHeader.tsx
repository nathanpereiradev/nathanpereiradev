"use client";

import { ui, type RouteId } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Cabeçalho editorial das páginas internas: label `//`, H1 `text-display` (120px)
 * e lead em 32px. Medidas da referência (`Work Index` / `Reach Out`).
 */
export function PageHeader({ page }: { page: Exclude<RouteId, "home"> }) {
  const { locale } = useLocale();
  const copy = ui.pages[page];

  return (
    <header className="px-gutter pt-[calc(var(--nav-h)+120px)] pb-section">
      <SectionLabel>{copy.label[locale]}</SectionLabel>
      <Reveal>
        <h1 className="mt-10 font-display text-display font-semibold">{copy.title[locale]}</h1>
        <p className="mt-8 max-w-[28ch] font-display text-card font-semibold text-fg-muted">
          {copy.lead[locale]}
        </p>
      </Reveal>
    </header>
  );
}
