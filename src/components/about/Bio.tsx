"use client";

import { profile, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/ui/Reveal";

/** Primeira frase da bio vira o destaque; o restante vai para a coluna de apoio. */
function splitBio(bio: string): [string, string] {
  const [lead = bio, ...rest] = bio.split(/(?<=\.)\s+/);
  return [lead, rest.join(" ")];
}

export function Bio({ photoSrc }: { photoSrc: string | null }) {
  const { locale } = useLocale();
  const [lead, rest] = splitBio(profile.bio[locale]);

  return (
    <section className="grid gap-16 px-gutter pb-section md:grid-cols-12 md:gap-5">
      <Reveal className="md:col-span-8">
        <p className="font-display text-section font-semibold">{lead}</p>
        <div className="mt-16 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 sm:gap-5">
          <p className="max-w-[48ch] text-body text-fg-muted">{rest}</p>
          <p className="max-w-[48ch] text-body text-fg-muted">{ui.about.support[locale]}</p>
        </div>
      </Reveal>

      <div className="flex h-[420px] justify-center md:col-span-4 md:h-[480px] md:justify-end">
        <Portrait tone="dark" alt={ui.portrait.alt[locale]} photoSrc={photoSrc} />
      </div>
    </section>
  );
}
