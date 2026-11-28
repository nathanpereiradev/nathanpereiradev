"use client";

import { createContext, use, useMemo, useState, type ReactNode } from "react";
import { ui, type Locale } from "@/data";

interface LocaleContextValue {
  readonly locale: Locale;
  readonly setLocale: (next: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt");

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale: (next) => {
        setLocaleState(next);
        const option = ui.locales.find((l) => l.id === next);
        if (option) document.documentElement.lang = option.htmlLang;
      },
    }),
    [locale],
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocale(): LocaleContextValue {
  const context = use(LocaleContext);
  if (!context) throw new Error("useLocale precisa estar dentro de <LocaleProvider>.");
  return context;
}
