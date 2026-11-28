"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MegaMarqueeProps {
  /** Texto repetido; o separador `—` é adicionado entre as repetições. */
  readonly text: string;
  /** `solid` preenche; `outline` desenha só o contorno 1px na cor de `--stroke-color`. */
  readonly variant?: "solid" | "outline";
  /** Duração de um ciclo, em segundos. */
  readonly duration?: number;
  readonly reverse?: boolean;
  readonly className?: string;
}

const REPEAT = 4;

/**
 * Marquee gigante (`text-mega`) em loop por `translate3d` (keyframe `marquee`).
 * O conteúdo é duplicado para não haver corte e pausa fora da viewport.
 * É decorativo: o texto vai uma vez para leitores de tela via `sr-only`.
 */
export function MegaMarquee({ text, variant = "solid", duration = 30, reverse = false, className }: MegaMarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const items = Array.from({ length: REPEAT }, (_, index) => (
    <span key={index} className="shrink-0 pr-[0.25em]">
      {text} —
    </span>
  ));

  return (
    <div ref={ref} className={cn("overflow-hidden select-none", className)}>
      <span className="sr-only">{text}</span>
      <div
        aria-hidden="true"
        className={cn(
          "flex w-max animate-marquee font-display text-mega font-medium whitespace-nowrap",
          variant === "outline" && "type-stroke-var",
        )}
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: visible ? "running" : "paused",
        }}
      >
        {items}
        {items}
      </div>
    </div>
  );
}
