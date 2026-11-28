import Image from "next/image";
import type { Locale, Project } from "@/data";
import { ParallaxScreen } from "@/components/projects/ParallaxScreen";
import { IPhone17ProMax } from "@/components/vendor/cult-ui/apple-iphone-17-pro";
import { ProDisplayXDR } from "@/components/vendor/cult-ui/apple-pro-display-xdr";

interface ProjectMediaProps {
  readonly project: Project;
  readonly locale: Locale;
  /** Screenshot resolvido no servidor (`resolveProjectMedia`); `null` usa o fallback tipográfico. */
  readonly src: string | null;
  readonly className?: string;
}

/** Sem screenshot: subdomínio em mono ou ano vazado, nunca um retângulo vazio. */
function TypographicFallback({ project }: { project: Project }) {
  const host = project.url ? new URL(project.url).hostname : null;
  const [subdomain, ...domain] = host?.split(".") ?? [];

  return (
    <div className="flex size-full items-end bg-surface p-[6%]">
      {project.kind === "subdomain" && subdomain ? (
        <p className="font-mono">
          <span className="block text-card">{subdomain}.</span>
          <span className="text-body text-fg-subtle">{domain.join(".")}</span>
        </p>
      ) : (
        <p aria-hidden="true" className="font-mono text-card text-outline">
          {project.year}
        </p>
      )}
    </div>
  );
}

/**
 * Mockup do projeto conforme `project.media.device`: iPhone 17 Pro Max (9:16)
 * ou Pro Display XDR (16:9), com o screenshot real de `public/projects/`.
 * Sem hooks próprios (o parallax é uma folha client): funciona em Server e Client Components.
 */
export function ProjectMedia({ project, locale, src, className }: ProjectMediaProps) {
  const isPhone = project.media.device === "iphone";

  const screen = src ? (
    <ParallaxScreen>
      <Image
        src={src}
        alt={project.media.alt[locale]}
        fill
        sizes={isPhone ? "(min-width: 1024px) 20vw, 45vw" : "(min-width: 1024px) 50vw, 90vw"}
        className="object-cover object-top"
      />
    </ParallaxScreen>
  ) : (
    <TypographicFallback project={project} />
  );

  return isPhone ? (
    <IPhone17ProMax className={className}>{screen}</IPhone17ProMax>
  ) : (
    <ProDisplayXDR className={className}>{screen}</ProDisplayXDR>
  );
}
