import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ParticleFieldCanvas } from "@/components/backgrounds/ParticleFieldCanvas";
import type { ProcessStep } from "@/content/types";

interface EngineeringProcessProps {
  steps: ProcessStep[];
}

export function EngineeringProcess({ steps }: EngineeringProcessProps) {
  return (
    <section className="relative overflow-hidden bg-white py-20 text-[var(--color-ink)] lg:py-28">
      {/* Decorative subtle wave in lower-left corner */}
      <div className="pointer-events-none absolute -bottom-12 -left-16 h-[320px] w-[480px] opacity-55">
        <ParticleFieldCanvas variant="light" density={36} />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left sticky editorial intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
              How we work
            </p>
            <h2 className="type-h2 mt-3 text-[var(--color-ink)]">
              From idea to launch — and beyond.
            </h2>
            <p className="mt-4 font-body text-[16px] leading-[1.6] text-[var(--color-body)]">
              A disciplined six-step engineering sequence designed to keep
              architecture clear, risk low and delivery predictable.
            </p>
            <div className="mt-7">
              <Button href="/about" size="default">
                About DVCT
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right 2x3 rounded dark particle-wave cards */}
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {steps.map((step) => (
              <li
                key={step.stepNumber}
                className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-[#0D0D10] p-7 text-white transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-95">
                  <ParticleFieldCanvas variant="dark" density={34} />
                </div>

                <div className="relative z-10">
                  <span className="font-heading text-[13px] font-bold text-[var(--color-accent-coral)]">
                    {step.stepNumber}
                  </span>
                  <h3 className="mt-2 font-heading text-[22px] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 font-body text-[14px] leading-[1.6] text-[#D4D4D8]">
                    {step.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center gap-2 font-body text-[13px] font-medium text-white/75 group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                  Stage {step.stepNumber}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
