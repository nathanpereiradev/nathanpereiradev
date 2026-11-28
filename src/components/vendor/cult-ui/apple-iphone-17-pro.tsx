import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Moldura do iPhone 17 Pro Max, adaptada de Cult UI (`@cult-ui/apple-iphone-17-pro`).
 *
 * Diferenças em relação ao original, para cumprir o DESIGN.md:
 * - Server Component estático: sem Dynamic Island interativa, player ou estado.
 * - Aro em grafite chapado com hairline de 1px (sem gradientes, sombras ou blur).
 * - Medidas em `cqw` (container query): a moldura escala com a largura do pai.
 */
export interface IPhone17ProMaxProps {
  /** Conteúdo da tela (ex.: `next/image` com `fill`). */
  readonly children?: ReactNode;
  /** Hora exibida na status bar. */
  readonly time?: string;
  /** Reserva a faixa superior (status bar + ilha) para não cobrir o conteúdo. */
  readonly showStatusBar?: boolean;
  /** Cor de fundo da faixa da status bar; deve combinar com o topo do screenshot. */
  readonly statusBarClassName?: string;
  readonly className?: string;
}

export function IPhone17ProMax({
  children,
  time = "9:41",
  showStatusBar = true,
  statusBarClassName = "bg-[#0b0b0c] text-white",
  className,
}: IPhone17ProMaxProps) {
  return (
    <div
      className={cn("relative w-full [container-type:inline-size]", className)}
      style={{ aspectRatio: "71.5 / 149.6" }}
    >
      {/* Aro de titânio (grafite chapado) */}
      <div className="absolute inset-0 rounded-[16.4cqw] border border-white/12 bg-[#3a3a3e] p-[0.9cqw]">
        {/* Bezel preto */}
        <div className="relative size-full overflow-hidden rounded-[15.5cqw] bg-[#0a0a0a] p-[0.9cqw]">
          {/* Tela */}
          <div className="relative flex size-full flex-col overflow-hidden rounded-[14.6cqw] bg-black">
            {showStatusBar && (
              <div
                className={cn(
                  "relative z-10 flex h-[13cqw] shrink-0 items-center justify-between px-[8cqw] pt-[1.5cqw] text-[4.2cqw] font-semibold tracking-tight",
                  statusBarClassName,
                )}
              >
                <span>{time}</span>
                <span aria-hidden="true" className="flex items-end gap-[0.4cqw]">
                  {[1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className="w-[0.9cqw] rounded-[0.3cqw] bg-current"
                      style={{ height: `${0.9 + bar * 0.6}cqw`, opacity: bar <= 3 ? 1 : 0.3 }}
                    />
                  ))}
                  <span className="ml-[1.2cqw] h-[3.6cqw] w-[7.2cqw] rounded-[1.2cqw] border border-current/40 p-[0.4cqw]">
                    <span className="block h-full w-4/5 rounded-[0.6cqw] bg-current" />
                  </span>
                </span>
              </div>
            )}

            {/* Dynamic Island (estática) */}
            <span
              aria-hidden="true"
              className="absolute top-[3.6cqw] left-1/2 z-20 h-[9.6cqw] w-[32.9cqw] -translate-x-1/2 rounded-full bg-black"
            />

            <div className="relative min-h-0 flex-1">{children}</div>

            {/* Home indicator */}
            <span
              aria-hidden="true"
              className="absolute bottom-[2.4cqw] left-1/2 z-20 h-[1.2cqw] w-[38cqw] -translate-x-1/2 rounded-full bg-white/80"
            />
          </div>
        </div>
      </div>

      {/* Botões laterais */}
      <span aria-hidden="true" className="absolute top-[28%] -right-[0.9cqw] h-[19cqw] w-[0.9cqw] rounded-r-sm bg-[#3a3a3e]" />
      <span aria-hidden="true" className="absolute top-[20%] -left-[0.9cqw] h-[6.5cqw] w-[0.9cqw] rounded-l-sm bg-[#3a3a3e]" />
      <span aria-hidden="true" className="absolute top-[27%] -left-[0.9cqw] h-[12cqw] w-[0.9cqw] rounded-l-sm bg-[#3a3a3e]" />
      <span aria-hidden="true" className="absolute top-[36%] -left-[0.9cqw] h-[12cqw] w-[0.9cqw] rounded-l-sm bg-[#3a3a3e]" />
    </div>
  );
}

export default IPhone17ProMax;
