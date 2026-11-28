"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { PillLink } from "@/components/ui/PillLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** O numeral ativo fica no lugar; os anteriores saem para cima e os seguintes para baixo. */
function numeralOffset(index: number, active: number, reduce: boolean | null): number {
  if (reduce || index === active) return 0;
  return index < active ? -40 : 40;
}

export function Services() {
  const { locale } = useLocale();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const groupRefs = useRef<(HTMLElement | null)[]>([]);

  // O grupo que cruza o centro da viewport vira o ativo.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            setActive(Number(entry.target.dataset.index));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const element of groupRefs.current) if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicos" className="px-gutter py-section">
      <SectionLabel as="h2">{ui.services.label[locale]}</SectionLabel>

      <div className="mt-16 grid gap-16 md:grid-cols-12 md:gap-5">
        <div aria-hidden="true" className="hidden md:col-span-4 md:block">
          <div className="sticky top-[calc(var(--nav-h)+40px)] font-numeral text-numeral type-stroke-strong">
            <span className="invisible">00</span>
            {services.map((service, index) => (
              <motion.span
                key={service.id}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: index === active ? 1 : 0, y: numeralOffset(index, active, reduce) }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                {service.number}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-[clamp(180px,15vw,220px)] md:col-span-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              ref={(element) => {
                groupRefs.current[index] = element;
              }}
              data-index={index}
              onPointerEnter={() => setActive(index)}
            >
              <Reveal>
                <p className="font-mono text-label text-fg-subtle md:hidden">{service.number}</p>
                <h3 className="mt-2 font-display text-section font-semibold md:mt-0">{service.title[locale]}</h3>
                <p className="mt-6 max-w-[56ch] text-lead text-fg-muted">{service.description[locale]}</p>
              </Reveal>

              <ul className="mt-12">
                {service.items[locale].map((item, itemIndex) => (
                  <li
                    key={item}
                    className="group relative flex min-h-(--row-h) items-center justify-between gap-6 border-t border-line px-6 py-4 last:border-b"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out-expo group-hover:scale-x-100"
                    />
                    <span className="font-display text-label font-semibold transition-transform duration-300 ease-out-expo group-hover:translate-x-2">
                      {item}
                    </span>
                    <span className="flex shrink-0 items-center gap-4 font-mono text-label text-fg-subtle">
                      {String(itemIndex + 1).padStart(2, "0")}
                      <ArrowUpRight
                        aria-hidden="true"
                        size={18}
                        strokeWidth={1.5}
                        className="-translate-x-1 translate-y-1 text-accent opacity-0 transition duration-300 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                      />
                    </span>
                  </li>
                ))}
              </ul>

              <PillLink href={service.cta.href[locale]} external variant="outline" className="mt-10">
                {service.cta.label[locale]}
              </PillLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
