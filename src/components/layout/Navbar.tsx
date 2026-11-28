"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { profile, routeHref, ui, whatsappHref } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { PillLink } from "@/components/ui/PillLink";
import { EASE_OUT_EXPO } from "@/lib/motion";

const BRAND = new URL(profile.site).hostname;

const NAV_LINKS = ui.nav.links.flatMap((id) => {
  const route = ui.routes.find((r) => r.id === id);
  return route ? [route] : [];
});

function LocaleToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label={ui.nav.switchLocale[locale]}
      className="flex items-center gap-1 font-mono text-body"
    >
      {ui.locales.map((option, index) => (
        <span key={option.id} className="flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden className="text-fg-subtle">
              /
            </span>
          )}
          <button
            type="button"
            lang={option.htmlLang}
            aria-pressed={locale === option.id}
            onClick={() => setLocale(option.id)}
            className={`px-1 py-2 focus-visible:outline-2 focus-visible:outline-accent ${
              locale === option.id ? "text-fg" : "text-fg-subtle hover:text-fg-muted"
            }`}
          >
            {option.short}
          </button>
        </span>
      ))}
    </div>
  );
}

export function Navbar() {
  const { locale } = useLocale();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg">
      <nav
        aria-label={ui.nav.ariaLabel[locale]}
        className="grid h-(--nav-h) grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-gutter md:grid-cols-[1fr_auto_1fr] md:gap-6"
      >
        <TransitionLink href={routeHref("home")} className="min-w-0 justify-self-start truncate font-mono text-body text-fg">
          {BRAND}
        </TransitionLink>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.id}>
                <TransitionLink
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-lead transition-colors duration-300 hover:text-fg ${active ? "text-fg" : "text-fg-muted"}`}
                >
                  {link.label[locale]}
                </TransitionLink>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center justify-self-end gap-3 md:gap-4">
          <LocaleToggle />
          <PillLink href={whatsappHref(locale)} external size="sm" className="hidden md:inline-flex">
            {ui.nav.cta[locale]}
          </PillLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={(open ? ui.nav.closeMenu : ui.nav.openMenu)[locale]}
            onClick={() => setOpen((value) => !value)}
            className="flex size-11 items-center justify-center rounded-full border border-line md:hidden"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: reduce ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="border-t border-line bg-bg px-gutter pb-8 md:hidden"
          >
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id} className="border-b border-line">
                  <TransitionLink
                    href={link.href}
                    onClick={close}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className="block py-5 font-display text-card font-semibold aria-[current=page]:text-accent"
                  >
                    {link.label[locale]}
                  </TransitionLink>
                </li>
              ))}
            </ul>
            <PillLink href={whatsappHref(locale)} external onClick={close} className="mt-8 w-full">
              {ui.nav.cta[locale]}
            </PillLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
