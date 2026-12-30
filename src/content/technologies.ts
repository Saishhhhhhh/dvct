import type { TechnologyGroup } from "./types";

export const technologyGroups: TechnologyGroup[] = [
  {
    id: "frontend",
    category: "Frontend",
    description:
      "Accessible, server-first interfaces and typed component architectures engineered for speed and clarity.",
    items: [
      { name: "React", icon: "/icons/tech/react.svg", status: "candidate", note: "component UI foundation" },
      { name: "Next.js", icon: "/icons/tech/nextjs.svg", status: "candidate", note: "SSR & static speed" },
      { name: "TypeScript", icon: "/icons/tech/typescript.svg", status: "candidate", note: "end-to-end type safety" },
      { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.svg", status: "candidate", note: "design-token styling" },
      { name: "Vue.js", icon: "/icons/tech/vuejs.svg", status: "candidate", note: "lightweight reactive apps" },
      { name: "Vite", icon: "/icons/tech/vite.svg", status: "candidate", note: "instant HMR bundler" },
      { name: "Svelte", icon: "/icons/tech/svelte.svg", status: "candidate", note: "compiled zero-runtime UI" },
      { name: "Redux", icon: "/icons/tech/redux.svg", status: "candidate", note: "predictable app state" },
      { name: "Astro", icon: "/icons/tech/astro.svg", status: "candidate", note: "content-first islands" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    description:
      "Structured APIs, microservices and resilient business-logic layers built for predictable scale.",
    items: [
      { name: "Node.js", icon: "/icons/tech/nodejs.svg", status: "candidate", note: "event-driven services" },
      { name: "Express.js", icon: "/icons/tech/expressjs.svg", status: "candidate", note: "lean REST APIs" },
      { name: "Python", icon: "/icons/tech/python.svg", status: "candidate", note: "data & AI scripting" },
      { name: "FastAPI", icon: "/icons/tech/fastapi.svg", status: "candidate", note: "typed high-speed APIs" },
      { name: "NestJS", icon: "/icons/tech/nestjs.svg", status: "candidate", note: "modular enterprise APIs" },
      { name: "PHP", icon: "/icons/tech/php.svg", status: "candidate", note: "CMS & legacy bridges" },
      { name: "Django", icon: "/icons/tech/django.svg", status: "candidate", note: "batteries-included Python" },
      { name: "GraphQL", icon: "/icons/tech/graphql.svg", status: "candidate", note: "typed schema queries" },
      { name: "Laravel", icon: "/icons/tech/laravel.svg", status: "candidate", note: "rapid PHP backends" },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    description:
      "Relational, document and in-memory caching stores chosen for integrity and query performance.",
    items: [
      { name: "PostgreSQL", icon: "/icons/tech/postgresql.svg", status: "candidate", note: "relational backbone" },
      { name: "MongoDB", icon: "/icons/tech/mongodb.svg", status: "candidate", note: "flexible document store" },
      { name: "MySQL", icon: "/icons/tech/mysql.svg", status: "candidate", note: "structured transactional data" },
      { name: "Redis", icon: "/icons/tech/redis.svg", status: "candidate", note: "sub-ms caching & queues" },
      { name: "Supabase", icon: "/icons/tech/supabase.svg", status: "candidate", note: "Postgres + auth ready" },
      { name: "Firebase", icon: "/icons/tech/firebase.svg", status: "candidate", note: "realtime sync & auth" },
      { name: "Prisma", icon: "/icons/tech/prisma.svg", status: "candidate", note: "type-safe ORM layer" },
      { name: "Elasticsearch", icon: "/icons/tech/elasticsearch.svg", status: "candidate", note: "full-text & log search" },
      { name: "SQLite", icon: "/icons/tech/sqlite.svg", status: "candidate", note: "embedded edge storage" },
    ],
  },
  {
    id: "cloud-devops",
    category: "Cloud & DevOps",
    description:
      "Isolated staging/production environments, containerization and repeatable release pipelines.",
    items: [
      { name: "AWS", icon: "/icons/tech/aws.svg", status: "confirmed", note: "core cloud infrastructure" },
      { name: "Docker", icon: "/icons/tech/docker.svg", status: "candidate", note: "reproducible containers" },
      { name: "Kubernetes", icon: "/icons/tech/kubernetes.svg", status: "candidate", note: "orchestrated workloads" },
      { name: "GitHub Actions", icon: "/icons/tech/githubactions.svg", status: "candidate", note: "automated CI/CD" },
      { name: "Vercel", icon: "/icons/tech/vercel.svg", status: "candidate", note: "instant edge previews" },
      { name: "Nginx", icon: "/icons/tech/nginx.svg", status: "candidate", note: "reverse proxy & routing" },
      { name: "Cloudflare", icon: "/icons/tech/cloudflare.svg", status: "candidate", note: "CDN, DNS & edge WAF" },
      { name: "Terraform", icon: "/icons/tech/terraform.svg", status: "candidate", note: "infrastructure as code" },
      { name: "Linux", icon: "/icons/tech/linux.svg", status: "candidate", note: "hardened server runtime" },
    ],
  },
  {
    id: "ai",
    category: "Artificial Intelligence",
    description:
      "Approved LLM integrations, structured retrieval and guarded prompt pipelines with human oversight.",
    items: [
      { name: "OpenAI", icon: "/icons/tech/openai.svg", status: "candidate", note: "structured tool calling" },
      { name: "Claude", icon: "/icons/brands/claude-ai.svg", status: "candidate", note: "nuanced reasoning & copy" },
      { name: "Gemini", icon: "/icons/brands/google-gemini.svg", status: "candidate", note: "multimodal extraction" },
      { name: "LangChain", icon: "/icons/tech/langchain.svg", status: "candidate", note: "composable AI chains" },
      { name: "Hugging Face", icon: "/icons/tech/huggingface.svg", status: "candidate", note: "open-weights models" },
      { name: "Ollama", icon: "/icons/tech/ollama.svg", status: "candidate", note: "local private inference" },
      { name: "PyTorch", icon: "/icons/tech/pytorch.svg", status: "candidate", note: "custom model training" },
      { name: "TensorFlow", icon: "/icons/tech/tensorflow.svg", status: "candidate", note: "production ML pipelines" },
      { name: "Qdrant", icon: "/icons/tech/qdrant.svg", status: "candidate", note: "high-speed vector search" },
    ],
  },
  {
    id: "automation",
    category: "Automation",
    description:
      "Event-driven workflows, webhooks and custom API bridges that eliminate repetitive manual tasks.",
    items: [
      { name: "n8n", icon: "/icons/brands/n8n.svg", status: "candidate", note: "visual workflow engine" },
      { name: "Make", icon: "/icons/tech/make.svg", status: "candidate", note: "multi-app scenarios" },
      { name: "Zapier", icon: "/icons/tech/zapier.svg", status: "candidate", note: "rapid SaaS triggers" },
      { name: "Webhooks", fallbackIcon: "webhook", status: "candidate", note: "real-time event listeners" },
      { name: "Custom APIs", fallbackIcon: "api", status: "candidate", note: "bespoke system bridges" },
      { name: "Slack", icon: "/icons/tech/slack.svg", status: "candidate", note: "team ops & alerts" },
      { name: "HubSpot", icon: "/icons/tech/hubspot.svg", status: "candidate", note: "CRM & lead pipelines" },
      { name: "Airtable", icon: "/icons/tech/airtable.svg", status: "candidate", note: "structured ops tables" },
      { name: "Twilio", icon: "/icons/tech/twilio.svg", status: "candidate", note: "SMS & WhatsApp APIs" },
    ],
  },
  {
    id: "mobile-commerce",
    category: "Mobile & Commerce",
    description:
      "Cross-platform mobile apps, custom storefronts and verified payment gateway integrations.",
    items: [
      { name: "React Native", icon: "/icons/tech/react.svg", status: "candidate", note: "iOS & Android shared core" },
      { name: "Flutter", icon: "/icons/tech/flutter.svg", status: "candidate", note: "native-speed mobile UI" },
      { name: "Shopify", icon: "/icons/tech/shopify.svg", status: "candidate", note: "headless commerce" },
      { name: "WooCommerce", icon: "/icons/tech/woocommerce.svg", status: "candidate", note: "WordPress commerce" },
      { name: "Stripe", icon: "/icons/tech/stripe.svg", status: "candidate", note: "global billing & SaaS" },
      { name: "Razorpay", icon: "/icons/tech/razorpay.svg", status: "candidate", note: "India payments & UPI" },
      { name: "Expo", icon: "/icons/tech/expo.svg", status: "candidate", note: "OTA mobile builds" },
      { name: "WordPress", icon: "/icons/tech/wordpress.svg", status: "candidate", note: "editorial CMS & sites" },
      { name: "PayPal", icon: "/icons/tech/paypal.svg", status: "candidate", note: "international checkout" },
    ],
  },
];
