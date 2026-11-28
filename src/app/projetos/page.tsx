import type { Metadata } from "next";
import { profile, ui } from "@/data";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: `${ui.pages.projetos.title.pt} | ${profile.name}`,
  description: ui.pages.projetos.lead.pt,
};

// Fase A: estrutura da rota + cabeçalho editorial. Conteúdo completo na Fase C.
export default function Page() {
  return (
    <main>
      <PageHeader page="projetos" />
    </main>
  );
}
