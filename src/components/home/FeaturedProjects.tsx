"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects, routeHref, ui, type Locale, type Project, type ProjectBadge, type ProjectFilter } from "@/data";
import { VIEW_CURSOR_ATTR } from "@/components/cursor/ViewCursor";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { useLocale } from "@/components/providers/LocaleProvider";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DirectionAwareTabs } from "@/components/vendor/cult-ui/direction-aware-tabs";
import { EASE_OUT_EXPO } from "@/lib/motion";

function matches(project: Project, filter: ProjectFilter): boolean {
  return filter === "all" || project.kind === filter;
}

/** Corporativos levam `NDA`; subdomínios mostram o status (`Live` / `Em breve`). */
function badgesOf(project: Project): ProjectBadge[] {
  return project.kind === "corporate-case" ? ["nda"] : [project.status];
}

/** Projeto publicado abre o site; os demais levam ao índice `/projetos`. */
function CardLink({ project, className, children }: { project: Project; className: string; children: ReactNode }) {
  if (project.status === "live" && project.url) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={className} {...VIEW_CURSOR_ATTR}>
        {children}
      </a>
    );
  }
  return (
    <TransitionLink href={routeHref("projetos")} className={className} {...VIEW_CURSOR_ATTR}>
      {children}
    </TransitionLink>
  );
}

function ProjectCard({ project, locale, mediaSrc }: { project: Project; locale: Locale; mediaSrc: string | null }) {
  const isPhone = project.media.device === "iphone";
  const meta = project.year ?? (project.url ? new URL(project.url).hostname : null);

  return (
    <CardLink
      project={project}
      className="group grid grid-cols-1 gap-3 rounded-card bg-surface p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:grid-cols-12"
    >
      <div className="relative aspect-square overflow-hidden rounded-media bg-bg sm:aspect-4/3 lg:col-span-7">
        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
          <div className={isPhone ? "aspect-715/1496 h-[84%]" : "w-[84%]"}>
            <ProjectMedia project={project} locale={locale} src={mediaSrc} />
          </div>
        </div>
      </div>

      <div className="flex flex-col p-5 lg:col-span-5 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {meta !== null && <p className="font-mono text-label break-all text-fg-subtle">({meta})</p>}
          <ul className="flex flex-wrap gap-2">
            {badgesOf(project).map((badge) => (
              <li
                key={badge}
                className="inline-flex items-center gap-2 rounded-pill border border-line px-3 py-1 font-mono text-body text-fg-muted"
              >
                {badge === "live" && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                {ui.projects.badges[badge][locale]}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-8 font-display text-card font-semibold">{project.title[locale]}</h3>
        <p className="mt-4 max-w-[48ch] text-body text-fg-muted">{project.summary[locale]}</p>

        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-5 max-lg:mt-10">
          <p className="text-body text-fg-muted">{project.tags[locale].join(" / ")}</p>
          {project.context && <p className="font-mono text-body text-fg-subtle">{project.context[locale]}</p>}
        </div>
      </div>
    </CardLink>
  );
}

export function FeaturedProjects({ media }: { media: Readonly<Record<string, string | null>> }) {
  const { locale } = useLocale();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const visible = projects.filter((project) => matches(project, filter));

  const tabs = ui.projects.filters.map((option) => ({
    id: option.id,
    label: (
      <span className="whitespace-nowrap">
        {option.label[locale]}{" "}
        <span className="font-mono">({projects.filter((project) => matches(project, option.id)).length})</span>
      </span>
    ),
  }));

  return (
    <section id="projetos" className="px-gutter py-section">
      <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <SectionLabel as="h2">{ui.projects.label[locale]}</SectionLabel>
        <div className="max-w-full overflow-x-auto">
          <DirectionAwareTabs
            tabs={tabs}
            value={filter}
            onValueChange={setFilter}
            ariaLabel={ui.projects.filterAriaLabel[locale]}
          />
        </div>
      </Reveal>

      <ul className="mt-16 flex flex-col gap-16 lg:gap-50">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout={!reduce}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <ProjectCard project={project} locale={locale} mediaSrc={media[project.id] ?? null} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
