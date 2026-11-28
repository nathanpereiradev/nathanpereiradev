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

export interface Recommendation {
  readonly id: string;
  readonly author: string;
  /** Cargo do autor; opcional para não inventar dados. */
  readonly authorRole?: Localized<string>;
  /** `pt` é a transcrição literal do LinkedIn; `en` é tradução. */
  readonly quote: Localized<string>;
  readonly source: "linkedin";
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
}
