"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Webhook, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ParticleFieldCanvas } from "@/components/backgrounds/ParticleFieldCanvas";
import { technologyGroups } from "@/content/technologies";

export function EcosystemLight() {
  const [selectedId, setSelectedId] = React.useState<string>("all");

  const visibleGroups =
    selectedId === "all"
      ? technologyGroups
      : technologyGroups.filter((g) => g.id === selectedId);

  return (
    <section className="relative overflow-hidden bg-[#F5F5F7] py-20 text-[var(--color-ink)] lg:py-28">
      {/* Subtle crimson particle wave behind the light ecosystem */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
        <ParticleFieldCanvas variant="light" density={54} />
      </div>

      <Container className="relative z-10">
        {/* Top Centered Editorial Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="type-h2 text-[var(--color-ink)]">
            Our technology ecosystem
          </h2>
          <p className="mx-auto mt-3.5 max-w-[540px] font-body text-[16px] leading-[1.6] text-[var(--color-body)]">
            Tools and platforms selected for reliability, maintainability and
            real operational fit &mdash; never listed as partnerships unless
            formally verified.
          </p>
          <div className="mt-6">
            <Button href="/technologies" size="default">
              Explore technologies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`relative rounded-full px-4 py-2 font-body text-[13px] font-semibold transition-colors cursor-pointer ${
              selectedId === "all"
                ? "text-white"
                : "border border-[#E4E4E7] bg-white/90 text-[var(--color-ink)] hover:border-[var(--color-ink)]/40"
            }`}
          >
            {selectedId === "all" ? (
              <motion.span
                layoutId="dvct-tech-tab-bg"
                className="absolute inset-0 rounded-full bg-[#0A0A0C]"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">All disciplines</span>
          </button>

          {technologyGroups.map((group) => {
            const isActive = selectedId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(group.id)}
                className={`relative rounded-full px-4 py-2 font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "border border-[#E4E4E7] bg-white/90 text-[var(--color-ink)] hover:border-[var(--color-ink)]/40"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="dvct-tech-tab-bg"
                    className="absolute inset-0 rounded-full bg-[var(--color-accent)]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{group.category}</span>
              </button>
            );
          })}
        </div>

        {/* Structured Category Rows inside Clean Floating White Surface */}
        <div className="mt-10 rounded-3xl border border-[#E4E4E7] bg-white/92 p-6 shadow-sm backdrop-blur-md sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="divide-y divide-[#E4E4E7]"
            >
              {visibleGroups.map((group, idx) => (
                <div
                  key={group.id}
                  className="grid grid-cols-1 gap-5 py-6 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  {/* Left Category Title */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-heading text-[11px] font-bold tracking-[0.08em] text-[var(--color-accent)] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-[18px] font-bold text-[var(--color-ink)]">
                        {group.category}
                      </h3>
                    </div>
                    <p className="mt-1 font-body text-[13.5px] text-[var(--color-body)]">
                      {group.description}
                    </p>
                  </div>

                  {/* Right Tech Tiles */}
                  <div className="flex flex-wrap gap-2.5 lg:col-span-8">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="group inline-flex items-center gap-2.5 rounded-xl border border-[#E4E4E7] bg-[#FAFAFB] px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/45 hover:bg-white hover:shadow-sm"
                      >
                        {item.icon ? (
                          <Image
                            src={item.icon}
                            alt=""
                            width={18}
                            height={18}
                            unoptimized
                            className="h-[18px] w-[18px] shrink-0 object-contain"
                          />
                        ) : item.fallbackIcon === "webhook" ? (
                          <Webhook
                            className="h-[18px] w-[18px] shrink-0 text-[var(--color-accent)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Code2
                            className="h-[18px] w-[18px] shrink-0 text-[var(--color-ink)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-body text-[14px] font-semibold text-[var(--color-ink)]">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
