import type { TechnologyGroup } from "./types";

export const technologyGroups: TechnologyGroup[] = [
  {
    id: "web",
    category: "Web & frontend",
    description:
      "Accessible, server-first interfaces and component architectures built for clarity and speed.",
    items: [
      { name: "React", status: "candidate" },
      { name: "Next.js", status: "candidate" },
      { name: "TypeScript", status: "candidate" },
      { name: "Tailwind CSS", status: "candidate" },
    ],
  },
  {
    id: "backend-data",
    category: "Backend & data",
    description:
      "Structured APIs, relational data modeling and reliable application services.",
    items: [
      { name: "Node.js", status: "candidate" },
      { name: "Python / FastAPI", status: "candidate" },
      { name: "PostgreSQL", status: "candidate" },
      { name: "Redis", status: "candidate" },
    ],
  },
  {
    id: "cloud-delivery",
    category: "Cloud & delivery",
    description:
      "Environment separation, automated release pipelines and cloud infrastructure.",
    items: [
      { name: "AWS", status: "confirmed", note: "User-stated capability" },
      { name: "Docker", status: "candidate" },
      { name: "GitHub Actions", status: "candidate" },
      { name: "Infrastructure as code", status: "candidate" },
    ],
  },
  {
    id: "ai-integrations",
    category: "AI & integrations",
    description:
      "Controlled model orchestration, retrieval pipelines and event-driven automation.",
    items: [
      { name: "Approved LLM APIs", status: "candidate" },
      { name: "Retrieval workflows", status: "candidate" },
      { name: "n8n / Webhooks", status: "candidate" },
    ],
  },
  {
    id: "mobile-commerce",
    category: "Mobile & commerce",
    description:
      "Cross-platform mobile experiences and commerce integrations, scoped per project.",
    items: [
      { name: "React Native / Flutter", status: "candidate" },
      { name: "Commerce APIs", status: "candidate" },
      { name: "Custom dashboards", status: "confirmed" },
    ],
  },
];
