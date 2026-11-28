import type {
  Contact,
  Experience,
  Fact,
  Locale,
  Profile,
  Recommendation,
  SocialLink,
  TechStackGroup,
} from "./types";

export const contact = {
  email: "contato@nathanpereiradev.com.br",
  whatsappDisplay: "+55 85 98766-9653",
  whatsappNumber: "5585987669653",
  whatsappMessage: {
    pt: "Olá, Nathan! Vi seu portfólio e gostaria de conversar sobre um projeto.",
    en: "Hi Nathan! I saw your portfolio and would like to talk about a project.",
  },
  availability: {
    pt: "Fortaleza, CE · Remoto",
    en: "Fortaleza, CE · Remote",
  },
} as const satisfies Contact;

/** Link do WhatsApp com `text` pré-preenchido (padrão: mensagem do idioma informado). */
export function whatsappHref(locale: Locale, text: string = contact.whatsappMessage[locale]): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const socials = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "@nathanussk",
    href: "https://www.linkedin.com/in/nathanussk",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "nathanussk",
    href: "https://github.com/nathanussk",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: contact.whatsappDisplay,
    href: `https://wa.me/${contact.whatsappNumber}`,
  },
  {
    id: "email",
    label: "E-mail",
    handle: contact.email,
    href: `mailto:${contact.email}`,
  },
] as const satisfies readonly SocialLink[];

export const experiences = [
  {
    id: "veica",
    company: "Veica Tecnologia",
    clients: [],
    // TODO: confirmar título oficial do cargo.
    role: { pt: "Software Engineer", en: "Software Engineer" },
    // TODO: confirmar mês de início (provisório: jan/2025).
    period: { start: "2025-01", end: null },
    stack: [],
  },
  {
    id: "capgemini",
    company: "Capgemini",
    clients: ["Banco do Brasil", "Bradesco"],
    role: {
      pt: "Software Developer e Mobile Developer",
      en: "Software Developer & Mobile Developer",
    },
    period: { start: "2022-08", end: "2025-04" },
    stack: [
      "TypeScript",
      "JavaScript",
      "Java (Back-end)",
      "Android Nativo (Java e Kotlin)",
      "iOS Nativo (Swift)",
      "React Native",
      "Material Design",
      "Testes Unitários",
      "Code Review",
      "Git/GitLab",
      "Scrum",
      "Kanban",
      "Jira",
    ],
  },
  {
    id: "act-digital",
    company: "act digital",
    clients: ["Sodexo"],
    role: { pt: "Mobile Developer", en: "Mobile Developer" },
    period: { start: "2021-09", end: "2022-08" },
    stack: [
      "Android Nativo (Java e Kotlin)",
      "React Native",
      "MVVM",
      "Design System",
      "Material Design",
      "Testes Unitários",
      "Code Review",
      "Azure DevOps",
      "Git/GitLab",
      "Scrum",
      "Projetos internacionais (inglês)",
    ],
  },
  {
    id: "locabox",
    company: "Locabox",
    clients: [],
    role: {
      pt: "Software Developer e Mobile Developer",
      en: "Software Developer & Mobile Developer",
    },
    period: { start: "2021-04", end: "2021-08" },
    stack: [
      "Python",
      "PHP",
      "Laravel",
      "MySQL",
      "Spring",
      "Angular",
      "TypeScript",
      "Android Nativo (Java e Kotlin)",
      "React Native",
      "MVC",
      "MVVM",
      "Material Design",
      "Testes Unitários",
      "Code Review",
      "Git/GitLab",
    ],
  },
] as const satisfies readonly Experience[];

