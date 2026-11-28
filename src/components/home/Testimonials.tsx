"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { recommendations as data, ui, type Recommendation } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Tipo largo: `authorRole` é opcional e ainda não existe nos dados.
const recommendations: readonly Recommendation[] = data;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");
}

/**
 * Depoimentos com seletor de monogramas. Todas as citações ocupam a mesma célula
 * do grid (a altura é a da maior), então a troca não desloca o layout: só
 * `opacity` + `translateY(12px)`.
 */
export function Testimonials() {
  const { locale } = useLocale();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="recomendacoes" className="px-gutter py-section">
      <div className="flex items-baseline justify-between gap-6">
        <SectionLabel as="h2">{ui.testimonials.label[locale]}</SectionLabel>
        <p className="font-mono text-label" aria-live="polite">
          <span className="text-accent">{pad(active + 1)}</span>
          <span className="text-fg-subtle">/{pad(recommendations.length)}</span>
        </p>
      </div>

      <Reveal className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-5">
        <div className="grid lg:col-span-10">
          {recommendations.map((recommendation, index) => {
            const quote = recommendation.quote[locale];
            const isActive = index === active;
            return (
              <motion.figure
                key={recommendation.id}
                aria-hidden={!isActive}
                className={cn("[grid-area:1/1]", !isActive && "pointer-events-none")}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0, y: isActive || reduce ? 0 : 12 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                <blockquote className="font-display text-section leading-[1.1] font-medium">
                  <p>
                    {quote.lead} <span className="text-accent">{quote.highlight}</span>
                  </p>
                </blockquote>
                <figcaption className="mt-10">
                  <p className="font-display text-label font-semibold">
                    <span aria-hidden="true">{"// "}</span>
                    {recommendation.author}
                  </p>
                  {recommendation.authorRole && (
                    <p className="mt-1 text-body text-fg-muted">{recommendation.authorRole[locale]}</p>
                  )}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        <ul className="flex gap-4 lg:col-span-2 lg:flex-col lg:items-end">
          {recommendations.map((recommendation, index) => {
            const isActive = index === active;
            return (
              <li key={recommendation.id}>
                <button
                  type="button"
                  aria-label={recommendation.author}
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                  className={cn(
                    "flex size-18 items-center justify-center rounded-full border-2 bg-surface font-mono text-label transition-opacity duration-300 ease-out-expo hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                    isActive ? "border-accent opacity-100" : "border-transparent opacity-50",
                  )}
                >
                  {initials(recommendation.author)}
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
