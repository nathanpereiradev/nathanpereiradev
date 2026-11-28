"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/transition/TransitionLink";
import Magnet from "@/components/vendor/react-bits/Magnet";

/** Pill sólido no `accent` com atração magnética; navega pela cortina de transição. */
export function MagneticPill({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Magnet padding={80} magnetStrength={4} maxOffset={14} wrapperClassName="inline-block">
      <TransitionLink
        href={href}
        className="group/pill inline-flex items-center gap-3 rounded-pill bg-accent px-10 py-5 font-display text-label font-semibold text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {children}
        <ArrowUpRight
          aria-hidden="true"
          size={20}
          strokeWidth={1.5}
          className="transition-transform duration-300 ease-out-expo group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5"
        />
      </TransitionLink>
    </Magnet>
  );
}
