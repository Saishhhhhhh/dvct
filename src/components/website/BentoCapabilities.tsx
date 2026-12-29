import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { AiWorkflowCanvas } from "@/components/ui/AiWorkflowCanvas";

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

        {/* Asymmetric Rounded Bento Grid with Real Product Mockups */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left column (1 wide top + 2 equal bottom) */}
          <div className="flex h-full flex-col gap-5 lg:col-span-7">
            <SpotlightCard
              tone="dark"
              className="group relative min-h-[280px] overflow-hidden bg-[#101014]"
            >
              {/* Angled zoomed real SaaS dashboard window peeking from right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-8 w-[64%] min-w-[300px] rotate-[-4deg] overflow-hidden rounded-t-xl border border-white/15 bg-white shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-[-2deg] group-hover:scale-[1.03] sm:w-[60%]"
              >
                <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#1B1B20] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="h-2 w-2 rounded-full bg-white/25" />
                  <span className="ml-2 font-body text-[10px] text-white/45">
                    SaaS Operations Portal
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/real-saas-dashboard.jpg"
                    alt="Real SaaS lead management and operations dashboard"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover object-left-top scale-[1.08] -translate-y-[5%]"
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#09090C] via-[#09090C]/85 to-[#09090C]/20"
              />
              <Link
                href="/services/saas-product-engineering"
                className="relative z-10 flex h-full min-h-[280px] flex-col justify-between p-8"
              >
                <div className="max-w-[360px]">
                  <h3 className="font-heading text-[24px] font-bold text-white">
                    SaaS &amp; Product Engineering
                  </h3>
                  <p className="mt-2 font-body text-[15px] text-[#E4E4E7]">
                    Multi-tenant foundations, onboarding, access controls and
                    operational interfaces built to grow cleanly.
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                  <ArrowRight
                    className="h-4 w-4 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  Explore capability
                </span>
              </Link>
            </SpotlightCard>

            <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Web Engineering — Real desktop website mockup zoomed in bg */}
              <SpotlightCard
                tone="dark"
                className="group relative min-h-[260px] overflow-hidden bg-[#101014]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-12 w-[92%] rotate-[-6deg] overflow-hidden rounded-t-xl border border-white/15 bg-black shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-[-4deg] group-hover:scale-[1.04]"
                >
                  <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#1B1B20] px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                  </div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/showcase-web-real.jpg"
                      alt="Real desktop e-commerce website showcase"
                      fill
                      sizes="(max-width: 640px) 100vw, 29vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090C]/95 via-[#09090C]/75 to-[#09090C]/55"
                />
                <Link
                  href="/services/web-engineering"
                  className="relative z-10 flex h-full min-h-[260px] flex-col justify-between p-7"
                >
                  <div>
                    <h3 className="font-heading text-[20px] font-bold text-white">
                      Web Engineering
                    </h3>
                    <p className="mt-1.5 max-w-[240px] font-body text-[14px] text-[#E4E4E7]">
                      Fast, accessible websites, customer portals and APIs.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                    <ArrowRight
                      className="h-4 w-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    Read more
                  </span>
                </Link>
              </SpotlightCard>

              {/* Mobile & Commerce Apps — Real mobile app mockup zoomed in bg */}
              <SpotlightCard
                tone="dark"
                className="group relative min-h-[260px] overflow-hidden bg-[#101014]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 right-2 w-[56%] rotate-[8deg] overflow-hidden rounded-[22px] border-[4px] border-[#26262C] bg-black shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:rotate-[5deg] group-hover:scale-[1.04]"
                >
                  <div className="relative aspect-[9/19] w-full">
                    <Image
                      src="/images/showcase-mobile-real.jpg"
                      alt="Real mobile application interface showcase"
                      fill
                      sizes="(max-width: 640px) 60vw, 18vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#09090C]/95 via-[#09090C]/75 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090C]/90 via-transparent to-[#09090C]/40"
                />
                <Link
                  href="/services/mobile-apps"
                  className="relative z-10 flex h-full min-h-[260px] flex-col justify-between p-7"
                >
                  <div className="max-w-[200px]">
                    <h3 className="font-heading text-[20px] font-bold text-white">
                      Mobile &amp; Commerce Apps
                    </h3>
                    <p className="mt-1.5 font-body text-[14px] text-[#E4E4E7]">
                      Tailored mobile experiences and commerce workflows.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                    <ArrowRight
                      className="h-4 w-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    Read more
                  </span>
                </Link>
              </SpotlightCard>
            </div>
          </div>

          {/* Right tall feature card — Live n8n / Gemini / Claude Workflow Canvas */}
          <div className="lg:col-span-5">
            <SpotlightCard
              tone="dark"
              className="group relative h-full bg-[#101014]"
            >
              <Link
                href="/services/ai-automation"
                className="relative z-10 flex h-full flex-col justify-between p-7"
              >
                <div>
                  <span className="inline-block rounded-full bg-[var(--color-accent)] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                    AI &amp; Cloud
                  </span>
                  <h3 className="mt-3 font-heading text-[24px] font-bold leading-[1.15] text-white sm:text-[26px]">
                    AI-led Engineering &amp; Automation
                  </h3>
                  <p className="mt-2 max-w-[380px] font-body text-[14px] leading-[1.55] text-[#D4D4D8]">
                    Structured workflows combining orchestration, approved AI
                    models and human review.
                  </p>

                  <AiWorkflowCanvas />
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <span className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                    <ArrowRight
                      className="h-4 w-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    Explore AI &amp; automation
                  </span>
                  <span className="font-body text-[12px] text-white/65">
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
