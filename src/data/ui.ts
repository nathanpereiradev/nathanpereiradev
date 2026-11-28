import type { UiCopy } from "./types";

export const ui = {
  seo: {
    title: {
      pt: "Nathan Pereira | Mobile & FullStack Developer",
      en: "Nathan Pereira | Mobile & FullStack Developer",
    },
    description: {
      pt: "Desenvolvedor Mobile & FullStack com 5+ anos em projetos bancários e corporativos. Sites, sistemas web e aplicativos Android e iOS.",
      en: "Mobile & FullStack developer with 5+ years in banking and enterprise projects. Websites, web systems and Android and iOS apps.",
    },
    ogTagline: {
      pt: "Sites, sistemas web e apps Android e iOS.",
      en: "Websites, web systems and Android and iOS apps.",
    },
  },
  locales: [
    { id: "pt", short: "PT", htmlLang: "pt-BR" },
    { id: "en", short: "EN", htmlLang: "en" },
  ],
  routes: [
    { id: "home", href: "/", label: { pt: "Início", en: "Home" } },
    { id: "projetos", href: "/projetos", label: { pt: "Projetos", en: "Work" } },
    { id: "sobre", href: "/sobre", label: { pt: "Sobre", en: "About" } },
    { id: "contato", href: "/contato", label: { pt: "Contato", en: "Contact" } },
  ],
  nav: {
    ariaLabel: { pt: "Navegação principal", en: "Main navigation" },
    links: ["projetos", "sobre", "contato"],
    cta: { pt: "Iniciar Projeto", en: "Start a Project" },
    openMenu: { pt: "Abrir menu", en: "Open menu" },
    closeMenu: { pt: "Fechar menu", en: "Close menu" },
    switchLocale: { pt: "Idioma", en: "Language" },
  },
  portrait: {
    svg: "/projects/avatar-nathan.svg",
    photo: "/nathan-portrait.png",
    alt: { pt: "Retrato ilustrado de Nathan Pereira", en: "Illustrated portrait of Nathan Pereira" },
  },
  hero: {
    ctaProjects: { pt: "Ver Projetos", en: "View Projects" },
    ctaWhatsapp: { pt: "Falar no WhatsApp", en: "Chat on WhatsApp" },
    trustedByLabel: { pt: "Experiência em projetos para:", en: "Project experience with:" },
    marquee: "Nathan Pereira",
  },
  intro: {
    label: { pt: "Intro", en: "Intro" },
    statement: {
      pt: "Construo apps Android e iOS, sistemas web e sites com o rigor de engenharia que aprendi no setor bancário.",
      en: "I build Android and iOS apps, web systems and websites with the engineering rigor I learned in banking.",
    },
    support: {
      pt: "Mais de 5 anos entregando em times de Banco do Brasil, Bradesco e Sodexo. Hoje atendo empresas de qualquer porte, do primeiro site ao produto SaaS.",
      en: "5+ years shipping inside teams for Banco do Brasil, Bradesco and Sodexo. Today I work with companies of any size, from a first website to a SaaS product.",
    },
    cta: { pt: "Ver projetos", en: "See my work" },
  },
  pages: {
    projetos: {
      label: { pt: "Projetos", en: "Work" },
      title: { pt: "Projetos", en: "Work Index" },
      lead: {
        pt: "Cases corporativos anonimizados por NDA e produtos próprios publicados em subdomínios.",
        en: "Corporate cases anonymized under NDA and personal products published on subdomains.",
      },
    },
    sobre: {
      label: { pt: "Sobre", en: "About" },
      title: { pt: "Sobre", en: "About" },
      lead: {
        pt: "Desenvolvedor Mobile & FullStack em Fortaleza, CE, trabalhando remoto.",
        en: "Mobile & FullStack developer based in Fortaleza, Brazil, working remotely.",
      },
    },
    contato: {
      label: { pt: "Contato", en: "Contact" },
      title: { pt: "Vamos conversar", en: "Reach Out" },
      lead: {
        pt: "Conte sua ideia. Eu cuido do resto.",
        en: "Tell me about your idea. I'll take it from there.",
      },
    },
  },
  facts: {
    label: { pt: "Fatos", en: "Facts" },
  },
  timeline: {
    label: { pt: "Trajetória", en: "Experience" },
    current: { pt: "Atual", en: "Present" },
    techStackLabel: { pt: "Stack Técnica", en: "Tech Stack" },
  },
  about: {
    support: {
      pt: "Comecei em 2021 entre Android nativo, React Native e back-end. Na consultoria, passei por times de Capgemini e act digital atendendo Banco do Brasil, Bradesco e Sodexo, com testes unitários, code review e entregas em Scrum. Hoje sigo na Veica Tecnologia e atendo projetos próprios de sites, sistemas e apps.",
      en: "I started in 2021 across native Android, React Native and back-end. In consulting, I worked in Capgemini and act digital teams serving Banco do Brasil, Bradesco and Sodexo, with unit tests, code review and Scrum delivery. Today I'm at Veica Tecnologia and take on my own website, system and app projects.",
    },
  },
  workIndex: {
    experienceLabel: { pt: "Experiências", en: "Experience" },
  },
  contactInfo: {
    socialsLabel: { pt: "Redes", en: "Elsewhere" },
  },
  testimonials: {
    label: { pt: "Recomendações", en: "Testimonials" },
  },
  contactForm: {
    name: { pt: "Seu nome", en: "Your name" },
    email: { pt: "E-mail", en: "Email" },
    message: { pt: "Mensagem", en: "Message" },
    submit: { pt: "Enviar pelo WhatsApp", en: "Send via WhatsApp" },
    whatsappTemplate: {
      pt: { name: "Nome", email: "E-mail" },
      en: { name: "Name", email: "Email" },
    },
    opened: {
      pt: "Abrimos o WhatsApp em uma nova aba com sua mensagem.",
      en: "WhatsApp opened in a new tab with your message.",
    },
  },
  cursor: {
    view: { pt: "Ver", en: "View" },
  },
  footer: {
    marquee: { pt: "Vamos conversar", en: "Reach Out" },
    labels: {
      email: { pt: "E-mail", en: "Email" },
      whatsapp: { pt: "WhatsApp", en: "WhatsApp" },
      availability: { pt: "Local", en: "Based in" },
    },
    backToTop: { pt: "Voltar ao topo", en: "Back to top" },
    rights: { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  },
  transition: {
    navigating: { pt: "Carregando página", en: "Loading page" },
  },
  services: {
    label: { pt: "Serviços", en: "Services" },
  },
  projects: {
    label: { pt: "Projetos", en: "Projects" },
    filterAriaLabel: { pt: "Filtrar projetos", en: "Filter projects" },
    filters: [
      { id: "all", label: { pt: "Todos", en: "All" } },
      { id: "corporate-case", label: { pt: "Cases Corporativos", en: "Corporate Cases" } },
      { id: "subdomain", label: { pt: "Subdomínios", en: "Subdomains" } },
    ],
    badges: {
      live: { pt: "Live", en: "Live" },
      "coming-soon": { pt: "Em breve", en: "Coming soon" },
      nda: { pt: "NDA", en: "NDA" },
    },
  },
} as const satisfies UiCopy;

/** Rota pelo id, com tipo estreito do `href`. */
export function routeHref(id: (typeof ui.routes)[number]["id"]): string {
  const route = ui.routes.find((r) => r.id === id);
  return route ? route.href : "/";
}
