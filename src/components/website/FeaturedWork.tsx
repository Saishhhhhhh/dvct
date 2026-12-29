import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { ProjectItem } from "@/content/types";

interface FeaturedWorkProps {
  projects: ProjectItem[];
}

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  const flagship = projects.find((p) => p.isFlagship) ?? projects[0];
  const secondary = projects.filter((p) => p.id !== flagship?.id);

  return (
    <section className="bg-[#0A0A0A] py-20 text-white lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 sm:flex-row sm:items-end">
          <SectionHeading
            theme="dark"
            eyebrow="Selected work"
            title="Technology in action."
            lead="A selection of digital products and systems developed by our team."
          />
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:text-[var(--color-accent)]"
          >
            View all work
            <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          </Link>
        </div>

        {/* Flagship Horizontal Showcase Card */}
        {flagship ? (
          <ScrollReveal className="mt-12">
            <SpotlightCard tone="dark" className="group">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                  {flagship.media.src ? (
                    <Image
                      src={flagship.media.src}
                      alt={flagship.media.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/40"
                  />
                  <span className="absolute bottom-4 left-4 bg-black/75 px-3 py-1.5 font-body text-[12px] text-[#D4D4D8] backdrop-blur-sm">
                    {flagship.media.caption}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
                        {flagship.categories.join(" · ")}
                      </span>
                      {flagship.websiteUrl ? (
                        <a
                          href={flagship.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-white/80 hover:text-[var(--color-accent)] transition-colors"
                        >
                          linai.app
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>

                    <h3 className="type-h2 mt-3 text-white">{flagship.title}</h3>
                    <p className="mt-4 font-body text-[16px] leading-[1.6] text-[#D4D4D8]">
                      {flagship.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {flagship.knownCapabilities.map((cap) => (
                        <span
                          key={cap}
                          className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-body text-[12px] font-medium text-white/90"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <Link
                      href={`/work/${flagship.slug}`}
                      className="inline-flex items-center gap-2 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:text-[var(--color-accent)]"
                    >
                      Explore project
                      <ArrowRight
                        className="h-4 w-4 text-[var(--color-accent)] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        ) : null}

        {/* Two Equal-Width Editorial Project Tiles */}
        {secondary.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondary.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.08}>
                <SpotlightCard tone="dark" className="group flex h-full flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10">
                    {project.media.src ? (
                      <Image
                        src={project.media.src}
                        alt={project.media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : null}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 bg-black/70 px-2.5 py-1 font-body text-[11px] text-[#D4D4D8] backdrop-blur-sm">
                      {project.media.caption}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent)]">
                          {project.categories.join(" · ")}
                        </span>
                        {project.websiteUrl ? (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-white/80 hover:text-[var(--color-accent)] transition-colors"
                          >
                            Live site
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>

                      <h3 className="type-h3 mt-3 text-white">{project.title}</h3>
                      <p className="mt-3 font-body text-[15px] leading-[1.6] text-[#D4D4D8]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-white/10 pt-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:text-[var(--color-accent)]"
                      >
                        Explore project
                        <ArrowRight
                          className="h-4 w-4 text-[var(--color-accent)] transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
