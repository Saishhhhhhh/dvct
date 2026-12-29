"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TubesBackground } from "@/components/ui/neon-flow";
import type { CompanyProfile } from "@/content/types";

interface HeroProps {
  company: CompanyProfile;
}

const PILLARS = [
  { label: "01", title: "Web & SaaS", desc: "Full-stack platforms" },
  { label: "02", title: "AI & Automation", desc: "Workflow intelligence" },
  { label: "03", title: "Cloud & DevOps", desc: "AWS delivery & scale" },
  { label: "04", title: "Custom Systems", desc: "Commerce & dashboards" },
];

export function Hero({ company }: HeroProps) {
  const { hero } = company;
  const reduced = useReducedMotion();

  return (
    <section className="bg-white p-[20px]">
      <div className="relative w-full overflow-hidden rounded-[28px] bg-black text-white">
        <TubesBackground className="min-h-[calc(100svh-40px)]">
          <Container className="relative z-10 flex min-h-[calc(100svh-40px)] flex-col justify-between pb-10 pt-28 sm:pt-32 lg:pb-12 lg:pt-36">
            {/* Left-aligned spacious editorial hero */}
            <div className="my-auto max-w-[720px]">
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 12 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/50 px-4 py-1.5 backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
                />
                <span className="font-body text-[13px] font-medium text-white/95">
                  {company.brandFull}
                </span>
              </motion.div>

              <motion.h1
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="type-hero-h1 text-white drop-shadow-[0_0_24px_rgba(0,0,0,0.95)]"
              >
                Engineering digital products for{" "}
                <span className="text-[var(--color-accent-coral)]">
                  what comes next.
                </span>
              </motion.h1>

              <motion.p
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="type-lead mt-6 max-w-[560px] text-[#E4E4E7] drop-shadow-[0_0_16px_rgba(0,0,0,0.95)]"
              >
                {hero.lead}
              </motion.p>

              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.24,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3.5"
              >
                <Button href={hero.primaryCta.href} size="lg">
                  {hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={hero.secondaryCta.href}
                  variant="secondary-dark"
                  size="lg"
                  className="bg-black/45 backdrop-blur-md"
                >
                  {hero.secondaryCta.label}
                </Button>
              </motion.div>
            </div>

            {/* Bottom minimal capability rail + vertical scroll cue */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0 }}
              animate={reduced ? undefined : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-12 flex items-end justify-between gap-6 border-t border-white/15 pt-5"
            >
              <div className="grid flex-1 grid-cols-2 gap-4 lg:grid-cols-4">
                {PILLARS.map((pillar) => (
                  <div key={pillar.label}>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-[12px] font-bold text-[var(--color-accent-coral)]">
                        {pillar.label}
                      </span>
                      <span className="font-heading text-[14px] font-semibold text-white">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="mt-0.5 font-body text-[12px] text-white/65">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="#capabilities-bento"
                aria-label="Scroll to capabilities"
                className="pointer-events-auto hidden shrink-0 flex-col items-center gap-2 font-body text-[11px] uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white sm:flex"
              >
                <span className="[writing-mode:vertical-rl]">Scroll down</span>
                <ArrowDown
                  className="h-3.5 w-3.5 text-[var(--color-accent-coral)]"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </Container>
        </TubesBackground>
      </div>
    </section>
  );
}
