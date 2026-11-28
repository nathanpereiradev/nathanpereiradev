"use client";

import { ArrowUp } from "lucide-react";
import { contact, profile, socials, ui, whatsappHref } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { MegaMarquee } from "@/components/ui/MegaMarquee";
import { Portrait } from "@/components/ui/Portrait";
import { SocialIcon } from "@/components/ui/SocialIcon";
import Magnet from "@/components/vendor/react-bits/Magnet";

/**
 * Footer "Reach Out" de tela cheia (fundo `footer` #DCDCD9), compartilhado por todas as rotas.
 * O marquee de trás é recortado pelo preenchimento do retrato; o da frente é só contorno
 * e cruza a silhueta por cima.
 */
export function FooterReachOut({ photoSrc }: { photoSrc: string | null }) {
  const { locale } = useLocale();
  const marquee = ui.footer.marquee[locale];

  const lines = [
    { label: ui.footer.labels.email[locale], value: contact.email, href: `mailto:${contact.email}`, external: false },
    { label: ui.footer.labels.whatsapp[locale], value: contact.whatsappDisplay, href: whatsappHref(locale), external: true },
    { label: ui.footer.labels.availability[locale], value: contact.availability[locale], href: null, external: false },
  ] as const;

  return (
    <footer
      id="contato"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-footer text-footer-fg [--stroke-color:var(--color-footer-fg)]"
    >
      {/* Palco: marquee atrás, retrato, marquee em contorno na frente */}
      <div className="pointer-events-none absolute inset-0 flex items-center">
        <MegaMarquee text={marquee} className="relative z-0 w-full" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[88%] justify-center">
        <Portrait tone="light" alt={ui.portrait.alt[locale]} photoSrc={photoSrc} />
      </div>
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
        <MegaMarquee text={marquee} variant="outline" className="w-full" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-30 mt-auto grid gap-10 px-gutter pt-[calc(var(--nav-h)+48px)] pb-8 md:grid-cols-12 md:items-end">
        <address className="flex flex-col gap-1 text-lead not-italic md:col-span-6">
          {lines.map((line) => (
            <p key={line.label}>
              <span className="font-semibold">{line.label}: </span>
              {line.href ? (
                <a
                  href={line.href}
                  {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {line.value}
                </a>
              ) : (
                line.value
              )}
            </p>
          ))}
        </address>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-5">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={social.id === "email" ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-2 text-lead focus-visible:outline-2 focus-visible:outline-accent"
              >
                <SocialIcon id={social.id} />
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="md:col-span-1 md:justify-self-end">
          <Magnet padding={60} magnetStrength={3} maxOffset={16}>
            <a
              href="#top"
              aria-label={ui.footer.backToTop[locale]}
              className="flex size-11 items-center justify-center rounded-full border border-footer-line bg-footer focus-visible:outline-2 focus-visible:outline-accent"
            >
              <ArrowUp aria-hidden="true" size={18} strokeWidth={1.5} />
            </a>
          </Magnet>
        </div>

        <p className="font-mono text-body text-footer-muted md:col-span-12">
          © {profile.name}. {ui.footer.rights[locale]}
        </p>
      </div>
    </footer>
  );
}
