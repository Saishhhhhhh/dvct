import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ParticleFieldCanvas } from "@/components/backgrounds/ParticleFieldCanvas";

const ECOSYSTEM_ITEMS = [
  { name: "AWS", category: "Cloud capability" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Web platform" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python / FastAPI", category: "Services & AI" },
  { name: "PostgreSQL", category: "Data" },
  { name: "Docker", category: "Delivery" },
];

export function EcosystemLight() {
  return (
    <section className="relative overflow-hidden bg-[#F5F5F7] py-20 text-[var(--color-ink)] lg:py-28">
      {/* Subtle flowing red stippled particle waves behind floating white cards */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
        <ParticleFieldCanvas variant="light" density={58} />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-[920px] text-center">
          <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ECOSYSTEM_ITEMS.slice(0, 4).map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[var(--color-line)] bg-white/95 px-5 py-6 shadow-sm backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <p className="font-heading text-[18px] font-bold text-[var(--color-ink)]">
                  {item.name}
                </p>
                <p className="mt-1 font-body text-[12px] text-[var(--color-body)]">
                  {item.category}
                </p>
              </div>
            ))}
          </div>

          <h2 className="type-h2 text-[var(--color-ink)]">
            Our technology ecosystem
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] font-body text-[16px] text-[var(--color-body)]">
            Tools and platforms selected for reliability, maintainability and
            real operational fit — never listed as partnerships unless formally
            verified.
          </p>
          <div className="mt-6">
            <Button href="/technologies" size="default">
              Explore technologies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ECOSYSTEM_ITEMS.slice(4).map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[var(--color-line)] bg-white/95 px-5 py-6 shadow-sm backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <p className="font-heading text-[18px] font-bold text-[var(--color-ink)]">
                  {item.name}
                </p>
                <p className="mt-1 font-body text-[12px] text-[var(--color-body)]">
                  {item.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
