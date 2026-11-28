import type { Metadata } from "next";
import { profile, ui } from "@/data";
import { Bio } from "@/components/about/Bio";
import { Facts } from "@/components/about/Facts";
import { Timeline } from "@/components/about/Timeline";
import { PageHeader } from "@/components/layout/PageHeader";
import { publicAsset } from "@/lib/assets";

export const metadata: Metadata = {
  title: `${ui.pages.sobre.title.pt} | ${profile.name}`,
  description: ui.pages.sobre.lead.pt,
};

// Resolvido no build: sem foto real em public/, o retrato usa o avatar ilustrado.
const portraitPhoto = publicAsset(ui.portrait.photo);

export default function Page() {
  return (
    <main>
      <PageHeader page="sobre" />
      <Bio photoSrc={portraitPhoto} />
      <Facts />
      <Timeline />
    </main>
  );
}
