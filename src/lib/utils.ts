import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Tokens de tamanho de `@theme` (globals.css). Sem este registro o tailwind-merge
 * lê `text-body`, `text-label` etc. como cor e descarta `text-bg`/`text-fg-muted` no conflito.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["mega", "display", "numeral", "section", "card", "label", "body", "lead"] }],
    },
  },
});

/** Concatena classes condicionais e resolve conflitos do Tailwind. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
