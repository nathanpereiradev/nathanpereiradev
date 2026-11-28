"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Abas com conteúdo que desliza conforme a direção, adaptado de Cult UI
 * (`@cult-ui/direction-aware-tabs`).
 *
 * Diferenças em relação ao original, para cumprir o DESIGN.md:
 * - Anima só `transform`/`opacity` (o original animava `filter: blur` e `height`).
 * - Tokens do projeto: trilho com hairline `line`, bolha ativa no `accent`.
 * - Controlado (`value`/`onValueChange`), ids genéricos e ARIA de tablist com setas.
 * - `useReducedMotion` troca o deslize por fade.
 */
export interface DirectionAwareTab<Id extends string> {
  readonly id: Id;
  readonly label: ReactNode;
  readonly content?: ReactNode;
}

export interface DirectionAwareTabsProps<Id extends string> {
  readonly tabs: readonly DirectionAwareTab<Id>[];
  readonly value: Id;
  readonly onValueChange: (next: Id) => void;
  readonly ariaLabel: string;
  readonly className?: string;
  readonly contentClassName?: string;
}

const SLIDE_PX = 48;

export function DirectionAwareTabs<Id extends string>({
  tabs,
  value,
  onValueChange,
  ariaLabel,
  className,
  contentClassName,
}: DirectionAwareTabsProps<Id>) {
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const [direction, setDirection] = useState(0);
  const activeIndex = Math.max(0, tabs.findIndex((tab) => tab.id === value));
  const activeTab = tabs[activeIndex];
  const hasContent = tabs.some((tab) => tab.content !== undefined);

  const select = (index: number) => {
    const next = tabs[index];
    if (!next || next.id === value) return;
    setDirection(index > activeIndex ? 1 : -1);
    onValueChange(next.id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    const target =
      event.key === "ArrowRight" ? (activeIndex === last ? 0 : activeIndex + 1)
      : event.key === "ArrowLeft" ? (activeIndex === 0 ? last : activeIndex - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (target === null) return;
    event.preventDefault();
    select(target);
    document.getElementById(`${baseId}-tab-${target}`)?.focus();
  };

  const offset = reduceMotion ? 0 : SLIDE_PX;

  return (
    <div className="flex w-full flex-col">
      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className={cn("inline-flex w-fit gap-1 rounded-pill border border-line p-1", className)}
      >
        {tabs.map((tab, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={hasContent ? `${baseId}-panel` : undefined}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              className={cn(
                "relative rounded-pill px-5 py-2 text-body transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                selected ? "text-bg" : "text-fg-muted hover:text-fg",
              )}
            >
              {selected && (
                <motion.span
                  layoutId={`${baseId}-bubble`}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-pill bg-accent"
                  transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE_OUT_EXPO }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {hasContent && (
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeIndex}`}
          className={cn("relative overflow-hidden", contentClassName)}
        >
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={activeTab?.id}
              custom={direction}
              variants={{
                enter: (dir: number) => ({ x: offset * dir, opacity: 0 }),
                active: { x: 0, opacity: 1 },
                exit: (dir: number) => ({ x: -offset * dir, opacity: 0 }),
              }}
              initial="enter"
              animate="active"
              exit="exit"
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            >
              {activeTab?.content}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
