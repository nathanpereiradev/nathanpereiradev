"use client";

import { createContext, use, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ui } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Cortina `accent` entre rotas (exceção transitória documentada no DESIGN.md).
 *
 * 1. `navigate(href)` cobre a tela: `scaleY 0→1` ancorado embaixo.
 * 2. Ao terminar de cobrir, faz `router.push`. A cortina continua cobrindo até a
 *    rota nova montar (o `pathname` só muda quando ela é renderizada).
 * 3. Com o `pathname` novo, revela: `scaleY 1→0` ancorado em cima.
 *
 * Só `transform`; `will-change` apenas enquanto anima. Back/forward do navegador
 * não passa por aqui (sem cortina). Reduced motion navega direto.
 */
type TransitionState =
  | { readonly status: "idle" }
  | { readonly status: "covering"; readonly from: string; readonly href: string };

interface TransitionContextValue {
  readonly navigate: (href: string) => void;
  readonly isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

const COVER_S = 0.6;
const REVEAL_S = 0.7;

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { locale } = useLocale();
  const [state, setState] = useState<TransitionState>({ status: "idle" });

  const covering = state.status === "covering";
  // A rota nova montou enquanto a tela estava coberta: hora de revelar.
  const revealing = covering && pathname !== state.from;

  const value = useMemo<TransitionContextValue>(
    () => ({
      isTransitioning: covering,
      navigate: (href) => {
        if (covering) return;
        // Mesmo pathname (só muda ?query/#hash): a cortina nunca revelaria, então navega direto.
        if (reduceMotion || href.split(/[?#]/)[0] === pathname) {
          router.push(href);
          return;
        }
        setState({ status: "covering", from: pathname, href });
      },
    }),
    [covering, pathname, reduceMotion, router],
  );

  const onAnimationComplete = () => {
    if (state.status !== "covering") return;
    if (revealing) {
      setState({ status: "idle" });
    } else {
      router.push(state.href);
    }
  };

  return (
    <TransitionContext value={value}>
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-100 bg-accent"
        initial={false}
        animate={{ scaleY: covering && !revealing ? 1 : 0 }}
        transition={{ duration: revealing ? REVEAL_S : COVER_S, ease: EASE_OUT_EXPO }}
        onAnimationComplete={onAnimationComplete}
        style={{
          transformOrigin: revealing ? "top" : "bottom",
          willChange: covering ? "transform" : "auto",
        }}
      />
      <p role="status" aria-live="polite" className="sr-only">
        {covering && !revealing ? ui.transition.navigating[locale] : ""}
      </p>
    </TransitionContext>
  );
}

export function usePageTransition(): TransitionContextValue {
  const context = use(TransitionContext);
  if (!context) throw new Error("usePageTransition precisa estar dentro de <TransitionProvider>.");
  return context;
}
