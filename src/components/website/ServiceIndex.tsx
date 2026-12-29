"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { ServiceItem } from "@/content/types";

interface ServiceIndexProps {
  services: ServiceItem[];
}

export function ServiceIndex({ services }: ServiceIndexProps) {
  const [activeId, setActiveId] = React.useState(services[0]?.id ?? "");
  const reduced = useReducedMotion();
  const activeService =
    services.find((s) => s.id === activeId) ?? services[0];

  if (!activeService) return null;

  return (
    <section className="border-b border-[var(--color-line)] bg-white py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-line)] pb-10 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Engineering for every stage of your product"
            lead="From customer-facing experiences to the systems that power operations."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
          >
            View all capabilities
            <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left interactive selector list with animated red indicator */}
          <div className="lg:col-span-5" role="tablist" aria-label="Core capabilities">
            <ul className="divide-y divide-[var(--color-line)] border-b border-[var(--color-line)]">
              {services.map((service, index) => {
                const isActive = service.id === activeService.id;
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(service.id)}
                      onMouseEnter={() => setActiveId(service.id)}
                      className="group relative flex w-full items-center justify-between gap-4 py-5 text-left transition-colors cursor-pointer"
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="dvct-active-service-bar"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 36,
                          }}
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-[3px] bg-[var(--color-accent)]"
                        />
                      ) : null}

                      <div className="pl-5">
                        <span className="font-heading text-[12px] font-bold tracking-[0.06em] text-[var(--color-accent)]">
                          0{index + 1}
                        </span>
                        <h3
                          className={`mt-0.5 font-heading text-[20px] font-bold transition-colors ${
                            isActive
                              ? "text-[var(--color-ink)]"
                              : "text-[var(--color-body)] group-hover:text-[var(--color-ink)]"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <ArrowRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isActive
                            ? "translate-x-1 text-[var(--color-accent)]"
                            : "text-[var(--color-line)] group-hover:text-[var(--color-ink)]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right live-switching obsidian black detail card */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[var(--radius-editorial)] bg-[#0A0A0A] p-8 text-white sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-1.5 w-32 bg-[var(--color-accent)]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col justify-between gap-8"
                >
                  <div>
                    <p className="font-heading text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-accent)]">
                      Capability detail
                    </p>
                    <h3 className="type-h2 mt-3 text-white">
                      {activeService.title}
                    </h3>
                    {activeService.availabilityNote ? (
                      <p className="mt-2 font-body text-[13px] font-medium text-[var(--color-muted-dark)]">
                        {activeService.availabilityNote}
                      </p>
                    ) : null}
                    <p className="mt-4 max-w-[580px] font-body text-[17px] leading-[1.6] text-[#D4D4D8]">
                      {activeService.summary}
                    </p>

                    <div className="mt-8 border-t border-white/12 pt-6">
                      <p className="font-heading text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-muted-dark)]">
                        Typical deliverables
                      </p>
                      <ul className="mt-4 space-y-3">
                        {activeService.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 font-body text-[15px] text-white/90"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <Button
                      href={`/services/${activeService.slug}`}
                      variant="primary-on-dark"
                      size="default"
                    >
                      Explore {activeService.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
