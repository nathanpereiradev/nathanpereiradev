"use client";

import { contact, socials, ui, whatsappHref } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialIcon } from "@/components/ui/SocialIcon";

const LINK_CLASS =
  "inline-flex items-center gap-2 transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent";

/** Coluna complementar do `/contato`: canais diretos, local e redes. */
export function ContactInfo() {
  const { locale } = useLocale();
  const labels = ui.footer.labels;

  const lines = [
    { label: labels.whatsapp[locale], value: contact.whatsappDisplay, href: whatsappHref(locale), external: true },
    { label: labels.email[locale], value: contact.email, href: `mailto:${contact.email}`, external: false },
    { label: labels.availability[locale], value: contact.availability[locale], href: null, external: false },
  ] as const;

  return (
    <aside className="flex flex-col gap-16">
      <dl>
        {lines.map((line) => (
          <div key={line.label} className="border-t border-line py-5 last:border-b">
            <dt className="text-body text-fg-muted">{line.label}</dt>
            <dd className="mt-1 text-lead break-all">
              {line.href ? (
                <a
                  href={line.href}
                  {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={LINK_CLASS}
                >
                  {line.value}
                </a>
              ) : (
                line.value
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div>
        <SectionLabel>{ui.contactInfo.socialsLabel[locale]}</SectionLabel>
        <ul className="mt-6">
          {socials.map((social) => (
            <li key={social.id} className="border-t border-line py-4 last:border-b">
              <a
                href={social.href}
                {...(social.id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className={`${LINK_CLASS} w-full justify-between text-lead`}
              >
                <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
                  <SocialIcon id={social.id} />
                  {social.label}
                </span>
                <span className="truncate font-mono text-body text-fg-subtle">{social.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