export const recommendations = [
  {
    id: "wlademyr-mendes",
    author: "Wlademyr Mendes",
    // TODO: adicionar cargo do autor (opcional).
    quote: {
      pt: {
        lead: "Nathan é um desenvolvedor muito talentoso com excelentes habilidades técnicas e comportamentais. Tem domínio completo da sua stack e muito conhecimento dos fundamentos da engenharia de software.",
        highlight: "Sempre pude contar com ele para concluir entregas críticas e muito complexas. Foi um grande companheiro de equipe e sem dúvida um recurso valioso para qualquer projeto.",
      },
      en: {
        lead: "Nathan is a very talented developer with excellent technical and soft skills. He has complete command of his stack and deep knowledge of software engineering fundamentals.",
        highlight: "I could always count on him to complete critical and highly complex deliveries. He was a great teammate and, without a doubt, a valuable asset to any project.",
      },
    },
    source: "linkedin",
  },
  {
    id: "guilherme-leite",
    author: "Guilherme Leite",
    // TODO: adicionar cargo do autor (opcional).
    quote: {
      pt: {
        lead: "Nathan é uma pessoa extremamente dedicada e empenhado, adora resolver desafios.",
        highlight: "Além do mais possui uma grande proatividade em querer fazer.",
      },
      en: {
        lead: "Nathan is an extremely dedicated and committed person who loves solving challenges.",
        highlight: "On top of that, he shows great proactivity and eagerness to get things done.",
      },
    },
    source: "linkedin",
  },
] as const satisfies readonly Recommendation[];

export const techStack = [
  {
    id: "mobile",
    label: { pt: "Mobile", en: "Mobile" },
    items: ["Kotlin", "Java", "Swift", "Jetpack Compose", "Retrofit", "React Native"],
  },
  {
    id: "web-backend",
    label: { pt: "Web & Back-end", en: "Web & Back-end" },
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Java/Spring",
      "Python",
      "PHP/Laravel",
      "Angular",
      "MySQL",
    ],
  },
  {
    id: "architecture",
    label: { pt: "Arquitetura & Engenharia", en: "Architecture & Engineering" },
    items: [
      "MVVM",
      "VIPER",
      "MVC",
      "Design System / Material Design",
      "Testes Unitários",
      "Code Review",
      "CI/CD",
      "Git/GitLab",
      "Azure DevOps",
      "Scrum/Kanban",
    ],
  },
] as const satisfies readonly TechStackGroup[];

const YEARS_OF_EXPERIENCE = 5;

/** Clientes corporativos atendidos via consultoria, sem repetição. */
const corporateClients = [...new Set(experiences.flatMap((experience) => experience.clients))];

/** Fatos de `/sobre`: todos derivados dos dados acima, nada inventado. */
export const facts = [
  {
    id: "years",
    value: YEARS_OF_EXPERIENCE,
    suffix: "+",
    title: { pt: "Anos de experiência", en: "Years of experience" },
    description: {
      pt: "Desde 2021 entregando software em produção, do primeiro estágio a times de consultoria em bancos.",
      en: "Shipping production software since 2021, from early roles to consulting teams inside banks.",
    },
  },
  {
    id: "companies",
    value: experiences.length,
    title: { pt: "Empresas", en: "Companies" },
    description: {
      pt: "Consultorias e empresas de tecnologia, em times nacionais e internacionais.",
      en: "Consultancies and tech companies, in national and international teams.",
    },
  },
  {
    id: "clients",
    value: corporateClients.length,
    title: { pt: "Clientes corporativos", en: "Corporate clients" },
    description: {
      pt: "Projetos para instituições financeiras e multinacionais de grande porte.",
      en: "Projects for major financial institutions and multinational companies.",
    },
  },
] as const satisfies readonly Fact[];

export const profile = {
  name: "Nathan Pereira",
  title: {
    pt: "Mobile & FullStack Developer",
    en: "Mobile & FullStack Developer",
  },
  yearsOfExperience: YEARS_OF_EXPERIENCE,
  location: { city: "Fortaleza", state: "CE", country: "Brasil" },
  bio: {
    pt: "Desenvolvedor Mobile & FullStack há mais de 5 anos, com passagem por projetos do Banco do Brasil, Bradesco e Sodexo. Construo sites, sistemas web e aplicativos Android e iOS com o mesmo rigor de engenharia exigido no setor bancário.",
    en: "Mobile & FullStack developer with 5+ years of experience, including projects for Banco do Brasil, Bradesco and Sodexo. I build websites, web systems and Android and iOS apps with the same engineering rigor required in banking.",
  },
  site: "https://nathanpereiradev.com.br",
  contact,
  socials,
  experiences,
  recommendations,
  techStack,
  trustedBy: [
    "Banco do Brasil",
    "Bradesco",
    "Sodexo",
    "Capgemini",
    "act digital",
    "Veica Tecnologia",
  ],
} as const satisfies Profile;
