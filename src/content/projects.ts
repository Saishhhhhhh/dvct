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
      src: "/images/work-linai-desktop.jpg",
      mobileSrc: "/images/work-linai-mobile.jpg",
      alt: "LinAI desktop and mobile web application screenshots",
      caption: "Desktop & mobile views — linai.app",
      publicApproved: true,
    },
    verifiedFacts: {
      scope: "AI SaaS product",
      statusNote: "Live product reference",
    },
    publicSummary:
      "AI-assisted LinkedIn content personalization, scheduling, engagement assistance, carousel generation, profile assessment and analytics.",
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
    id: "parcos",
    slug: "parcos",
    title: "Parcos",
    categories: ["E-commerce", "Web platform"],
    shortDescription:
      "A luxury beauty and fragrance e-commerce experience built across desktop and mobile, combining editorial merchandising, rich category discovery and streamlined browsing.",
    featuredOnHome: true,
    isFlagship: false,
    media: {
      src: "/images/work-parcos-desktop.jpg",
      mobileSrc: "/images/work-parcos-mobile.jpg",
      alt: "Parcos luxury e-commerce desktop and mobile screenshots",
      caption: "Desktop & mobile storefront views",
      publicApproved: true,
    },
    verifiedFacts: {
      scope: "Luxury e-commerce storefront",
      statusNote: "Desktop & mobile showcase",
    },
    publicSummary:
      "High-contrast luxury retail storefront across fragrance, makeup, skin and hair categories with mobile-first navigation.",
    knownCapabilities: [
      "E-commerce storefront",
      "Category discovery",
      "Responsive mobile UX",
    ],
    state: "published",
  },
  {
    id: "chutney-agency",
    slug: "chutney-agency",
    title: "Chutney.agency Portal",
    categories: ["Custom software", "SaaS", "Dashboards"],
    shortDescription:
      "An internal agency operations portal bringing together project tracking, tasks, attendance, deliverables, announcements and role-based workflows across desktop and mobile.",
    websiteUrl: "https://chutney.agency/",
    featuredOnHome: true,
    isFlagship: false,
    media: {
      src: "/images/work-chutney-desktop.jpg",
      mobileSrc: "/images/work-chutney-mobile.jpg",
      alt: "Chutney.agency operations portal desktop and mobile screenshots",
      caption: "Desktop & mobile operations portal",
      publicApproved: true,
    },
    verifiedFacts: {
      scope: "Operations & project portal",
      statusNote: "Internal portal showcase",
    },
    publicSummary:
      "Full-stack internal workspace combining dashboards, tasks, deliverables, attendance, and client/team management.",
    knownCapabilities: [
      "Task & project tracking",
      "Deliverables dashboard",
      "Attendance & leave",
      "Mobile web workspace",
    ],
    state: "published",
  },
  {
    id: "evolo",
    slug: "evolo",
    title: "Evolo",
    categories: ["Web platform"],
    shortDescription:
      "A modern architectural brand website showcasing slim profile partition and interior systems, complete with responsive product discovery, e-catalogue browsing and enquiry flows.",
    featuredOnHome: true,
    isFlagship: false,
    media: {
      src: "/images/work-evolo-desktop.jpg",
      mobileSrc: "/images/work-evolo-mobile.jpg",
      alt: "Evolo architectural website desktop and mobile screenshots",
      caption: "Desktop & mobile brand website",
      publicApproved: true,
    },
    verifiedFacts: {
      scope: "Brand & catalogue website",
      statusNote: "Desktop & mobile showcase",
    },
    publicSummary:
      "Responsive showcase website for architectural partition systems featuring editorial hero imagery, catalogue browsing and enquiry journeys.",
    knownCapabilities: [
      "Responsive web engineering",
      "Product catalogue",
      "Lead enquiry flow",
    ],
    state: "published",
  },
];
