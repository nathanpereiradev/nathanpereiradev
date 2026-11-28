import type { Metadata } from "next";
import { projects, ui } from "@/data";
import { CompaniesLoop } from "@/components/home/CompaniesLoop";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { publicAsset, resolveProjectMedia } from "@/lib/assets";
import { homeMetadata } from "@/lib/seo";

export const metadata: Metadata = homeMetadata();

// Resolvidos no build: sem arquivo em public/, cai no avatar ilustrado / fallback tipográfico.
const portraitPhoto = publicAsset(ui.portrait.photo);
const projectMedia = resolveProjectMedia(projects);

export default function Home() {
  return (
    <main>
      <Hero photoSrc={portraitPhoto} />
      <Intro />
      <Services />
      <FeaturedProjects media={projectMedia} />
      <Testimonials />
      <CompaniesLoop />
    </main>
  );
}
