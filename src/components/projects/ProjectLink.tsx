import type { ReactNode } from "react";
import { routeHref, ui, type Locale, type Project, type ProjectBadge } from "@/data";
import { VIEW_CURSOR_ATTR } from "@/components/cursor/ViewCursor";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { cn } from "@/lib/utils";

interface ProjectLinkProps {
  readonly project: Project;
  readonly className: string;
  readonly children: ReactNode;
  /** `false` no próprio `/projetos`: sem link de volta para a mesma página (nem cursor "Ver"). */
  readonly linkToIndex?: boolean;
}

/** Projeto publicado abre o site; os demais levam ao índice `/projetos`. */
export function ProjectLink({ project, className, children, linkToIndex = true }: ProjectLinkProps) {
  if (project.status === "live" && project.url) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={className} {...VIEW_CURSOR_ATTR}>
        {children}
      </a>
    );
  }
  if (!linkToIndex) return <div className={className}>{children}</div>;
  return (
    <TransitionLink href={routeHref("projetos")} className={className} {...VIEW_CURSOR_ATTR}>
      {children}
    </TransitionLink>
  );
}

/** Corporativos levam `NDA`; subdomínios mostram o status (`Live` / `Em breve`). */
function badgesOf(project: Project): ProjectBadge[] {
  return project.kind === "corporate-case" ? ["nda"] : [project.status];
}

export function ProjectBadges({ project, locale }: { project: Project; locale: Locale }) {
  return (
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
  );
}

/** `(2024)` para cases; hostname para subdomínios. */
export function projectMeta(project: Project): string | number | null {
  return project.year ?? (project.url ? new URL(project.url).hostname : null);
}

interface ProjectMediaFrameProps {
  readonly project: Project;
  readonly locale: Locale;
  readonly src: string | null;
  readonly className: string;
}

/** Moldura da mídia (iPhone ou display) com zoom sutil no hover do link pai (`group`). */
export function ProjectMediaFrame({ project, locale, src, className }: ProjectMediaFrameProps) {
  const isPhone = project.media.device === "iphone";

  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-media sm:aspect-4/3 lg:col-span-7", className)}>
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
        <div className={isPhone ? "aspect-715/1496 h-[84%]" : "w-[84%]"}>
          <ProjectMedia project={project} locale={locale} src={src} />
        </div>
      </div>
    </div>
  );
}

/** Rodapé do card: tags à esquerda e contexto (quando houver) à direita. */
export function ProjectFooter({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="mt-auto flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-5 max-lg:mt-10">
      <p className="text-body text-fg-muted">{project.tags[locale].join(" / ")}</p>
      {project.context && <p className="font-mono text-body text-fg-subtle">{project.context[locale]}</p>}
    </div>
  );
}
