import { whatsappHref } from "./profile";
import type { Service, ServiceCta } from "./types";

const whatsappCta = {
  label: { pt: "Pedir orçamento no WhatsApp", en: "Get a quote on WhatsApp" },
  href: { pt: whatsappHref("pt"), en: whatsappHref("en") },
} as const satisfies ServiceCta;

export const services = [
  {
    id: "sites-landing-pages",
    number: "01",
    title: {
      pt: "Sites Profissionais & Landing Pages",
      en: "Professional Websites & Landing Pages",
    },
    description: {
      pt: "Sua empresa encontrada no Google, carregando rápido no celular e levando o visitante direto para uma conversa no WhatsApp.",
      en: "Your business found on Google, loading fast on mobile and taking visitors straight into a WhatsApp conversation.",
    },
    items: {
      pt: [
        "Carregamento rápido em qualquer celular",
        "SEO para aparecer nas buscas da sua região",
        "Domínio próprio e e-mail profissional",
        "Botões de conversão direto para o WhatsApp",
        "Textos e páginas fáceis de atualizar",
      ],
      en: [
        "Fast loading on any phone",
        "SEO to show up in local searches",
        "Custom domain and professional email",
        "Conversion buttons straight to WhatsApp",
        "Copy and pages that are easy to update",
      ],
    },
    cta: whatsappCta,
  },
  {
    id: "sistemas-web-saas",
    number: "02",
    title: {
      pt: "Sistemas Web Sob Medida & SaaS",
      en: "Custom Web Systems & SaaS",
    },
    description: {
      pt: "Troque planilhas e processos manuais por um sistema feito para a rotina do seu negócio, acessível de qualquer lugar.",
      en: "Replace spreadsheets and manual processes with a system built around how your business actually works, accessible from anywhere.",
    },
    items: {
      pt: [
        "Gestão de clientes, pedidos e estoque",
        "Agendamentos e reservas online",
        "Painéis administrativos com relatórios",
        "APIs e integrações com sistemas que você já usa",
        "Produtos SaaS com assinatura e múltiplos usuários",
      ],
      en: [
        "Customer, order and inventory management",
        "Online scheduling and bookings",
        "Admin dashboards with reports",
        "APIs and integrations with tools you already use",
        "SaaS products with subscriptions and multiple users",
      ],
    },
    cta: whatsappCta,
  },
  {
    id: "apps-mobile",
    number: "03",
    title: {
      pt: "Aplicativos Mobile Android & iOS",
      en: "Android & iOS Mobile Apps",
    },
    description: {
      pt: "Aplicativos publicados na Play Store e na App Store, construídos com o mesmo padrão de engenharia usado em apps bancários.",
      en: "Apps published on the Play Store and App Store, built to the same engineering standard used in banking apps.",
    },
    items: {
      pt: [
        "Apps nativos em Kotlin (Android) e Swift (iOS)",
        "Apps multiplataforma em React Native",
        "Login, notificações e pagamentos",
        "Publicação e acompanhamento nas lojas",
        "Evolução e manutenção de apps existentes",
      ],
      en: [
        "Native apps in Kotlin (Android) and Swift (iOS)",
        "Cross-platform apps in React Native",
        "Login, push notifications and payments",
        "Store publishing and release management",
        "Evolution and maintenance of existing apps",
      ],
    },
    cta: whatsappCta,
  },
  {
    id: "automacoes-ia",
    number: "04",
    title: {
      pt: "Automações & Integrações com IA",
      en: "Automations & AI Integrations",
    },
    description: {
      pt: "Menos tarefa repetitiva para sua equipe: fluxos que respondem, organizam e encaminham sozinhos.",
      en: "Less repetitive work for your team: flows that answer, organize and route things on their own.",
    },
    items: {
      pt: [
        "Atendimento automatizado no WhatsApp e no site",
        "Fluxos inteligentes entre sistemas e planilhas",
        "Triagem e resumo de mensagens e documentos",
        "Relatórios gerados automaticamente",
        "Ganho de produtividade operacional mensurável",
      ],
      en: [
        "Automated support on WhatsApp and your website",
        "Smart flows between systems and spreadsheets",
        "Triage and summaries of messages and documents",
        "Automatically generated reports",
        "Measurable gains in operational productivity",
      ],
    },
    cta: whatsappCta,
  },
] as const satisfies readonly Service[];
