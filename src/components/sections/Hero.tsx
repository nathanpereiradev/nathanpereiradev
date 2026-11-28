"use client";

import { motion, useReducedMotion } from "motion/react";
import { contact, profile, ui, whatsappHref } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { PillLink } from "@/components/ui/PillLink";
import { Portrait } from "@/components/ui/Portrait";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function Hero({ photoSrc }: { photoSrc: string | null }) {
  const { locale } = useLocale();
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_OUT_EXPO, delay },
  });

  return (
    <section
      id="inicio"
      className="flex min-h-dvh flex-col px-gutter pt-[calc(var(--nav-h)+48px)]"
    >
      <SectionLabel>{contact.availability[locale]}</SectionLabel>

      <h1 className="mt-10 font-display text-mega font-medium uppercase">
        {profile.name.split(" ").map((word, index) => (
          <motion.span key={word} className="block" {...rise(0.1 * index)}>
            {word}
          </motion.span>
        ))}
      </h1>

      <div className="mt-auto grid items-end gap-12 pt-16 md:grid-cols-12">
        <motion.div className="md:col-span-7" {...rise(0.25)}>
          <p className="font-display text-section font-semibold">{profile.title[locale]}</p>
          <p className="mt-6 max-w-[56ch] text-lead text-fg-muted">{profile.bio[locale]}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <PillLink href="/projetos">{ui.hero.ctaProjects[locale]}</PillLink>
            <PillLink href={whatsappHref(locale)} external variant="outline">
              {ui.hero.ctaWhatsapp[locale]}
            </PillLink>
          </div>
        </motion.div>

        <motion.div
          className="flex aspect-square w-full max-w-90 justify-center md:col-span-4 md:col-start-9 md:justify-self-end"
          {...rise(0.35)}
        >
          <Portrait tone="dark" alt={ui.portrait.alt[locale]} photoSrc={photoSrc} priority />
        </motion.div>
      </div>

      <div className="mt-16 flex flex-col gap-3 border-t border-line py-6 md:flex-row md:items-center md:gap-8">
        <p className="text-body text-fg-subtle">{ui.hero.trustedByLabel[locale]}</p>
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-body text-fg-muted">
          {profile.trustedBy.map((name, index) => (
            <li key={name} className="flex items-center gap-3">
              {index > 0 && <span aria-hidden className="text-fg-subtle">·</span>}
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
