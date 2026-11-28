"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { usePageTransition } from "./TransitionProvider";

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  readonly href: string;
};

/**
 * `next/link` que passa pela cortina em links internos.
 * Mantém o comportamento nativo em Ctrl/Cmd/Shift/Alt+clique, botão do meio,
 * `target="_blank"`, âncoras e links para a página atual.
 */
export function TransitionLink({ href, onClick, target, ...props }: TransitionLinkProps) {
  const { navigate } = usePageTransition();
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    const internal = href.startsWith("/") && !href.startsWith("//");
    const samePage = href.split(/[?#]/)[0] === pathname;
    if (modified || target === "_blank" || !internal || samePage) return;
    event.preventDefault();
    navigate(href);
  };

  return <Link href={href} target={target} onClick={handleClick} {...props} />;
}
