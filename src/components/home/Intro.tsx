"use client";

import { routeHref, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { MagneticPill } from "@/components/ui/MagneticPill";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import SplitText from "@/components/vendor/react-bits/SplitText";

export function Intro() {
  const { locale } = useLocale();

  return (
    <section id="intro" className="grid gap-y-12 px-gutter py-section md:grid-cols-12 md:gap-x-5">
      <div className="md:col-span-12">
        <SectionLabel as="h2">{ui.intro.label[locale]}</SectionLabel>
      </div>

      {/* `trigger="view"` do SplitText já dispara uma única vez (ScrollTrigger `once`). */}
      <SplitText
        text={ui.intro.statement[locale]}
        tag="p"
        effect="rise"
        splitType="words"
        trigger="view"
        textAlign="left"
        delay={30}
        duration={0.8}
        className="font-display text-section font-semibold md:col-span-11 lg:col-span-10"
      />

      <Reveal className="flex flex-col gap-10 md:col-span-6 md:col-start-7 lg:col-span-4 lg:col-start-8">
        <p className="max-w-[44ch] text-body text-fg-muted">{ui.intro.support[locale]}</p>
        <div>
          <MagneticPill href={routeHref("projetos")}>{ui.intro.cta[locale]}</MagneticPill>
        </div>
      </Reveal>
    </section>
  );
}
