"use client";

import { profile, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import LogoLoop, { type LogoItem } from "@/components/vendor/react-bits/LogoLoop";

/** Nomes em texto (sem logos de terceiros): a faixa é tipográfica. */
const companies: LogoItem[] = profile.trustedBy.map((name) => ({ node: name, title: name }));

/** Faixa de empresas e clientes em loop; `muted={0}` evita animar `filter`. */
export function CompaniesLoop() {
  const { locale } = useLocale();
  const label = ui.hero.trustedByLabel[locale];

  return (
    <section aria-label={label} className="border-y border-line py-16">
      <p className="px-gutter text-body text-fg-subtle">{label}</p>
      <LogoLoop
        logos={companies}
        speed={60}
        gap={64}
        logoHeight={32}
        scrollBoost={0.2}
        muted={0}
        fadeOut
        fadeOutWidth={0.14}
        pauseOnHover={false}
        draggable={false}
        ariaLabel={label}
        className="mt-10"
        renderItem={(item, key) => (
          <span key={key} className="font-display text-card font-semibold whitespace-nowrap">
            {"node" in item ? item.node : null}
          </span>
        )}
      />
    </section>
  );
}
