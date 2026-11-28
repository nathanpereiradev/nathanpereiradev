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
