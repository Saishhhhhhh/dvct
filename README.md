# DVCT — DV Communication & Technology Website

Corporate technology division website for **DVCT** (technology division of [Digital Vigyapan](https://digitalvigyapan.in/)), built following `DVCT_WEBSITE_BUILD_SPEC.md`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict mode)
- **Styling:** Tailwind CSS v4 with shared CSS design tokens (`src/styles/tokens.css`, `src/styles/globals.css`)
- **Typography:** Manrope (headings) & Source Sans 3 (body) via `next/font/google`
- **Accessible Primitives:** Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-accordion`)
- **Icons:** Lucide React
- **Motion:** GSAP + ScrollTrigger (section reveals) and Motion (component micro-interactions), respecting `prefers-reduced-motion`
- **Validation:** React Hook Form + Zod (ready for Phase 2/3 enquiry form)

## Local Setup & Commands

```bash
pnpm install
pnpm dev         # Start local development server (http://localhost:3000)
pnpm typecheck   # Run TypeScript compiler check
pnpm lint        # Run ESLint
pnpm build       # Production build
pnpm start       # Start production server
```

## Architecture & Content Editing

- **Content Repository (`src/lib/content-repository.ts`):** Typed data abstraction separating UI components from the content source (`src/content/`). Designed so Phase 2/3 can swap in a headless CMS without rewriting page components.
- **Content Files (`src/content/`):**
  - `company.ts` — Brand identity, hero copy, and 6-step engineering process
  - `services.ts` — Capabilities catalog and summaries
  - `projects.ts` — Selected work records (`LinAI`, `Chutney.agency`, `Custom e-commerce dashboards`)
  - `technologies.ts` — Technology ecosystem groupings
- **Content & Asset Inventory:** See `docs/CONTENT_INVENTORY.md` for all pending approvals, screenshots, legal pages, and contact channels required before production launch.

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides. Never commit real secrets or `.env.local`.

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (defaults to `http://localhost:3000` in development)
- `ENQUIRY_WEBHOOK_URL` / `ENQUIRY_RECIPIENT_EMAIL` — Server-side enquiry delivery targets (Phase 3; leave unset in development preview)
