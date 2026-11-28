import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Moldura do Pro Display XDR, adaptada de Cult UI (`@cult-ui/apple-pro-display-xdr`).
 *
 * Diferenças em relação ao original, para cumprir o DESIGN.md:
 * - Server Component estático: sem dock de apps, ícones de marcas, tooltip ou telas demo.
 * - Alumínio em grafite chapado com hairline de 1px (sem gradientes, glow, sombras ou blur).
 * - Mesma geometria (bezel assimétrico, câmera, haste e base) em `cqw`, escalando com o pai.
 */
export interface ProDisplayXDRProps {
  /** Conteúdo da tela 16:9 (ex.: `next/image` com `fill`). */
  readonly children?: ReactNode;
  /** Exibe haste e base. */
  readonly showStand?: boolean;
  readonly className?: string;
}

export function ProDisplayXDR({ children, showStand = true, className }: ProDisplayXDRProps) {
  return (
    <div className={cn("relative flex w-full flex-col items-center [container-type:inline-size]", className)}>
      {/* Gabinete */}
      <div className="relative w-full rounded-[1.33cqw] border border-white/10 bg-[#2b2b2e] p-[0.66cqw]">
        {/* Bezel preto, com "queixo" inferior maior */}
        <div className="relative w-full rounded-[1.06cqw] bg-black px-[0.93cqw] pt-[1.46cqw] pb-[2.13cqw]">
          <span
            aria-hidden="true"
            className="absolute top-[0.5cqw] left-1/2 size-[0.45cqw] -translate-x-1/2 rounded-full bg-[#1a1a1a]"
          />
          <div className="relative aspect-video w-full overflow-hidden rounded-[0.8cqw] bg-black">
            {children}
          </div>
        </div>
      </div>

      {showStand && (
        <div aria-hidden="true" className="flex w-full flex-col items-center">
          <span className="h-[0.3cqw] w-[30%] bg-[#1c1c1e]" />
          <span className="h-[22cqw] w-[30%] min-w-[72px] rounded-b-[0.8cqw] border-x border-white/8 bg-[#232326]" />
          <span className="h-[1.2cqw] w-[16%] rounded-[0.8cqw] border border-white/8 bg-[#2b2b2e]" />
        </div>
      )}
    </div>
  );
}

export default ProDisplayXDR;
