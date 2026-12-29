import type { ServiceItem } from "./types";

export const servicesData: ServiceItem[] = [
  {
    id: "web-engineering",
    slug: "web-engineering",
    title: "Web engineering",
    shortDescription:
      "Dependable, accessible websites and full-stack web applications.",
    summary:
      "Responsive websites, web applications, portals, APIs, CMS integrations and full-stack solutions engineered for long-term maintainability.",
    deliverables: [
      "Full-stack web applications and customer portals",
      "Responsive, accessible corporate and product websites",
      "API design, CMS integrations and structured content workflows",
    ],
    scenarios: [
      "Modernizing an existing web presence into a fast, maintainable platform",
      "Building a custom web portal connected to internal business data",
    ],
    featuredOnHome: true,
    state: "published",
  },
  {
    id: "saas-product-engineering",
    slug: "saas-product-engineering",
    title: "SaaS & product engineering",
    shortDescription:
      "Product foundations, dashboards and multi-tenant systems.",
    summary:
      "End-to-end SaaS product architecture covering onboarding, authentication, role-based permissions, tenant separation, operational dashboards and reporting.",
    deliverables: [
      "Multi-tenant application architecture and access controls",
      "Onboarding flows, workspaces and operational interfaces",
      "Reporting views and billing integrations where required",
    ],
    scenarios: [
      "Taking a new software product from initial concept to launchable v1",
      "Structuring permissions and tenant boundaries for B2B customers",
    ],
    featuredOnHome: true,
    state: "published",
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI & automation",
    shortDescription:
      "Intelligent workflows and focused task automation.",
    summary:
      "Practical AI integration and workflow automation built around clear data boundaries, human review checkpoints and measurable operational fit.",
    deliverables: [
      "LLM-assisted workflows with structured validation",
      "Document processing, search and retrieval use cases",
      "Tool orchestration, webhooks and human-in-the-loop review",
    ],
    scenarios: [
      "Reducing repetitive manual drafting, triage or data preparation",
      "Connecting existing business tools with reliable automated triggers",
    ],
    featuredOnHome: true,
    state: "published",
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    shortDescription:
      "Deployment, infrastructure and reliability on approved cloud platforms.",
    summary:
      "AWS infrastructure setup, environment separation, CI/CD pipelines, containerization where appropriate, observability and release strategy.",
    deliverables: [
      "AWS environment design and deployment architecture",
      "Automated CI/CD pipelines and release workflows",
      "Monitoring, logging, backup and recovery planning",
    ],
    scenarios: [
      "Separating staging and production environments with repeatable releases",
      "Improving deployment reliability and visibility into system health",
    ],
    featuredOnHome: true,
    state: "published",
  },
  {
    id: "ecommerce-dashboards",
    slug: "ecommerce-dashboards",
    title: "E-commerce & custom dashboards",
    shortDescription:
      "Tailored business and commerce workflows.",
    summary:
      "Storefronts, commerce integrations, order and operations workflows, reporting and custom internal dashboards designed around real team processes.",
    deliverables: [
      "Custom commerce storefronts and checkout integrations",
      "Operations, inventory and order management dashboards",
      "Reporting views tailored to commercial workflows",
    ],
    scenarios: [
      "Replacing fragmented spreadsheets with a unified operations dashboard",
      "Connecting storefront activity with fulfilment and reporting",
    ],
    featuredOnHome: true,
    state: "published",
  },
  {
    id: "mobile-apps",
    slug: "mobile-apps",
    title: "Mobile applications",
    shortDescription:
      "Mobile experiences connected to reliable backends.",
    summary:
      "Cross-platform or native-ready mobile product experiences, backend APIs and release workflows, subject to project scope confirmation.",
    deliverables: [
      "Mobile application interfaces and shared API integration",
      "Authentication, offline-aware states and release preparation",
    ],
    scenarios: [
      "Extending an existing web platform to iOS and Android users",
    ],
    availabilityNote: "Available subject to scope confirmation",
    featuredOnHome: true,
    state: "published",
  },
  {
    id: "product-design",
    slug: "product-design",
    title: "Product design",
    shortDescription:
      "Discovery, information architecture, UI/UX and reusable design systems.",
    summary:
      "Structured product discovery, user flows, accessible interface design and component systems that bridge design intent and engineering execution.",
    deliverables: [
      "Information architecture and user journey mapping",
      "Interactive prototypes and WCAG-aligned interface systems",
    ],
    scenarios: [
      "Clarifying product scope and UX before full engineering build",
    ],
    availabilityNote: "Available subject to scope confirmation",
    featuredOnHome: false,
    state: "published",
  },
  {
    id: "custom-software",
    slug: "custom-software",
    title: "Custom software & integrations",
    shortDescription:
      "Internal applications, admin systems and data integrations.",
    summary:
      "Bespoke internal tools, admin platforms, CRM/ERP integrations and automated data flows built for specific operational requirements.",
    deliverables: [
      "Internal operational tools and administrative portals",
      "API bridges and data synchronization across business systems",
    ],
    scenarios: [
      "Integrating disconnected internal tools into a single reliable workflow",
    ],
    featuredOnHome: false,
    state: "published",
  },
];
