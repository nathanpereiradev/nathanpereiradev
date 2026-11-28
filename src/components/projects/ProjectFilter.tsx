"use client";

import { useState } from "react";
import { useReducedMotion, type HTMLMotionProps } from "motion/react";
import { projects, ui, type Locale, type Project, type ProjectFilter } from "@/data";
import { DirectionAwareTabs } from "@/components/vendor/cult-ui/direction-aware-tabs";
import { EASE_OUT_EXPO } from "@/lib/motion";

function matches(project: Project, filter: ProjectFilter): boolean {
  return filter === "all" || project.kind === filter;
}

/** Filtro de projetos (Home e `/projetos`): estado atual + lista visível. */
export function useProjectFilter() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const visible = projects.filter((project) => matches(project, filter));
  return { filter, setFilter, visible };
}

/** Entrada/saída de cada item da lista filtrada (`motion.li` dentro de `AnimatePresence`). */
export function useProjectItemMotion(): HTMLMotionProps<"li"> {
  const reduce = useReducedMotion();
  return {
    layout: !reduce,
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0 },
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  };
}

interface ProjectFilterTabsProps {
  readonly locale: Locale;
  readonly value: ProjectFilter;
  readonly onValueChange: (next: ProjectFilter) => void;
}

/** Abas `Todos / Cases Corporativos / Subdomínios` com a contagem de cada filtro. */
export function ProjectFilterTabs({ locale, value, onValueChange }: ProjectFilterTabsProps) {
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
    <div className="max-w-full overflow-x-auto">
      <DirectionAwareTabs
        tabs={tabs}
        value={value}
        onValueChange={onValueChange}
        ariaLabel={ui.projects.filterAriaLabel[locale]}
      />
    </div>
  );
}
