"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Parallax sutil do screenshot dentro da moldura: a camada tem 8% a mais de altura
 * e desliza ±3,5% (`translateY`) conforme a moldura cruza a viewport.
 * Só transform; com reduced motion a camada fica parada.
 */
export function ParallaxScreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-3.5%", "3.5%"]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[4%] -bottom-[4%]">
        {children}
      </motion.div>
    </div>
  );
}
