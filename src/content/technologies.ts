import type { TechnologyGroup } from "./types";

export const technologyGroups: TechnologyGroup[] = [
  {
    id: "frontend",
    category: "Frontend",
    description: "Accessible, server-first interfaces and typed UI architectures.",
    items: [
      { name: "React", icon: "/icons/tech/react.svg", status: "candidate" },
      { name: "Next.js", icon: "/icons/tech/nextjs.svg", status: "candidate" },
      { name: "TypeScript", icon: "/icons/tech/typescript.svg", status: "candidate" },
      { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.svg", status: "candidate" },
      { name: "Vue.js", icon: "/icons/tech/vuejs.svg", status: "candidate" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    description: "Structured APIs, microservices and business logic layers.",
    items: [
      { name: "Node.js", icon: "/icons/tech/nodejs.svg", status: "candidate" },
      { name: "Express.js", icon: "/icons/tech/expressjs.svg", status: "candidate" },
      { name: "Python", icon: "/icons/tech/python.svg", status: "candidate" },
      { name: "FastAPI", icon: "/icons/tech/fastapi.svg", status: "candidate" },
      { name: "NestJS", icon: "/icons/tech/nestjs.svg", status: "candidate" },
      { name: "PHP", icon: "/icons/tech/php.svg", status: "candidate" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    description: "Relational, document and in-memory caching data stores.",
    items: [
      { name: "PostgreSQL", icon: "/icons/tech/postgresql.svg", status: "candidate" },
      { name: "MongoDB", icon: "/icons/tech/mongodb.svg", status: "candidate" },
      { name: "MySQL", icon: "/icons/tech/mysql.svg", status: "candidate" },
      { name: "Redis", icon: "/icons/tech/redis.svg", status: "candidate" },
      { name: "Supabase", icon: "/icons/tech/supabase.svg", status: "candidate" },
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud & DevOps",
    description: "Infrastructure, container orchestration and automated delivery.",
    items: [
      { name: "AWS", icon: "/icons/tech/aws.svg", status: "confirmed", note: "User-stated capability" },
      { name: "Docker", icon: "/icons/tech/docker.svg", status: "candidate" },
      { name: "Kubernetes", icon: "/icons/tech/kubernetes.svg", status: "candidate" },
      { name: "GitHub Actions", icon: "/icons/tech/githubactions.svg", status: "candidate" },
      { name: "Vercel", icon: "/icons/tech/vercel.svg", status: "candidate" },
      { name: "Nginx", icon: "/icons/tech/nginx.svg", status: "candidate" },
    ],
  },
  {
    id: "ai",
    category: "Artificial Intelligence",
    description: "Approved LLM integrations, orchestration and model tooling.",
    items: [
      { name: "OpenAI", icon: "/icons/tech/openai.svg", status: "candidate" },
      { name: "Claude", icon: "/icons/brands/claude-ai.svg", status: "candidate" },
      { name: "Gemini", icon: "/icons/brands/google-gemini.svg", status: "candidate" },
      { name: "LangChain", icon: "/icons/tech/langchain.svg", status: "candidate" },
      { name: "Hugging Face", icon: "/icons/tech/huggingface.svg", status: "candidate" },
    ],
  },
  {
    id: "automation",
    category: "Automation",
    description: "Event-driven workflows, integrations and API bridges.",
    items: [
      { name: "n8n", icon: "/icons/brands/n8n.svg", status: "candidate" },
      { name: "Make", icon: "/icons/tech/make.svg", status: "candidate" },
      { name: "Zapier", icon: "/icons/tech/zapier.svg", status: "candidate" },
      { name: "Webhooks", fallbackIcon: "webhook", status: "candidate" },
      { name: "Custom APIs", fallbackIcon: "api", status: "candidate" },
    ],
  },
  {
    id: "mobile-commerce",
    category: "Mobile & Commerce",
    description: "Cross-platform mobile apps, storefronts and payment gateways.",
    items: [
      { name: "React Native", icon: "/icons/tech/react.svg", status: "candidate" },
      { name: "Flutter", icon: "/icons/tech/flutter.svg", status: "candidate" },
      { name: "Shopify", icon: "/icons/tech/shopify.svg", status: "candidate" },
      { name: "WooCommerce", icon: "/icons/tech/woocommerce.svg", status: "candidate" },
      { name: "Stripe", icon: "/icons/tech/stripe.svg", status: "candidate" },
      { name: "Razorpay", icon: "/icons/tech/razorpay.svg", status: "candidate" },
    ],
  },
];
