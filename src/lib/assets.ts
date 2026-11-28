import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Resolve no build/servidor se um arquivo existe em `public/`.
 * Retorna o próprio caminho público ou `null`, para o componente cair no fallback
 * tipográfico em vez de renderizar uma imagem quebrada.
 */
export function publicAsset(src: string): string | null {
  const relative = src.replace(/^\/+/, "");
  return existsSync(path.join(process.cwd(), "public", relative)) ? src : null;
}

/** Mapa `project.id → src` com só os screenshots que existem em `public/` (resolvido no build). */
export function resolveProjectMedia(
  list: readonly { readonly id: string; readonly media: { readonly src: string } }[],
): Readonly<Record<string, string | null>> {
  return Object.fromEntries(list.map((project) => [project.id, publicAsset(project.media.src)]));
}
