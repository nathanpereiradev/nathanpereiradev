export type Locale = "pt" | "en";

export type Localized<T> = Readonly<Record<Locale, T>>;

export type SocialId = "linkedin" | "github" | "whatsapp" | "email";

export interface SocialLink {
  readonly id: SocialId;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
}

export interface Contact {
  readonly email: string;
  /** Número formatado para exibição. */
  readonly whatsappDisplay: string;
  /** Somente dígitos com DDI, usado no wa.me. */
  readonly whatsappNumber: string;
  /** Mensagem pré-preenchida ao abrir o WhatsApp. */
  readonly whatsappMessage: Localized<string>;
  readonly availability: Localized<string>;
}

/** Mês no formato ISO `YYYY-MM`. */
export type YearMonth = `${number}-${number}`;

export interface Period {
  readonly start: YearMonth;
  /** `null` = posição atual. */
  readonly end: YearMonth | null;
}

export interface Experience {
  readonly id: string;
  readonly company: string;
  /** Clientes/projetos atendidos via consultoria. */
  readonly clients: readonly string[];
  readonly role: Localized<string>;
  readonly period: Period;
  readonly stack: readonly string[];
}

/**
 * Citação dividida em duas metades: `highlight` é renderizada no `accent` (DESIGN.md).
 * `lead + " " + highlight` reproduz o texto original sem alterações.
 */
export interface RecommendationQuote {
  readonly lead: string;
  readonly highlight: string;
}

export interface Recommendation {
  readonly id: string;
  readonly author: string;
  /** Cargo do autor; opcional para não inventar dados. */
  readonly authorRole?: Localized<string>;
  /** `pt` é a transcrição literal do LinkedIn; `en` é tradução. */
  readonly quote: Localized<RecommendationQuote>;
  readonly source: "linkedin";
}

/** Número real exibido em `// Facts` (/sobre), sempre derivado dos dados. */
export interface Fact {
  readonly id: string;
  readonly value: number;
  readonly suffix?: string;
  readonly title: Localized<string>;
  readonly description: Localized<string>;
}

export type TechStackGroupId = "mobile" | "web-backend" | "architecture";

export interface TechStackGroup {
  readonly id: TechStackGroupId;
  readonly label: Localized<string>;
  readonly items: readonly string[];
}

export interface Profile {
  readonly name: string;
  readonly title: Localized<string>;
  readonly yearsOfExperience: number;
  readonly location: { readonly city: string; readonly state: string; readonly country: string };
  readonly bio: Localized<string>;
  readonly site: string;
  readonly contact: Contact;
  readonly socials: readonly SocialLink[];
  readonly experiences: readonly Experience[];
  readonly recommendations: readonly Recommendation[];
  readonly techStack: readonly TechStackGroup[];
  /** Empresas e clientes exibidos na faixa do Hero. */
  readonly trustedBy: readonly string[];
}

export interface ServiceCta {
  readonly label: Localized<string>;
  readonly href: Localized<string>;
}

export interface Service {
  readonly id: string;
  readonly number: `0${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`;
  readonly title: Localized<string>;
  readonly description: Localized<string>;
  readonly items: Localized<readonly string[]>;
  readonly cta: ServiceCta;
}

export type ProjectKind = "corporate-case" | "subdomain";
export type ProjectStatus = "live" | "coming-soon";

/** Mockup que emoldura o screenshot: iPhone (9:16) ou Pro Display XDR (16:9). */
export type ProjectDevice = "iphone" | "display";

export interface ProjectMedia {
  readonly device: ProjectDevice;
  /** Caminho a partir de `public/` (ex.: `/projects/case-banking.webp`). */
  readonly src: string;
  readonly alt: Localized<string>;
}

export interface Project {
  readonly id: string;
  readonly kind: ProjectKind;
  readonly status: ProjectStatus;
  readonly year: number | null;
  readonly title: Localized<string>;
  readonly summary: Localized<string>;
  readonly tags: Localized<readonly string[]>;
  /** Contexto de contratação (ex.: consultoria). Nunca nome interno de produto. */
  readonly context?: Localized<string>;
  readonly url: string | null;
  readonly media: ProjectMedia;
}

