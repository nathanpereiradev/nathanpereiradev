import type { Metadata } from "next";
import { projects } from "@/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { ExperienceTable } from "@/components/projects/ExperienceTable";
import { WorkIndex } from "@/components/projects/WorkIndex";
import { resolveProjectMedia } from "@/lib/assets";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("projetos");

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
