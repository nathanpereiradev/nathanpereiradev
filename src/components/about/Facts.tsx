"use client";

import { facts, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import CountUp from "@/components/vendor/react-bits/CountUp";

/**
 * `// Fatos`: numeral vazado (Archivo Narrow) em `roll` à esquerda, título e descrição à direita.
 * Todos os valores têm um dígito, então `from={0}` mantém a mesma contagem de colunas
 * (DESIGN.md §5). Com reduced motion o CountUp vai direto ao valor final.
 */
export function Facts() {
  const { locale } = useLocale();

  return (
    <section className="px-gutter pb-section">
      <SectionLabel as="h2">{ui.facts.label[locale]}</SectionLabel>

      <ul className="mt-12">
        {facts.map((fact) => (
          <li
            key={fact.id}
            className="grid gap-6 border-t border-line py-10 last:border-b md:grid-cols-12 md:items-center md:gap-5"
          >
            <p className="font-numeral text-numeral type-stroke-strong md:col-span-5">
              <CountUp
                to={fact.value}
                from={0}
                mode="roll"
                easing="expo"
                duration={1.6}
                suffix={"suffix" in fact ? fact.suffix : ""}
              />
            </p>
            <Reveal className="md:col-span-7">
              <h3 className="font-display text-section font-semibold">{fact.title[locale]}</h3>
              <p className="mt-6 max-w-[48ch] text-lead text-fg-muted">{fact.description[locale]}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
