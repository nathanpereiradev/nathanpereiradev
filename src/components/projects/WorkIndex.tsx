"use client";

import { AnimatePresence, motion } from "motion/react";
import { projects, ui, type Locale, type Project } from "@/data";
import { ProjectFilterTabs, useProjectFilter, useProjectItemMotion } from "@/components/projects/ProjectFilter";
import {
  ProjectBadges,
  ProjectFooter,
  ProjectLink,
  ProjectMediaFrame,
  projectMeta,
} from "@/components/projects/ProjectLink";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Índice `01..04` fixo pela ordem em `projects`, independente do filtro. */
function indexOf(project: Project): string {
  return String(projects.findIndex((item) => item.id === project.id) + 1).padStart(2, "0");
}

/** Linha split full-width: mídia (7/12) e texto (5/12), separadas por hairline. */
function WorkItem({ project, locale, mediaSrc }: { project: Project; locale: Locale; mediaSrc: string | null }) {
  const meta = projectMeta(project);

  return (
    <ProjectLink
      project={project}
      className="group grid gap-8 py-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-12 lg:gap-5 lg:py-16"
    >
      <ProjectMediaFrame project={project} locale={locale} src={mediaSrc} className="bg-surface" />

      <div className="flex flex-col lg:col-span-5 lg:pl-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-label text-fg-subtle">
            <span className="text-accent">{indexOf(project)}</span>
            {meta !== null && <span className="break-all"> ({meta})</span>}
          </p>
          <ProjectBadges project={project} locale={locale} />
        </div>

        <h3 className="mt-8 font-display text-section font-semibold">{project.title[locale]}</h3>
        <p className="mt-6 max-w-[48ch] text-lead text-fg-muted">{project.summary[locale]}</p>

        <ProjectFooter project={project} locale={locale} />
      </div>
    </ProjectLink>
  );
}

export function WorkIndex({ media }: { media: Readonly<Record<string, string | null>> }) {
  const { locale } = useLocale();
  const itemMotion = useProjectItemMotion();
  const { filter, setFilter, visible } = useProjectFilter();

  return (
    <section className="px-gutter pb-section">
      <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <SectionLabel as="h2">{ui.projects.label[locale]}</SectionLabel>
        <ProjectFilterTabs locale={locale} value={filter} onValueChange={setFilter} />
      </Reveal>

      <ul className="mt-12 border-b border-line">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.id}
              {...itemMotion}
              className="border-t border-line"
            >
              <WorkItem project={project} locale={locale} mediaSrc={media[project.id] ?? null} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
