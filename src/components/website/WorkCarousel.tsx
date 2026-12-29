"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { ProjectItem } from "@/content/types";

interface WorkCarouselProps {
  projects: ProjectItem[];
}

export function WorkCarousel({ projects }: WorkCarouselProps) {
  const [index, setIndex] = React.useState(0);
  const reduced = useReducedMotion();
  const active = projects[index] ?? projects[0];

  if (!active) return null;

  const prev = () => setIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setIndex((i) => (i + 1) % projects.length);

  return (
    <section className="bg-white py-20 text-[var(--color-ink)] lg:py-28">
      <Container>
        <div className="mx-auto max-w-[780px] text-center">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]">
            Selected work
          </p>
          <h2 className="type-h2 mt-3 text-[var(--color-ink)]">
            Digital products built for real-world use
          </h2>
        </div>

        {/* Rounded Featured Showcase Carousel */}
        <div className="relative mt-12">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0D0D10] text-white shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduced ? undefined : { opacity: 0, x: 24 }}
                animate={reduced ? undefined : { opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid min-h-[440px] grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Content */}
                <div className="relative z-10 flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      {active.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full bg-white/10 px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.06em] text-white/90"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-6 font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px]">
                      {active.title}
                    </h3>

                    <p className="mt-4 max-w-[460px] font-body text-[16px] leading-[1.6] text-[#D4D4D8]">
                      {active.shortDescription}
                    </p>

                    <p className="mt-4 font-body text-[12px] text-[var(--color-muted-dark)]">
                      {active.media.caption}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/work/${active.slug}`}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 font-body text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                    >
                      Explore project
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {active.websiteUrl ? (
                      <a
                        href={active.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 px-5 font-body text-[14px] font-semibold text-white transition-colors hover:border-white"
                      >
                        Visit site
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Right Editorial Visual */}
                <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-full">
                  {active.media.src ? (
                    <Image
                      src={active.media.src}
                      alt={active.media.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  ) : null}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D0D10] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0D0D10] lg:via-[#0D0D10]/20 lg:to-transparent"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Circular Arrow Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-current={idx === index ? "true" : undefined}
                  onClick={() => setIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === index
                      ? "w-8 bg-[var(--color-accent)]"
                      : "w-2 bg-[var(--color-line)] hover:bg-[var(--color-body)]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] bg-white text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next project"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-colors hover:bg-[var(--color-accent-hover)] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
