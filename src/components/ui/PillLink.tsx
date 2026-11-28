import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PillLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: "solid" | "outline";
  readonly size?: "md" | "sm";
  readonly external?: boolean;
  readonly className?: string;
  readonly onClick?: () => void;
}

const VARIANTS = {
  solid: "bg-fg text-bg",
  outline: "border border-line text-fg",
} as const;

const SIZES = {
  md: "px-10 py-5 text-label",
  sm: "px-6 py-3 text-body",
} as const;

/** Botão pill do DESIGN.md: radius 56px; hover só move a seta (transform). */
export function PillLink({
  href,
  children,
  variant = "solid",
  size = "md",
  external = false,
  className = "",
  onClick,
}: PillLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group/pill inline-flex items-center justify-center gap-3 rounded-pill font-display font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden
        size={size === "md" ? 20 : 16}
        strokeWidth={1.5}
        className="transition-transform duration-300 ease-out-expo group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5"
      />
    </a>
  );
}
