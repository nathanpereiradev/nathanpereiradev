"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, ui, type Locale, type Project, type ProjectBadge, type ProjectFilter } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT_EXPO } from "@/lib/motion";

function matches(project: Project, filter: ProjectFilter): boolean {
  return filter === "all" || project.kind === filter;
}

function Badge({ kind, locale }: { kind: ProjectBadge; locale: Locale }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-pill border border-line px-3 py-1 font-mono text-body text-fg-muted">
      {kind === "live" && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
      {ui.projects.badges[kind][locale]}
    </span>
  );
}

/** Sem mídia falsa: o preview é tipográfico (ano vazado ou subdomínio em mono). */
function Preview({ project }: { project: Project }) {
  const host = project.url ? new URL(project.url).hostname : null;
  const [subdomain, ...domain] = host?.split(".") ?? [];

  return (
    <div className="aspect-4/3 overflow-hidden rounded-media border border-line bg-bg">
      <div className="flex size-full items-end p-6 transition-transform duration-500 ease-out-expo group-hover:scale-[1.03] md:p-8">
        {project.kind === "subdomain" && subdomain ? (
          <p className="font-mono">
            <span className="block text-section">{subdomain}.</span>
            <span className="text-body text-fg-subtle">{domain.join(".")}</span>
          </p>
        ) : (
          <p aria-hidden className="font-mono text-section text-outline">
            {project.year}
          </p>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const href = project.status === "live" ? project.url : null;
  const badges: ProjectBadge[] =
    project.kind === "corporate-case" ? ["nda"] : [project.status];

  const body = (
    <>
      <Preview project={project} />
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {badges.map((badge) => (
            <Badge key={badge} kind={badge} locale={locale} />
          ))}
          {project.context && (
            <span className="font-mono text-body text-fg-subtle">{project.context[locale]}</span>
          )}
        </div>
        <h3 className="mt-6 flex items-start justify-between gap-4 font-display text-card font-semibold">
          {project.title[locale]}
          {href && (
            <ArrowUpRight aria-hidden size={20} strokeWidth={1.5} className="mt-2 shrink-0" />
          )}
        </h3>
        <p className="mt-4 text-body text-fg-muted">{project.summary[locale]}</p>
        <p className="mt-6 text-body text-fg-subtle">{project.tags[locale].join(" / ")}</p>
      </div>
    </>
  );

  const className = "group block h-full rounded-card bg-surface p-3";

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <article className={className}>{body}</article>
  );
}

export function Projects() {
  const { locale } = useLocale();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const visible = projects.filter((project) => matches(project, filter));

  return (
    <section id="projetos" className="px-gutter py-section">
      <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionLabel as="h2">{ui.projects.label[locale]}</SectionLabel>

        <div role="group" aria-label={ui.projects.filterAriaLabel[locale]} className="flex flex-wrap gap-x-6 gap-y-2">
          {ui.projects.filters.map((option) => {
            const selected = option.id === filter;
            const count = projects.filter((project) => matches(project, option.id)).length;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(option.id)}
                className={`relative flex items-baseline gap-2 py-2 text-lead focus-visible:outline-2 focus-visible:outline-accent ${
                  selected ? "text-fg" : "text-fg-subtle hover:text-fg-muted"
                }`}
              >
                {option.label[locale]}
                <span className="font-mono text-body">({count})</span>
                {selected && (
                  <motion.span
                    layoutId="filtro-projetos"
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px bg-accent"
                    transition={{ duration: reduce ? 0 : 0.3, ease: EASE_OUT_EXPO }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      <ul className="mt-16 grid gap-5 md:grid-cols-2">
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
              <ProjectCard project={project} locale={locale} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}
