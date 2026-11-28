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
    media: {
      device: "iphone",
      src: "/projects/case-banking.webp",
      alt: {
        pt: "Tela ilustrativa de app bancário com saldo, cartão e atividades recentes",
        en: "Illustrative banking app screen with balance, card and recent activity",
      },
    },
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
    media: {
      device: "iphone",
      src: "/projects/case-benefits.webp",
      alt: {
        pt: "Tela ilustrativa de app de benefícios com saldos de refeição, alimentação, mobilidade e bem-estar",
        en: "Illustrative benefits app screen with meal, food, mobility and wellness balances",
      },
    },
  },
  {
    // TODO: definir slug, título e escopo definitivos do subdomínio.
    id: "lab",
    kind: "subdomain",
    status: "coming-soon",
    year: null,
    title: { pt: "Lab", en: "Lab" },
    summary: {
      pt: "Sistema de agendamento e gestão para negócios de serviço: agenda semanal, cadastro de clientes, confirmação de horários e visão financeira em um só painel.",
      en: "Scheduling and management system for service businesses: weekly calendar, client records, booking confirmations and a financial overview in a single dashboard.",
    },
    tags: {
      pt: ["Next.js", "SaaS", "Agendamento"],
      en: ["Next.js", "SaaS", "Scheduling"],
    },
    url: "https://lab.nathanpereiradev.com.br",
    media: {
      device: "display",
      src: "/projects/subdomain-agenda.webp",
      alt: {
        pt: "Agenda semanal de atendimentos com detalhes do cliente e status do horário",
        en: "Weekly appointment calendar with client details and booking status",
      },
    },
  },
  {
    // TODO: definir slug, título e escopo definitivos do subdomínio.
    id: "apps",
    kind: "subdomain",
    status: "coming-soon",
    year: null,
    title: { pt: "Apps", en: "Apps" },
    summary: {
      pt: "Painel financeiro com automações de IA: categoriza transações, acompanha receita e fluxo de caixa e dispara fluxos a partir de eventos de pagamento.",
      en: "Finance dashboard with AI automations: categorizes transactions, tracks revenue and cash flow, and triggers workflows from payment events.",
    },
    tags: {
      pt: ["Next.js", "IA", "Automações"],
      en: ["Next.js", "AI", "Automations"],
    },
    url: "https://apps.nathanpereiradev.com.br",
    media: {
      device: "display",
      src: "/projects/subdomain-finance-ai.webp",
      alt: {
        pt: "Painel financeiro com receita, fluxo de caixa, gatilhos de automação com IA e logs em tempo real",
        en: "Finance dashboard with revenue, cash flow, AI automation triggers and real-time logs",
      },
    },
  },
] as const satisfies readonly Project[];
