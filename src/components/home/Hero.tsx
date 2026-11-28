"use client";

import { profile, socials, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { MegaMarquee } from "@/components/ui/MegaMarquee";
import { Portrait } from "@/components/ui/Portrait";
import { SocialIcon } from "@/components/ui/SocialIcon";

/**
 * Hero de tela cheia: marquee sólido atrás do retrato (recortado pelo preenchimento
 * do avatar) e marquee em contorno cruzando a silhueta por cima.
 */
export function Hero({ photoSrc }: { photoSrc: string | null }) {
  const { locale } = useLocale();
  const titleWords = profile.title[locale].split(" ");
  const titleLastWord = titleWords.pop();

  return (
    <section
      id="inicio"
      className="relative isolate flex h-dvh min-h-[560px] flex-col overflow-hidden [--stroke-color:var(--color-fg)]"
    >
      <h1 className="sr-only">
        {profile.name}, {profile.title[locale]}
      </h1>

      {/* Palco: marquee sólido, retrato, marquee em contorno */}
      <div className="pointer-events-none absolute inset-0 flex items-center pt-(--nav-h)">
        <MegaMarquee text={ui.hero.marquee} className="w-full" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-48 z-10 flex h-[60%] justify-center md:bottom-0 md:h-[86%]">
        <Portrait tone="dark" alt={ui.portrait.alt[locale]} photoSrc={photoSrc} priority />
      </div>
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center pt-(--nav-h)">
        <MegaMarquee text={ui.hero.marquee} variant="outline" className="w-full" />
      </div>

      {/* Cantos inferiores */}
      <div className="relative z-30 mt-auto flex flex-col gap-8 px-gutter pb-8 md:flex-row md:items-end md:justify-between">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 md:flex-col">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                {...(social.id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 text-lead text-fg-muted transition-colors duration-300 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
              >
                <SocialIcon id={social.id} />
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="font-display text-card font-semibold md:text-right">
          <span className="block">{titleWords.join(" ")}</span>
          <span className="block">{titleLastWord}</span>
        </p>
      </div>
    </section>
  );
}
