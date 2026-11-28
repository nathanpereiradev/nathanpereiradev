import { ui } from "@/data";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { publicAsset } from "@/lib/assets";

// Resolvido no build: sem foto real em public/, o Hero usa o avatar ilustrado.
const portraitPhoto = publicAsset(ui.portrait.photo);

// Fase A: Home da Fase 1 mantida funcionando; substituída na Fase B.
export default function Home() {
  return (
    <main>
      <Hero photoSrc={portraitPhoto} />
      <Services />
      <Projects />
    </main>
  );
}