export type RouteId = "home" | "projetos" | "sobre" | "contato";

export interface Route {
  readonly id: RouteId;
  readonly href: `/${string}`;
  readonly label: Localized<string>;
}

export interface LocaleOption {
  readonly id: Locale;
  readonly short: string;
  /** Valor aplicado em `<html lang>`. */
  readonly htmlLang: string;
}

export type ProjectFilter = "all" | ProjectKind;
export type ProjectBadge = ProjectStatus | "nda";

/** Textos de interface (navegação, botões, filtros). */
export interface UiCopy {
  /** Metadata da Home, Open Graph e imagem de compartilhamento. */
  readonly seo: {
    readonly title: Localized<string>;
    readonly description: Localized<string>;
    readonly ogTagline: Localized<string>;
  };
  readonly locales: readonly LocaleOption[];
  readonly routes: readonly Route[];
  readonly nav: {
    readonly ariaLabel: Localized<string>;
    /** Rotas exibidas no menu (a Home fica na marca). */
    readonly links: readonly Exclude<RouteId, "home">[];
    readonly cta: Localized<string>;
    readonly openMenu: Localized<string>;
    readonly closeMenu: Localized<string>;
    readonly switchLocale: Localized<string>;
  };
  readonly portrait: {
    /** Avatar ilustrado, renderizado inline via `AvatarArt`. */
    readonly svg: string;
    /** Foto real opcional; quando existir em `public/`, tem prioridade. */
    readonly photo: string;
    readonly alt: Localized<string>;
  };
  readonly hero: {
    readonly ctaProjects: Localized<string>;
    readonly ctaWhatsapp: Localized<string>;
    readonly trustedByLabel: Localized<string>;
    /** Texto do marquee gigante. */
    readonly marquee: string;
  };
  readonly intro: {
    readonly label: Localized<string>;
    readonly statement: Localized<string>;
    readonly support: Localized<string>;
    readonly cta: Localized<string>;
  };
  readonly pages: Readonly<
    Record<Exclude<RouteId, "home">, { readonly label: Localized<string>; readonly title: Localized<string>; readonly lead: Localized<string> }>
  >;
  readonly facts: {
    readonly label: Localized<string>;
  };
  readonly timeline: {
    readonly label: Localized<string>;
    readonly current: Localized<string>;
    readonly techStackLabel: Localized<string>;
  };
  readonly about: {
    /** Texto de apoio ao lado do restante da bio (fatos de `experiences`). */
    readonly support: Localized<string>;
  };
  readonly workIndex: {
    readonly experienceLabel: Localized<string>;
  };
  readonly contactInfo: {
    readonly socialsLabel: Localized<string>;
  };
  readonly testimonials: {
    readonly label: Localized<string>;
  };
  readonly contactForm: {
    readonly name: Localized<string>;
    readonly email: Localized<string>;
    readonly message: Localized<string>;
    readonly submit: Localized<string>;
    /** Prefixos usados ao montar a mensagem enviada ao WhatsApp. */
    readonly whatsappTemplate: Localized<{ readonly name: string; readonly email: string }>;
    readonly opened: Localized<string>;
  };
  readonly cursor: {
    readonly view: Localized<string>;
  };
  readonly footer: {
    readonly marquee: Localized<string>;
    readonly labels: {
      readonly email: Localized<string>;
      readonly whatsapp: Localized<string>;
      readonly availability: Localized<string>;
    };
    readonly backToTop: Localized<string>;
    readonly rights: Localized<string>;
  };
  readonly transition: {
    /** Anunciado por leitores de tela ao trocar de página. */
    readonly navigating: Localized<string>;
  };
  readonly services: {
    readonly label: Localized<string>;
  };
  readonly projects: {
    readonly label: Localized<string>;
    readonly filterAriaLabel: Localized<string>;
    readonly filters: readonly { readonly id: ProjectFilter; readonly label: Localized<string> }[];
    readonly badges: Readonly<Record<ProjectBadge, Localized<string>>>;
  };
}
