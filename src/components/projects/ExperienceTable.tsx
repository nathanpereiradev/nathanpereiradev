"use client";

import { experiences, ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectRow } from "./ProjectRow";

/** Tabela full-width `// Experiências` de `/projetos`. */
export function ExperienceTable() {
  const { locale } = useLocale();

  return (
    <section className="px-gutter pb-section">
      <SectionLabel as="h2">{ui.workIndex.experienceLabel[locale]}</SectionLabel>
      <Reveal>
        <ul className="mt-12">
          {experiences.map((experience, index) => (
            <ProjectRow key={experience.id} experience={experience} index={index} locale={locale} />
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
