"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AntigravityDots } from "@/components/backgrounds/AntigravityDots";
import type { ProjectItem } from "@/content/types";

interface WorkCarouselProps {
  projects: ProjectItem[];
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Staggered entrance for the copy column when a card becomes active */
const copyVariants: Variants = {
  inactive: { opacity: 0, y: 26 },
  active: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.18 + i * 0.07, duration: 0.55, ease: EASE },
  }),
};

export function WorkCarousel({ projects }: WorkCarouselProps) {
  const [index, setIndex] = React.useState(0);
  const reduced = useReducedMotion();
  const total = projects.length;
  if (total === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  // Circular relative offset so cards wrap seamlessly
  const getRelativeOffset = (idx: number) => {
    let diff = idx - index;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="relative overflow-x-clip bg-white py-16 text-[var(--color-ink)] lg:py-24">
      <AntigravityDots />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="type-h2 text-[var(--color-ink)]">
              Technology in action, built for{" "}
              <span className="text-[var(--color-accent)]">real-world use.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-lead max-w-[480px] text-[var(--color-body)]">
              Selected digital platforms, AI workflows and custom software
              built by our team.
            </p>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
            >
              View all work
              <ArrowRight
                className="h-4 w-4 text-[var(--color-accent)]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>

      <div className="relative z-10 mt-12 w-full lg:mt-16">
        {/* Coverflow stage — perspective makes side cards rotate in 3D depth */}
        <div
          className="relative mx-auto h-[680px] w-full max-w-[1680px] sm:h-[700px] lg:h-[560px]"
          style={{ perspective: "2200px" }}
        >
          {projects.map((project, idx) => {
            const offset = getRelativeOffset(idx);
            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 1;
            const stateName = isActive ? "active" : "inactive";

            return (
              <motion.div
                key={project.id}
                onClick={() => {
                  if (!isActive) setIndex(idx);
                }}
                initial={false}
                animate={{
                  x: `${offset * 108}%`,
                  scale: isActive ? 1 : 0.9,
                  rotateY: reduced ? 0 : offset * -9,
                  opacity: isActive ? 1 : isVisible ? 0.34 : 0,
                  filter: isActive ? "blur(0px)" : "blur(2px)",
                  zIndex: isActive ? 20 : isVisible ? 10 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 170,
                  damping: 26,
                  mass: 1,
                }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  translateX: "-50%",
                  translateY: "-50%",
                  pointerEvents: isVisible ? "auto" : "none",
                  transformStyle: "preserve-3d",
                }}
                className={`w-[92%] max-w-[1140px] lg:w-[76%] ${
                  !isActive ? "cursor-pointer" : ""
                }`}
              >
                <div className="relative overflow-visible rounded-[28px] bg-[#0B0B0F] shadow-[0_28px_80px_rgba(0,0,0,0.22)]">
                  {/* Crimson light sweep across the card each time it lands */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                    <motion.div
                      initial={false}
                      animate={
                        isActive && !reduced
                          ? { x: ["-60%", "260%"], opacity: [0, 1, 0] }
                          : { x: "-60%", opacity: 0 }
                      }
                      transition={{
                        duration: isActive ? 1.1 : 0,
                        delay: isActive ? 0.1 : 0,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-y-0 left-0 w-[38%] -skew-x-12"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(224,49,49,0.22), rgba(255,255,255,0.1), transparent)",
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                    {/* Left Editorial Copy (no pills) */}
                    <div className="relative z-10 flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:min-h-[450px] lg:p-11">
                      <div>
                        <motion.p
                          custom={0}
                          variants={copyVariants}
                          initial={false}
                          animate={stateName}
                          className="font-heading text-[12px] font-bold tabular-nums tracking-[0.14em] text-[var(--color-accent-coral)]"
                        >
                          {String(idx + 1).padStart(2, "0")}
                          <span className="text-white/30">
                            {" "}
                            / {String(total).padStart(2, "0")}
                          </span>
                        </motion.p>

                        <motion.h3
                          custom={1}
                          variants={copyVariants}
                          initial={false}
                          animate={stateName}
                          className="mt-4 font-heading text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[38px]"
                        >
                          {project.title}
                        </motion.h3>

                        <motion.p
                          custom={2}
                          variants={copyVariants}
                          initial={false}
                          animate={stateName}
                          className="mt-4 font-body text-[15px] leading-[1.6] text-[#D4D4D8]"
                        >
                          {project.shortDescription}
                        </motion.p>

                        <motion.div
                          custom={3}
                          variants={copyVariants}
                          initial={false}
                          animate={stateName}
                          className="mt-5 flex flex-wrap gap-x-4 gap-y-1"
                        >
                          {project.knownCapabilities.slice(0, 4).map((cap) => (
                            <span
                              key={cap}
                              className="font-body text-[12px] text-white/55"
                            >
                              &middot; {cap}
                            </span>
                          ))}
                        </motion.div>
                      </div>

                      <motion.div
                        custom={4}
                        variants={copyVariants}
                        initial={false}
                        animate={stateName}
                        className="mt-8 flex flex-wrap items-center gap-3.5"
                      >
                        <Button
                          href={`/work/${project.slug}`}
                          tabIndex={isActive ? 0 : -1}
                        >
                          Explore project
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>

                        {project.websiteUrl ? (
                          <div className="group relative inline-flex shrink-0 rounded-full bg-black/55 p-[3.5px] ring-1 ring-white/15 backdrop-blur-md shadow-[0_6px_22px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:-translate-y-0.5">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-5 -top-[1px] h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300/85 to-transparent transition-opacity duration-200 group-hover:opacity-0"
                            />
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-7 -top-1 h-2 rounded-full bg-cyan-400/25 blur-sm transition-opacity duration-200 group-hover:opacity-0"
                            />
                            <div className="relative flex-1 overflow-hidden rounded-full bg-white/15 p-[1.5px]">
                              <span
                                aria-hidden="true"
                                className="animate-dvct-spin-border pointer-events-none absolute left-1/2 top-1/2 h-[360%] w-[360%] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                                style={{
                                  background:
                                    "conic-gradient(from 0deg, transparent 0deg, transparent 185deg, #38BDF8 240deg, #4285F4 282deg, #9B72CB 318deg, #D96570 345deg, transparent 360deg)",
                                }}
                              />
                              <a
                                href={project.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={isActive ? 0 : -1}
                                className="relative z-10 inline-flex h-11 items-center gap-1.5 rounded-full bg-gradient-to-b from-[#27272C] via-[#17171B] to-[#0F0F12] px-5 font-body text-[14.5px] font-medium tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-200 group-hover:from-[#2C2C32] group-hover:to-[#121216]"
                              >
                                Visit site
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        ) : null}
                      </motion.div>
                    </div>

                    {/* Right: 3D Silver MacBook + Titanium iPhone — choreographed entrance */}
                    <div
                      className="relative px-6 pb-8 lg:col-span-7 lg:-mr-8 lg:-mt-14 lg:pb-2 lg:pl-0 lg:pr-0"
                      style={{ perspective: "1300px" }}
                    >
                      <div className="relative mx-auto w-full max-w-[680px]">
                        {/* MacBook swings open in 3D and settles with a spring */}
                        <motion.div
                          initial={false}
                          animate={
                            isActive
                              ? {
                                  rotateY: -8,
                                  rotateX: 3,
                                  rotateZ: 0,
                                  x: 0,
                                  y: 0,
                                  scale: 1,
                                  opacity: 1,
                                }
                              : {
                                  rotateY: reduced ? -8 : -24,
                                  rotateX: reduced ? 3 : 8,
                                  rotateZ: 0,
                                  x: reduced ? 0 : -30,
                                  y: reduced ? 0 : 28,
                                  scale: reduced ? 1 : 0.92,
                                  opacity: 0.9,
                                }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 120,
                            damping: 20,
                            mass: 1,
                            delay: isActive ? 0.12 : 0,
                          }}
                          style={{ transformStyle: "preserve-3d" }}
                        >
                          <div className="rounded-t-[20px] bg-gradient-to-br from-[#F4F4F5] via-[#C9C9D1] to-[#7A7A85] p-[3px] pb-0 shadow-[0_36px_80px_rgba(0,0,0,0.68)]">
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
                                {/* Screen glare that glides across on arrival */}
                                <motion.div
                                  aria-hidden="true"
                                  initial={false}
                                  animate={
                                    isActive && !reduced
                                      ? { x: ["-120%", "160%"], opacity: [0, 0.55, 0] }
                                      : { x: "-120%", opacity: 0 }
                                  }
                                  transition={{
                                    duration: isActive ? 1.2 : 0,
                                    delay: isActive ? 0.5 : 0,
                                    ease: "easeInOut",
                                  }}
                                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="relative mx-[-5.5%] h-[15px] rounded-b-[14px] rounded-t-[2px] bg-gradient-to-b from-[#F4F4F5] via-[#D4D4DA] to-[#7D7D88] shadow-[0_26px_45px_rgba(0,0,0,0.58)]">
                            <div className="mx-auto h-[5px] w-[19%] rounded-b-md bg-gradient-to-b from-[#9A9AA4] to-[#6E6E78]" />
                            <div className="h-px w-full bg-white/60" />
                          </div>
                        </motion.div>

                        {/* iPhone flies in from depth with a bouncier spring, slightly later */}
                        {project.media.mobileSrc ? (
                          <motion.div
                            initial={false}
                            animate={
                              isActive
                                ? {
                                    rotateY: -10,
                                    rotateX: 3,
                                    rotateZ: 0,
                                    x: 0,
                                    y: 0,
                                    z: 40,
                                    scale: 1,
                                    opacity: 1,
                                  }
                                : {
                                    rotateY: reduced ? -10 : -30,
                                    rotateX: reduced ? 3 : 10,
                                    rotateZ: 0,
                                    x: reduced ? 0 : 50,
                                    y: reduced ? 0 : 70,
                                    z: reduced ? 40 : -40,
                                    scale: reduced ? 1 : 0.85,
                                    opacity: 0,
                                  }
                            }
                            transition={{
                              type: "spring",
                              stiffness: 130,
                              damping: 16,
                              mass: 0.9,
                              delay: isActive ? 0.3 : 0,
                            }}
                            className="absolute -bottom-6 -right-1 hidden w-[27%] min-w-[134px] sm:block lg:-bottom-6 lg:-right-6"
                            style={{ transformStyle: "preserve-3d" }}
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
                          </motion.div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="absolute left-2 top-1/2 z-30 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-[#71717A]/90 text-white shadow-lg backdrop-blur-sm transition-all hover:scale-110 hover:bg-[#0A0A0C] active:scale-95 sm:left-5 lg:left-[calc(50%-min(38vw,570px)-28px)] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="absolute right-2 top-1/2 z-30 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-lg transition-all hover:scale-110 hover:bg-[var(--color-accent-hover)] active:scale-95 sm:right-5 lg:right-[calc(50%-min(38vw,570px)-48px)] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 lg:mt-6">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              aria-label={`Show ${project.title}`}
              aria-current={idx === index ? "true" : undefined}
              onClick={() => setIndex(idx)}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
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
