import { ArrowUpRight, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import type { SocialId } from "@/data";

/**
 * O lucide-react v1 não tem mais ícones de marca: LinkedIn e GitHub usam a seta
 * de link externo, mantendo um único sistema de ícones (Lucide, stroke 1.5).
 */
const ICONS: Record<SocialId, LucideIcon> = {
  linkedin: ArrowUpRight,
  github: ArrowUpRight,
  whatsapp: MessageCircle,
  email: Mail,
};

export function SocialIcon({ id, size = 18 }: { id: SocialId; size?: number }) {
  const Icon = ICONS[id];
  return <Icon aria-hidden="true" size={size} strokeWidth={1.5} />;
}
