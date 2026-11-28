import type { Metadata } from "next";
import { profile, ui } from "@/data";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: `${ui.pages.contato.title.pt} | ${profile.name}`,
  description: ui.pages.contato.lead.pt,
};

// Fase A: estrutura da rota + cabeçalho editorial. Conteúdo completo na Fase C.
export default function Page() {
  return (
    <main>
      <PageHeader page="contato" />
    </main>
  );
}
