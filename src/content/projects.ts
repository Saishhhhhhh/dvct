import type { ProjectItem } from "./types";

export const projectsData: ProjectItem[] = [
  {
    id: "linai",
    slug: "linai",
    title: "LinAI",
    categories: ["AI & automation", "SaaS"],
    shortDescription:
      "An AI-assisted platform for LinkedIn content and engagement workflows, featuring voice personalization, content scheduling, comment assistance, carousel creation, profile analysis and growth analytics.",
    websiteUrl: "https://linai.app/",
    featuredOnHome: true,
    isFlagship: true,
    media: {
      src: "/images/work-linai.jpg",
      alt: "Illustrative monochrome and crimson editorial visual representing LinAI content SaaS platform",
      caption: "Illustrative visual — approved product screenshots pending sign-off.",
      publicApproved: false,
    },
    verifiedFacts: {
      scope: "AI SaaS product",
      statusNote: "Public product reference; engineering scope & screenshots pending confirmation",
    },
    publicSummary:
      "LinAI's public product describes AI-assisted LinkedIn content personalization, calendaring, engagement assistance, carousel generation, profile assessment and analytics.",
    knownCapabilities: [
      "Voice personalization",
      "Content scheduling",
      "Comment assistance",
      "Carousel creation",
      "Profile analysis",
      "Growth analytics",
    ],
    state: "published",
  },
  {
    id: "chutney-agency",
    slug: "chutney-agency",
    title: "Chutney.agency",
    categories: ["Web platform"],
    shortDescription:
      "A digital web platform project identified in the DVCT portfolio.",
    websiteUrl: "https://chutney.agency/",
    featuredOnHome: true,
    isFlagship: false,
    media: {
      src: "/images/work-chutney.jpg",
      alt: "Illustrative black, white and crimson architectural visual representing Chutney.agency web platform",
      caption: "Illustrative visual — project scope & screenshots pending confirmation.",
      publicApproved: false,
    },
    verifiedFacts: {
      scope: "Web platform",
      statusNote: "Case study details and screenshots pending team confirmation",
    },
    publicSummary:
      "Digital project identified by the DVCT team. Detailed problem statement, technical stack and visual assets are tracked in the content inventory for confirmation.",
    knownCapabilities: ["Web engineering"],
    state: "published",
  },
  {
    id: "ecommerce-dashboards",
    slug: "ecommerce-dashboards",
    title: "Custom e-commerce dashboards",
    categories: ["Custom software", "E-commerce", "Dashboards"],
    shortDescription:
      "Custom dashboard engineering work supporting e-commerce operations and internal business workflows.",
    featuredOnHome: true,
    isFlagship: false,
    media: {
      src: "/images/work-ecommerce.jpg",
      alt: "Illustrative minimalist grid visual representing custom e-commerce operations dashboards",
      caption: "Illustrative visual — sanitized dashboard captures pending review.",
      publicApproved: false,
    },
    verifiedFacts: {
      scope: "E-commerce & operational dashboards",
      statusNote: "Sanitized screenshots and workflow scope pending approval",
    },
    publicSummary:
      "Custom dashboard engineering work for e-commerce operations, identified by the DVCT team. Specific integrations and workflows will be published once sanitized assets are approved.",
    knownCapabilities: ["Custom dashboards", "E-commerce workflows"],
    state: "published",
  },
];
