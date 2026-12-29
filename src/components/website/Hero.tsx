"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TubesBackground } from "@/components/ui/neon-flow";
import type { CompanyProfile } from "@/content/types";

interface HeroProps {
  company: CompanyProfile;
}

const PILLARS = [
  {
    label: "01",
    title: "Web & SaaS",
    desc: "Full-stack platforms",
    href: "/services/saas-product-engineering",
  },
  {
    label: "02",
    title: "AI & Automation",
    desc: "Workflow intelligence",
    href: "/services/ai-automation",
  },
  {
    label: "03",
    title: "Cloud & DevOps",
    desc: "AWS delivery & scale",
    href: "/services/cloud-devops",
  },
  {
    label: "04",
    title: "Custom Systems",
    desc: "Commerce & dashboards",
    href: "/services/ecommerce-dashboards",
  },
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

            {/* Architectural editorial bottom rail — hairline dividers, animated red top rule on hover */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0 }}
              animate={reduced ? undefined : { opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pointer-events-auto mt-12 border-t border-white/15"
            >
              <div className="flex flex-col lg:flex-row lg:items-stretch">
                <div className="grid flex-1 grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
                  {PILLARS.map((pillar) => (
                    <Link
                      key={pillar.label}
                      href={pillar.href}
                      className="group relative flex flex-col justify-between py-5 pr-5 lg:px-6 lg:first:pl-0 transition-colors"
                    >
                      {/* Crisp sweeping vermilion rule along the top border on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -top-[1px] h-[2px] origin-left scale-x-0 bg-[var(--color-accent)] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-x-100"
                      />

                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-[11px] font-bold tracking-[0.1em] text-[var(--color-accent-coral)] tabular-nums">
                          {pillar.label}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-white/30 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-coral)]"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="mt-3">
                        <p className="font-heading text-[15px] font-semibold tracking-[-0.01em] text-white/90 transition-colors group-hover:text-white">
                          {pillar.title}
                        </p>
                        <p className="mt-0.5 font-body text-[12px] text-white/55 transition-colors group-hover:text-white/75">
                          {pillar.desc}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Minimal circular scroll anchor */}
                <div className="hidden items-center border-l border-white/10 pl-6 lg:flex">
                  <a
                    href="#capabilities-bento"
                    aria-label="Scroll to capabilities"
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/75 transition-all duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white"
                  >
                    <ArrowDown
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          </Container>
        </TubesBackground>
      </div>
    </section>
  );
}
