"use client";

import { AnimatePresence, motion } from "motion/react";
import { ui, type Locale, type Project } from "@/data";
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

function ProjectCard({ project, locale, mediaSrc }: { project: Project; locale: Locale; mediaSrc: string | null }) {
  const meta = projectMeta(project);

  return (
    <ProjectLink
      project={project}
      className="group grid grid-cols-1 gap-3 rounded-card bg-surface p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-12"
    >
      <ProjectMediaFrame project={project} locale={locale} src={mediaSrc} className="bg-bg" />

      <div className="flex flex-col p-5 lg:col-span-5 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {meta !== null && <p className="font-mono text-label break-all text-fg-subtle">({meta})</p>}
          <ProjectBadges project={project} locale={locale} />
        </div>

        <h3 className="mt-8 font-display text-card font-semibold">{project.title[locale]}</h3>
        <p className="mt-4 max-w-[48ch] text-body text-fg-muted">{project.summary[locale]}</p>

        <ProjectFooter project={project} locale={locale} />
      </div>
    </ProjectLink>
  );
}

export function FeaturedProjects({ media }: { media: Readonly<Record<string, string | null>> }) {
  const { locale } = useLocale();
  const itemMotion = useProjectItemMotion();
  const { filter, setFilter, visible } = useProjectFilter();

  return (
    <section id="projetos" className="px-gutter py-section">
      <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <SectionLabel as="h2">{ui.projects.label[locale]}</SectionLabel>
        <ProjectFilterTabs locale={locale} value={filter} onValueChange={setFilter} />
      </Reveal>

      <ul className="mt-16 flex flex-col gap-16 lg:gap-50">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.id}
              {...itemMotion}
            >
              <ProjectCard project={project} locale={locale} mediaSrc={media[project.id] ?? null} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
