"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AntigravityDots } from "@/components/backgrounds/AntigravityDots";
import type { ProjectItem } from "@/content/types";

interface WorkCarouselProps {
  projects: ProjectItem[];
}

export function WorkCarousel({ projects }: WorkCarouselProps) {
  const [index, setIndex] = React.useState(0);
  const total = projects.length;
  if (total === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Compute circular relative offset (-1, 0, +1, ...) so cards wrap seamlessly
  const getRelativeOffset = (idx: number) => {
    let diff = idx - index;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="relative overflow-x-clip bg-white py-24 text-[var(--color-ink)] lg:py-32">
      {/* Interactive zero-gravity floating dots on the white canvas */}
      <AntigravityDots />

      <Container className="relative z-10">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]">
            Selected work
          </p>
          <h2 className="type-h2 mt-3 text-balance text-[var(--color-ink)]">
            Digital products built for real-world use
          </h2>
        </div>
      </Container>

      {/* Full-card physical sliding carousel stage */}
      <div className="relative z-10 mt-16 w-full">
        <div className="relative mx-auto h-[680px] w-full max-w-[1680px] sm:h-[700px] lg:h-[560px]">
          {projects.map((project, idx) => {
            const offset = getRelativeOffset(idx);
            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <motion.div
                key={project.id}
                onClick={() => {
                  if (!isActive) setIndex(idx);
                }}
                initial={false}
                animate={{
                  x: `${offset * 106}%`,
                  scale: isActive ? 1 : 0.9,
                  opacity: isActive ? 1 : isVisible ? 0.38 : 0,
                  zIndex: isActive ? 20 : isVisible ? 10 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  translateX: "-50%",
                  translateY: "-50%",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={`w-[92%] max-w-[1140px] lg:w-[76%] ${
                  !isActive ? "cursor-pointer" : ""
                }`}
              >
                {/* Complete dark card with 3D MacBook & iPhone breaking out */}
                <div className="relative rounded-[28px] bg-[#0B0B0F] shadow-[0_28px_80px_rgba(0,0,0,0.22)]">
                  <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                    {/* Left Editorial Copy */}
                    <div className="relative z-10 flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:min-h-[450px] lg:p-11">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {project.categories.map((cat) => (
                            <span
                              key={cat}
                              className="rounded-full bg-white/10 px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.06em] text-white/90"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>

                        <h3 className="mt-6 font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[38px]">
                          {project.title}
                        </h3>

                        <p className="mt-4 font-body text-[15px] leading-[1.6] text-[#D4D4D8]">
                          {project.shortDescription}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.knownCapabilities.slice(0, 4).map((cap) => (
                            <span
                              key={cap}
                              className="font-body text-[12px] text-white/55"
                            >
                              &middot; {cap}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <Link
                          href={`/work/${project.slug}`}
                          tabIndex={isActive ? 0 : -1}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 font-body text-[14px] font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                        >
                          Explore project
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>

                        {project.websiteUrl ? (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 px-5 font-body text-[14px] font-semibold text-white transition-colors hover:border-white"
                          >
                            Visit site
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {/* Right 3D Breakout Silver MacBook Pro + Floating Titanium iPhone */}
                    <div
                      className="relative px-6 pb-8 lg:col-span-7 lg:-mr-10 lg:-mt-20 lg:pb-2 lg:pl-0 lg:pr-0"
                      style={{ perspective: "1300px" }}
                    >
                      <div className="relative mx-auto w-full max-w-[680px]">
                        {/* 3D Silver MacBook Pro */}
                        <div
                          style={{
                            transform:
                              "rotateY(-14deg) rotateX(9deg) rotateZ(-1.5deg)",
                            transformStyle: "preserve-3d",
                          }}
                        >
                          {/* Brushed Silver Aluminum Outer Shell */}
                          <div className="rounded-t-[20px] bg-gradient-to-br from-[#F4F4F5] via-[#C9C9D1] to-[#7A7A85] p-[3px] pb-0 shadow-[0_36px_80px_rgba(0,0,0,0.68)]">
                            {/* Inner Black Glass Screen Bezel */}
                            <div className="relative overflow-hidden rounded-t-[17px] border-[7px] border-b-[11px] border-[#111114] bg-black">
                              <div className="absolute left-1/2 top-0 z-20 flex h-3 w-16 -translate-x-1/2 items-center justify-center rounded-b-md bg-[#111114]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#3A3A44]" />
                              </div>
                              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0D]">
                                {project.media.src ? (
                                  <Image
                                    src={project.media.src}
                                    alt={project.media.alt}
                                    fill
                                    sizes="(max-width: 1024px) 92vw, 660px"
                                    className="object-cover object-top"
                                  />
                                ) : null}
                              </div>
                            </div>
                          </div>
                          {/* Realistic Brushed Silver Aluminum Lower Deck / Lip */}
                          <div className="relative mx-[-5.5%] h-[15px] rounded-b-[14px] rounded-t-[2px] bg-gradient-to-b from-[#F4F4F5] via-[#D4D4DA] to-[#7D7D88] shadow-[0_26px_45px_rgba(0,0,0,0.58)]">
                            <div className="mx-auto h-[5px] w-[19%] rounded-b-md bg-gradient-to-b from-[#9A9AA4] to-[#6E6E78]" />
                            <div className="h-px w-full bg-white/60" />
                          </div>
                        </div>

                        {/* Floating 3D Natural-Titanium iPhone Pro */}
                        {project.media.mobileSrc ? (
                          <div
                            className="absolute -bottom-6 -right-1 hidden w-[27%] min-w-[134px] sm:block lg:-bottom-6 lg:-right-6"
                            style={{
                              transform:
                                "rotateY(-18deg) rotateX(7deg) rotateZ(2.5deg) translateZ(75px)",
                            }}
                          >
                            <div className="rounded-[29px] bg-gradient-to-br from-[#F4F4F5] via-[#B4B4BE] to-[#5F5F68] p-[2.5px] shadow-[0_34px_70px_rgba(0,0,0,0.82)]">
                              <div className="relative overflow-hidden rounded-[26px] border-[4px] border-[#0F0F12] bg-black">
                                <div className="absolute left-1/2 top-2 z-20 h-3 w-12 -translate-x-1/2 rounded-full bg-black" />
                                <div className="relative aspect-[9/19] w-full overflow-hidden bg-[#0A0A0D]">
                                  <Image
                                    src={project.media.mobileSrc}
                                    alt={`${project.title} mobile view`}
                                    fill
                                    sizes="195px"
                                    className="object-cover object-top"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Straddling Circular Prev / Next Controls (positioned cleanly outside the phone) */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="absolute left-2 top-1/2 z-30 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-[#71717A]/90 text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#0A0A0C] sm:left-5 lg:left-[calc(50%-min(38vw,570px)-28px)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="absolute right-2 top-1/2 z-30 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-lg transition-all hover:scale-105 hover:bg-[var(--color-accent-hover)] sm:right-5 lg:right-[calc(50%-min(38vw,570px)-48px)] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Centered Pagination Dots */}
        <div className="mt-10 flex items-center justify-center gap-2 lg:mt-6">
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
      </div>
    </section>
  );
}
