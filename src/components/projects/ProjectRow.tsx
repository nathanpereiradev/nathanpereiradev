import type { Experience, Locale } from "@/data";
import { formatPeriod } from "@/lib/period";
import { cn } from "@/lib/utils";

interface ProjectRowProps {
  readonly experience: Experience;
  readonly index: number;
  readonly locale: Locale;
}

/** Conteúdo da linha; renderizado duas vezes (normal e invertido em `bg` sobre o acento). */
function RowContent({ experience, index, locale, inverted = false }: ProjectRowProps & { inverted?: boolean }) {
  const muted = inverted ? "text-bg" : "text-fg-muted";
  const subtle = inverted ? "text-bg" : "text-fg-subtle";

  return (
    <div
      aria-hidden={inverted || undefined}
      className={cn(
        "grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 px-6 py-4 md:min-h-[66px] md:grid-cols-12 md:items-center md:gap-5",
        inverted &&
          "absolute inset-0 text-bg opacity-0 transition-opacity duration-300 ease-out-expo group-hover:opacity-100",
      )}
    >
      <span className={cn("font-mono text-label md:col-span-1", subtle)}>{String(index + 1).padStart(2, "0")}</span>
      <p className="font-display text-label font-semibold md:col-span-5">
        {experience.company} <span className={muted}>— {experience.role[locale]}</span>
      </p>
      <p className={cn("text-body max-md:col-start-2 md:col-span-4", muted)}>{experience.clients.join(" · ")}</p>
      <p className={cn("font-mono text-body max-md:col-start-2 md:col-span-2 md:text-right", subtle)}>
        {formatPeriod(experience.period, locale)}
      </p>
    </div>
  );
}

/**
 * Linha da tabela full-width com o hover "inundar" do DESIGN.md: a camada `accent`
 * sobe por `scaleY` (origem embaixo) e o texto invertido entra por `opacity`.
 * Nenhum `background-color` é animado.
 */
export function ProjectRow(props: ProjectRowProps) {
  return (
    <li className="group relative isolate overflow-hidden border-t border-line last:border-b">
      <RowContent {...props} />
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
      />
      <RowContent {...props} inverted />
    </li>
  );
}
