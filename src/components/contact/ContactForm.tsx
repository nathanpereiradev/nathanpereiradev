"use client";

import { useId, useState, type ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { ui, whatsappHref } from "@/data";
import { useLocale } from "@/components/providers/LocaleProvider";
import Magnet from "@/components/vendor/react-bits/Magnet";

type FieldName = "name" | "email" | "message";

const FIELDS: readonly { readonly name: FieldName; readonly type: "text" | "email" | "textarea"; readonly autoComplete?: string }[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "message", type: "textarea" },
];

const INPUT_CLASS =
  "peer block w-full resize-none border-b border-line bg-transparent py-4 text-lead text-fg outline-none placeholder:text-fg-subtle";

/**
 * Formulário sem caixas: só `border-b` e uma barra `accent` que entra por `scaleX` no foco.
 * Valida nativamente (`required`, `type="email"`) e abre o WhatsApp com a mensagem montada.
 */
export function ContactForm() {
  const { locale } = useLocale();
  const baseId = useId();
  const [sent, setSent] = useState(false);
  const copy = ui.contactForm;

  const onSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (field: FieldName) => String(data.get(field) ?? "").trim();
    const template = copy.whatsappTemplate[locale];
    const text = `${template.name}: ${value("name")}\n${template.email}: ${value("email")}\n\n${value("message")}`;
    const href = whatsappHref(locale, text);
    // Sem "noopener" nas features para poder detectar popup bloqueado; o opener é cortado à mão.
    const tab = window.open(href, "_blank");
    if (tab) {
      tab.opener = null;
      setSent(true);
    } else {
      window.location.href = href;
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      {FIELDS.map((field) => {
        const id = `${baseId}-${field.name}`;
        return (
          <div key={field.name}>
            <label htmlFor={id} className="font-display text-label font-semibold">
              {copy[field.name][locale]}
            </label>
            <div className="relative">
              {field.type === "textarea" ? (
                <textarea id={id} name={field.name} required rows={5} className={INPUT_CLASS} />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type}
                  required
                  autoComplete={field.autoComplete}
                  className={INPUT_CLASS}
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out-expo peer-focus:scale-x-100"
              />
            </div>
          </div>
        );
      })}

      <div>
        <Magnet padding={80} magnetStrength={4} maxOffset={14} wrapperClassName="inline-block">
          <button
            type="submit"
            className="group/pill inline-flex h-15 items-center gap-3 rounded-pill bg-accent px-10 font-display text-label font-semibold text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {copy.submit[locale]}
            <ArrowUpRight
              aria-hidden="true"
              size={20}
              strokeWidth={1.5}
              className="transition-transform duration-300 ease-out-expo group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5"
            />
          </button>
        </Magnet>
        <p aria-live="polite" className="mt-6 min-h-[1.4em] text-body text-fg-muted">
          {sent ? copy.opened[locale] : ""}
        </p>
      </div>
    </form>
  );
}
