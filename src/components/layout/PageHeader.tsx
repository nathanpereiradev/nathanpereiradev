"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ui, type RouteId } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * H1 revelado palavra a palavra: cada palavra sobe de `translateY(100%)` dentro de
 * uma máscara `overflow-hidden`, com 60ms de defasagem. Reduced motion: só fade.
 */
function MaskedTitle({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <h1 className="mt-10 font-display text-display font-semibold">
      {/* `key` pelo texto: trocar o idioma refaz a entrada. Espaços reais entre as palavras mantêm o texto acessível. */}
      <span key={text}>
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            {index > 0 && " "}
            {/* pb/-mb: a máscara não corta descendentes (line-height 0.9). */}
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? { opacity: 0, y: "0%" } : { y: "100%" }}
                animate={reduce ? { opacity: 1, y: "0%" } : { y: "0%" }}
                transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.15 + index * 0.06 }}
              >
                {word}
              </motion.span>
            </span>
          </Fragment>
        ))}
      </span>
    </h1>
  );
}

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
      <MaskedTitle text={copy.title[locale]} />
      <Reveal>
        <p className="mt-8 max-w-[28ch] font-display text-card font-semibold text-fg-muted">
          {copy.lead[locale]}
        </p>
      </Reveal>
    </header>
  );
}
