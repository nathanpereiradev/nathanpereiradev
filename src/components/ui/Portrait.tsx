import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { AvatarArt } from "./portrait/AvatarArt";

type PortraitTone = "dark" | "light";

interface PortraitProps {
  /** `dark` = Hero/sobre (fundo `bg`); `light` = footer (fundo `footer`). */
  readonly tone: PortraitTone;
  readonly alt: string;
  /** Foto real resolvida no servidor (`publicAsset`); `null` usa o avatar ilustrado. */
  readonly photoSrc?: string | null;
  readonly priority?: boolean;
  readonly className?: string;
}

/**
 * Traço (`ink`) e preenchimento (`paper`) por tema: o preenchimento usa a cor do
 * fundo, então a silhueta "recorta" o que estiver atrás (marquee) sem caixa.
 */
const TONES: Record<PortraitTone, CSSProperties> = {
  dark: { "--portrait-ink": "var(--color-fg)", "--portrait-paper": "var(--color-bg)" } as CSSProperties,
  light: { "--portrait-ink": "var(--color-footer-fg)", "--portrait-paper": "var(--color-footer)" } as CSSProperties,
};

/**
 * Retrato editorial sem moldura: avatar SVG inline por padrão, foto real se existir.
 * Ocupa a altura do pai e ancora embaixo.
 */
export function Portrait({ tone, alt, photoSrc = null, priority = false, className }: PortraitProps) {
  if (photoSrc) {
    return (
      <div className={cn("relative h-full", className)}>
        <Image
          src={photoSrc}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain object-bottom grayscale"
        />
      </div>
    );
  }

  return (
    <AvatarArt
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMax meet"
      className={cn("h-full w-auto max-w-full", className)}
      style={TONES[tone]}
    />
  );
}
