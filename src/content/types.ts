export type PublishState = "published" | "draft";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  summary: string;
  deliverables: string[];
  scenarios: string[];
  availabilityNote?: string;
  featuredOnHome: boolean;
  state: PublishState;
}

export interface ProjectMedia {
  src?: string;
  mobileSrc?: string;
  alt: string;
  caption: string;
  publicApproved: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  categories: string[];
  shortDescription: string;
  websiteUrl?: string;
  featuredOnHome: boolean;
  isFlagship?: boolean;
  media: ProjectMedia;
  verifiedFacts: {
    scope: string;
    statusNote: string;
  };
  publicSummary: string;
  knownCapabilities: string[];
  state: PublishState;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface TechnologyGroup {
  id: string;
  category: string;
  description: string;
  items: {
    name: string;
    icon?: string;
    fallbackIcon?: "webhook" | "api";
    status: "confirmed" | "candidate";
    note?: string;
  }[];
}

export interface CompanyProfile {
  brandShort: string;
  brandFull: string;
  parentName: string;
  parentUrl: string;
  relationshipLine: string;
  hero: {
    h1: string;
    lead: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}
