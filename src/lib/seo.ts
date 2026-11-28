import type { Metadata } from "next";
import { profile, ui, routeHref, type RouteId } from "@/data";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type Twitter = NonNullable<Metadata["twitter"]>;

/**
 * Campos comuns de Open Graph e Twitter. O Next substitui (não mescla) objetos
 * aninhados de metadata, então cada rota precisa repetir a base inteira.
 */
const baseOpenGraph = {
  type: "website",
  locale: "pt_BR",
  alternateLocale: ["en_US"],
  siteName: profile.name,
} as const satisfies OpenGraph;

const baseTwitter = { card: "summary_large_image" } as const satisfies Twitter;

/** Metadata de uma rota: título curto (entra no template do layout), canonical e share. */
function routeMetadata(path: string, title: string, shareTitle: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, url: path, title: shareTitle, description },
    twitter: { ...baseTwitter, title: shareTitle, description },
  };
}

/** Home: o título completo de `ui.seo` (PT é o idioma servido no SSR). */
export function homeMetadata(): Metadata {
  const title = ui.seo.title.pt;
  return { ...routeMetadata("/", title, title, ui.seo.description.pt), title: { absolute: title } };
}

/** Páginas internas a partir de `ui.pages`; o share leva o nome junto (`Sobre | Nathan Pereira`). */
export function pageMetadata(page: Exclude<RouteId, "home">): Metadata {
  const copy = ui.pages[page];
  const title = copy.title.pt;
  return routeMetadata(routeHref(page), title, `${title} | ${profile.name}`, copy.lead.pt);
}

/** Base do layout raiz: sem canonical nem URL, para não vazar para rotas que não definem os seus. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: ui.seo.title.pt, template: `%s | ${profile.name}` },
  description: ui.seo.description.pt,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  openGraph: { ...baseOpenGraph, title: ui.seo.title.pt, description: ui.seo.description.pt },
  twitter: { ...baseTwitter, title: ui.seo.title.pt, description: ui.seo.description.pt },
  robots: { index: true, follow: true },
};
