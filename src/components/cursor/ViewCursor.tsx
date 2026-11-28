"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Atributo que ativa o cursor sobre um elemento: `data-cursor="view"`. */
export const VIEW_CURSOR_ATTR = { "data-cursor": "view" } as const;

const SIZE = 88;

/**
 * Cursor circular `accent` com "Ver/View" que segue o mouse sobre cards de projeto.
 * Só existe com ponteiro fino (desktop); é decorativo (`aria-hidden`) e não captura eventos.
 * Anima só transform/opacity. Reduced motion: posição direta, sem mola nem escala.
 */
export function ViewCursor() {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(-SIZE);
  const y = useMotionValue(-SIZE);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX - SIZE / 2);
      y.set(event.clientY - SIZE / 2);
      const target = event.target instanceof Element ? event.target : null;
      setActive(Boolean(target?.closest('[data-cursor="view"]')));
    };
    const onLeave = () => setActive(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-90 flex items-center justify-center rounded-full bg-accent font-display text-label font-semibold text-bg"
      style={{
        width: SIZE,
        height: SIZE,
        x: reduceMotion ? x : springX,
        y: reduceMotion ? y : springY,
      }}
      initial={false}
      animate={{ opacity: active ? 1 : 0, scale: reduceMotion ? 1 : active ? 1 : 0.2 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
    >
      {ui.cursor.view[locale]}
    </motion.div>
  );
}
