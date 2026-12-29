import type { CompanyProfile, ProcessStep } from "./types";

export const companyProfile: CompanyProfile = {
  brandShort: "DVCT",
  brandFull: "DV Communication & Technology",
  parentName: "Digital Vigyapan",
  parentUrl: "https://digitalvigyapan.in/",
  relationshipLine: "A technology division of Digital Vigyapan",
  hero: {
    h1: "Engineering digital products for what comes next.",
    lead: "We design and build software, intelligent automation and cloud-enabled digital experiences — from first idea to dependable, scalable systems.",
    primaryCta: { label: "Explore our work", href: "/work" },
    secondaryCta: { label: "Discuss a project", href: "/contact" },
  },
};

export const engineeringProcessSteps: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Discover",
    description:
      "Define the business problem, constraints, audience and success criteria before committing to an architecture.",
  },
  {
    stepNumber: "02",
    title: "Architect",
    description:
      "Choose technical direction, integration boundaries and a delivery approach suited to real operational needs.",
  },
  {
    stepNumber: "03",
    title: "Design",
    description:
      "Validate user journeys, prototypes and accessible interfaces with clear hierarchy and purposeful structure.",
  },
  {
    stepNumber: "04",
    title: "Engineer",
    description:
      "Develop, integrate and iterate using agreed engineering standards, clean data boundaries and maintainable code.",
  },
  {
    stepNumber: "05",
    title: "Validate",
    description:
      "Test real workflows, security, accessibility and performance across devices before release.",
  },
  {
    stepNumber: "06",
    title: "Deploy & improve",
    description:
      "Launch with monitoring, structured feedback and an agreed maintenance plan for continuous improvement.",
  },
];
