import type { Project } from "./types";

/**
 * Cases corporativos são anonimizados por segmento (NDA):
 * sem nomes internos de produto, telas, métricas ou detalhes de arquitetura proprietária.
 */
export const projects = [
  {
    id: "app-bancario",
    kind: "corporate-case",
    status: "live",
    year: 2024,
    title: {
      pt: "App bancário para instituição financeira de grande porte",
      en: "Banking app for a major financial institution",
    },
    summary: {
      pt: "Desenvolvimento de funcionalidades nativas Android e iOS em um aplicativo bancário de grande escala, com testes unitários, code review e entregas em ciclos ágeis.",
      en: "Native Android and iOS feature development for a large-scale banking app, with unit tests, code review and agile delivery cycles.",
    },
    tags: {
      pt: ["Android Nativo", "iOS Nativo", "React Native"],
      en: ["Native Android", "Native iOS", "React Native"],
    },
    context: { pt: "via Capgemini", en: "via Capgemini" },
    url: null,
  },
  {
    id: "app-beneficios",
    kind: "corporate-case",
    status: "live",
    year: 2022,
    title: {
      pt: "App de benefícios para multinacional",
      en: "Benefits app for a multinational company",
    },
    summary: {
      pt: "Evolução de aplicativo mobile de benefícios em time internacional, com arquitetura MVVM, Design System e comunicação em inglês.",
      en: "Evolution of a mobile benefits app within an international team, using MVVM architecture, a Design System and English-language collaboration.",
    },
    tags: {
      pt: ["Android Nativo", "MVVM", "Design System"],
      en: ["Native Android", "MVVM", "Design System"],
    },
    context: { pt: "via act digital", en: "via act digital" },
    url: null,
  },
  {
    // TODO: definir slug, título e escopo definitivos do subdomínio.
    id: "lab",
    kind: "subdomain",
    status: "coming-soon",
    year: null,
    title: { pt: "Lab", en: "Lab" },
    summary: {
      pt: "Projeto próprio publicado em subdomínio. Em breve.",
      en: "Personal project published on a subdomain. Coming soon.",
    },
    tags: { pt: ["Em breve"], en: ["Coming soon"] },
    url: "https://lab.nathanpereiradev.com.br",
  },
  {
    // TODO: definir slug, título e escopo definitivos do subdomínio.
    id: "apps",
    kind: "subdomain",
    status: "coming-soon",
    year: null,
    title: { pt: "Apps", en: "Apps" },
    summary: {
      pt: "Projeto próprio publicado em subdomínio. Em breve.",
      en: "Personal project published on a subdomain. Coming soon.",
    },
    tags: { pt: ["Em breve"], en: ["Coming soon"] },
    url: "https://apps.nathanpereiradev.com.br",
  },
] as const satisfies readonly Project[];
