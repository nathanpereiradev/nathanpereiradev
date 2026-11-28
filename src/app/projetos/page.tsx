import type { Metadata } from "next";
import { profile, projects, ui } from "@/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { ExperienceTable } from "@/components/projects/ExperienceTable";
import { WorkIndex } from "@/components/projects/WorkIndex";
import { resolveProjectMedia } from "@/lib/assets";

export const metadata: Metadata = {
  title: `${ui.pages.projetos.title.pt} | ${profile.name}`,
  description: ui.pages.projetos.lead.pt,
};

// Resolvido no build: sem screenshot em public/, cai no fallback tipográfico.
const projectMedia = resolveProjectMedia(projects);

export default function Page() {
  return (
    <main>
      <PageHeader page="projetos" />
      <WorkIndex media={projectMedia} />
      <ExperienceTable />
    </main>
  );
}
