import type { ReactNode } from "react";

/** Label `// Seção` no acento, 18px/600. Vira `h2` quando abre uma seção. */
export function SectionLabel({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "h2" }) {
  return (
    <Tag className="font-display text-label font-semibold text-accent">
      <span aria-hidden>{"// "}</span>
      {children}
    </Tag>
  );
}
