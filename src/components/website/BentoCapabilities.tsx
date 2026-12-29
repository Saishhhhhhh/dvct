import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function BentoCapabilities() {
  return (
    <section
      id="capabilities-bento"
      className="bg-[#08080A] py-16 text-white lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="type-h2 text-white">
              Built for the modern
              <br />
              product engineering era
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="type-lead max-w-[520px] text-[var(--color-muted-dark)]">
              Our software engineering, AI automation and cloud expertise
              converge to turn ambitious ideas into dependable systems.
            </p>
          </div>
        </div>

        {/* Asymmetric Rounded Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left column (2 stacked rows: wide top + 2 small bottom) */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <SpotlightCard tone="dark" className="group relative min-h-[260px]">
              <Image
                src="/images/work-linai.jpg"
                alt="Illustrative editorial visual representing intelligent SaaS workflows"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/90 via-[#0A0A0C]/55 to-transparent"
              />
              <Link
                href="/services/saas-product-engineering"
                className="relative z-10 flex h-full min-h-[260px] flex-col justify-between p-8"
              >
                <div className="max-w-[380px]">
                  <h3 className="font-heading text-[24px] font-bold text-white">
                    SaaS &amp; Product Engineering
                  </h3>
                  <p className="mt-2 font-body text-[15px] text-[#D4D4D8]">
                    Multi-tenant foundations, onboarding, access controls and
                    operational interfaces built to grow cleanly.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white group-hover:text-[var(--color-accent-coral)] transition-colors">
                  <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  Explore capability
                </span>
              </Link>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <SpotlightCard tone="dark" className="group relative min-h-[240px]">
                <Image
                  src="/images/work-chutney.jpg"
                  alt="Illustrative monochrome and red architectural visual representing web engineering"
                  fill
                  sizes="(max-width: 640px) 100vw, 29vw"
                  className="object-cover opacity-50 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/95 via-[#0A0A0C]/55 to-transparent"
                />
                <Link
                  href="/services/web-engineering"
                  className="relative z-10 flex h-full min-h-[240px] flex-col justify-between p-7"
                >
                  <div>
                    <h3 className="font-heading text-[20px] font-bold text-white">
                      Web Engineering
                    </h3>
                    <p className="mt-1.5 font-body text-[14px] text-[#D4D4D8]">
                      Fast, accessible websites, customer portals and APIs.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white group-hover:text-[var(--color-accent-coral)] transition-colors">
                    <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    Read more
                  </span>
                </Link>
              </SpotlightCard>

              <SpotlightCard tone="dark" className="group relative min-h-[240px]">
                <Image
                  src="/images/work-ecommerce.jpg"
                  alt="Illustrative precision grid visual representing cloud and commerce systems"
                  fill
                  sizes="(max-width: 640px) 100vw, 29vw"
                  className="object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/95 via-[#0A0A0C]/55 to-transparent"
                />
                <Link
                  href="/services/ecommerce-dashboards"
                  className="relative z-10 flex h-full min-h-[240px] flex-col justify-between p-7"
                >
                  <div>
                    <h3 className="font-heading text-[20px] font-bold text-white">
                      E-commerce &amp; Dashboards
                    </h3>
                    <p className="mt-1.5 font-body text-[14px] text-[#D4D4D8]">
                      Tailored commerce workflows and operational reporting.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white group-hover:text-[var(--color-accent-coral)] transition-colors">
                    <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    Read more
                  </span>
                </Link>
              </SpotlightCard>
            </div>
          </div>

          {/* Right tall feature card */}
          <div className="lg:col-span-5">
            <SpotlightCard tone="dark" className="group relative h-full min-h-[420px]">
              <Image
                src="/images/ai-workflow-visual.jpg"
                alt="Illustrative precision slate and smoked-glass visual representing AI-led engineering"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/80 via-[#0A0A0C]/35 to-[#0A0A0C]/90"
              />
              <Link
                href="/services/ai-automation"
                className="relative z-10 flex h-full min-h-[420px] flex-col justify-between p-8 sm:p-10"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-accent)]/20 px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent-coral)]">
                    AI &amp; Cloud
                  </span>
                  <h3 className="mt-4 font-heading text-[28px] font-bold leading-[1.15] text-white sm:text-[32px]">
                    AI-led Engineering &amp; Automation
                  </h3>
                  <p className="mt-3 max-w-[380px] font-body text-[15px] leading-[1.6] text-[#D4D4D8]">
                    Structured automation, retrieval pipelines and human-review
                    workflows designed around real business processes — not
                    hype.
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
                  <span className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white group-hover:text-[var(--color-accent-coral)] transition-colors">
                    <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    Explore AI &amp; automation
                  </span>
                  <span className="font-body text-[12px] text-[var(--color-muted-dark)]">
                    AWS ready
                  </span>
                </div>
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
