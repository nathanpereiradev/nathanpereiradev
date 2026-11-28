"use client";

import { experiences, techStack, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { formatPeriod } from "@/lib/period";

/** `// Trajetória` (experiências) seguida da Stack Técnica em 3 grupos. */
export function Timeline() {
  const { locale } = useLocale();

  return (
    <section className="px-gutter pb-section">
      <SectionLabel as="h2">{ui.timeline.label[locale]}</SectionLabel>

      <ol className="mt-12">
        {experiences.map((experience) => (
          <li
            key={experience.id}
            className="grid gap-4 border-t border-line py-8 last:border-b md:grid-cols-12 md:gap-5"
          >
            <p className="font-mono text-label text-fg-subtle md:col-span-3">
              {formatPeriod(experience.period, locale)}
            </p>
            <div className="md:col-span-4">
              <h3 className="font-display text-card font-semibold">{experience.company}</h3>
              <p className="mt-1 text-lead text-fg-muted">{experience.role[locale]}</p>
              {experience.clients.length > 0 && (
                <p className="mt-3 font-mono text-body text-fg-subtle">{experience.clients.join(" · ")}</p>
              )}
            </div>
            {experience.stack.length > 0 && (
              <p className="text-body text-fg-muted md:col-span-5">{experience.stack.join(" / ")}</p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-section">
        <SectionLabel>{ui.timeline.techStackLabel[locale]}</SectionLabel>
        <Reveal className="mt-12 grid border-line md:grid-cols-3 md:border-l">
          {techStack.map((group) => (
            <div key={group.id} className="border-t border-line py-8 md:border-r md:px-6">
              <h3 className="font-display text-label font-semibold">{group.label[locale]}</h3>
              <ul className="mt-6">
                {group.items.map((item) => (
                  <li key={item} className="border-t border-line py-3 text-body text-fg-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
