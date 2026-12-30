"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Code2,
  Server,
  Database,
  Cloud,
  Cpu,
  Workflow,
  Smartphone,
  Webhook,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import {
  EcosystemStageVisual,
  type NodeBox,
} from "@/components/ui/EcosystemStageVisual";
import { technologyGroups } from "@/content/technologies";

const CATEGORY_SUBTITLES: Record<string, string> = {
  frontend: "UI, SSR & client state",
  backend: "APIs, services & logic",
  databases: "SQL, NoSQL & caching",
  "cloud-devops": "Hosting, containers & CI",
  ai: "LLMs, vectors & inference",
  automation: "Workflows, CRM & hooks",
  "mobile-commerce": "Native apps & checkout",
};

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  "cloud-devops": Cloud,
  ai: Cpu,
  automation: Workflow,
  "mobile-commerce": Smartphone,
};

export function EcosystemLight() {
  const [selectedId, setSelectedId] = React.useState<string>(
    technologyGroups[0].id
  );
  const [hoveredTech, setHoveredTech] = React.useState<string | null>(null);

  const stageRef = React.useRef<HTMLDivElement>(null);
  const hubRef = React.useRef<HTMLDivElement>(null);
  const nodeRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const [layout, setLayout] = React.useState<{
    stageWidth: number;
    stageHeight: number;
    hubBottom: { x: number; y: number } | null;
    nodes: (NodeBox | null)[];
    columns: number;
  }>({
    stageWidth: 0,
    stageHeight: 0,
    hubBottom: null,
    nodes: [],
    columns: 3,
  });

  const activeGroup =
    technologyGroups.find((g) => g.id === selectedId) ?? technologyGroups[0];

  const hoveredIndex = hoveredTech
    ? activeGroup.items.findIndex((item) => item.name === hoveredTech)
    : -1;

  const measureConnections = React.useCallback(() => {
    const stageEl = stageRef.current;
    const hubEl = hubRef.current;
    if (!stageEl || !hubEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const hubRect = hubEl.getBoundingClientRect();
    const cols = window.innerWidth >= 640 ? 3 : 2;

    const hubBottom = {
      x: hubRect.left - stageRect.left + hubRect.width / 2,
      y: hubRect.bottom - stageRect.top,
    };

    const nodes: (NodeBox | null)[] = activeGroup.items.map((_, idx) => {
      const el = nodeRefs.current[idx];
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        cx: r.left - stageRect.left + r.width / 2,
        cy: r.top - stageRect.top + r.height / 2,
        left: r.left - stageRect.left,
        right: r.right - stageRect.left,
        top: r.top - stageRect.top,
      };
    });

    setLayout({
      stageWidth: Math.round(stageRect.width),
      stageHeight: Math.round(stageRect.height),
      hubBottom,
      nodes,
      columns: cols,
    });
  }, [activeGroup.items]);

  React.useLayoutEffect(() => {
    const raf = requestAnimationFrame(measureConnections);
    const timer = setTimeout(measureConnections, 260);
    window.addEventListener("resize", measureConnections);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("resize", measureConnections);
    };
  }, [measureConnections, selectedId]);

  return (
    <section className="border-t border-[var(--color-line)] bg-white py-20 text-[var(--color-ink)] lg:py-28">
      <Container>
        {/* Top 12-column Editorial Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-8 bg-[var(--color-accent)]"
              />
              <p className="font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                Technology ecosystem
              </p>
            </div>
            <h2 className="type-h2 text-[var(--color-ink)]">
              The technology behind{" "}
              <span className="text-[var(--color-accent)]">the work.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-[480px] font-body text-[16px] leading-[1.55] text-[var(--color-body)]">
              Selected for reliability and operational fit &mdash; never
              listed as formal partnerships unless verified.
            </p>
            <Button href="/technologies" size="sm">
              Explore technologies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Split-Panel Interactive Showcase: Obsidian Sidebar + Animated SVG White Stage */}
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white shadow-sm lg:grid-cols-12">
          {/* Left Obsidian Discipline Sidebar */}
          <div
            role="tablist"
            aria-label="Technology disciplines"
            className="flex flex-col justify-between bg-[#0A0A0C] text-white lg:col-span-4"
          >
            <div className="flex flex-1 flex-col">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <span className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">
                  Stack Layers
                </span>
                <span className="font-mono text-[11px] text-white/40">
                  0{technologyGroups.findIndex((g) => g.id === activeGroup.id) + 1} / 0{technologyGroups.length}
                </span>
              </div>

              {/* Clean Enterprise Discipline Rows */}
              <ul className="flex flex-1 flex-col divide-y divide-white/10">
                {technologyGroups.map((group) => {
                  const isActive = group.id === activeGroup.id;
                  const Icon = CATEGORY_ICONS[group.id] ?? Code2;
                  const subtitle =
                    CATEGORY_SUBTITLES[group.id] ??
                    `${group.items.length} technologies`;

                  return (
                    <li key={group.id} className="relative flex-1">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedId(group.id)}
                        onMouseEnter={() => setSelectedId(group.id)}
                        className={`group relative flex h-full w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors focus:outline-none focus-visible:bg-white/[0.06] ${
                          isActive
                            ? "bg-[#16161A] text-white"
                            : "text-white/65 hover:bg-white/[0.03] hover:text-white"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="dvct-eco-active-bar"
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-[3px] bg-[var(--color-accent)]"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                          />
                        ) : null}

                        <div className="flex items-center gap-4">
                          <Icon
                            className={`h-5 w-5 shrink-0 transition-colors ${
                              isActive
                                ? "text-[var(--color-accent)]"
                                : "text-white/40 group-hover:text-white/80"
                            }`}
                          />
                          <div>
                            <div className="font-heading text-[16px] font-semibold tracking-[-0.01em]">
                              {group.category}
                            </div>
                            <div
                              className={`mt-0.5 font-body text-[12.5px] transition-colors ${
                                isActive ? "text-white/65" : "text-white/40"
                              }`}
                            >
                              {subtitle}
                            </div>
                          </div>
                        </div>

                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-all duration-150 ${
                            isActive
                              ? "translate-x-0 text-[var(--color-accent)] opacity-100"
                              : "-translate-x-1 text-white/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Sidebar Bottom Summary */}
            <div className="flex items-center justify-between border-t border-white/10 px-6 py-3.5">
              <span className="font-body text-[12px] text-white/45">
                Architecture-first stack
              </span>
              <span className="font-mono text-[11px] text-white/50">
                {technologyGroups.reduce((acc, g) => acc + g.items.length, 0)} technologies
              </span>
            </div>
          </div>

          {/* Right Animated SVG White Stage */}
          <div
            ref={stageRef}
            className="relative flex flex-col justify-between overflow-hidden bg-white p-8 sm:p-12 lg:col-span-8"
          >
            <EcosystemStageVisual
              groupId={activeGroup.id}
              stageWidth={layout.stageWidth}
              stageHeight={layout.stageHeight}
              hubBottom={layout.hubBottom}
              nodes={layout.nodes}
              hoveredIndex={hoveredIndex >= 0 ? hoveredIndex : null}
              columns={layout.columns}
            />

            <AnimatePresence mode="wait" onExitComplete={measureConnections}>
              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <div className="text-center">
                  <div
                    ref={hubRef}
                    className="relative z-10 mx-auto inline-block max-w-[540px] rounded-2xl border border-zinc-200/85 bg-white px-7 py-4 text-center shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
                  >
                    <h3 className="font-heading text-[26px] font-bold tracking-[-0.025em] text-[var(--color-ink)] sm:text-[30px]">
                      {activeGroup.category}
                    </h3>
                    <div
                      aria-hidden="true"
                      className="mx-auto mt-2 h-[3px] w-16 rounded-full bg-[var(--color-accent)]"
                    />
                    <p className="mt-3 font-body text-[14.5px] leading-[1.55] text-[var(--color-body)]">
                      {activeGroup.description}
                    </p>
                  </div>
                </div>

                {/* Connected Technology Nodes linked directly to the Category Hub */}
                <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
                  {activeGroup.items.map((item, idx) => {
                    const isHovered = hoveredTech === item.name;
                    return (
                      <div
                        key={item.name}
                        onMouseEnter={() => setHoveredTech(item.name)}
                        onMouseLeave={() => setHoveredTech(null)}
                        className="group relative flex flex-col items-center justify-center py-1 text-center"
                      >
                        {/* Floating Handwritten Note + Tiny Hand Sketch Arrow on Hover */}
                        <AnimatePresence>
                          {isHovered && item.note ? (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 4 }}
                              transition={{
                                duration: 0.16,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="pointer-events-none absolute -top-12 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center whitespace-nowrap"
                            >
                              <span className="-rotate-2 font-[family-name:var(--font-hand)] text-[22px] leading-none text-[var(--color-accent)]">
                                {item.note}
                              </span>
                              <svg
                                viewBox="0 0 28 18"
                                className="mt-0.5 h-4 w-6 text-[var(--color-accent)]"
                                fill="none"
                                aria-hidden="true"
                              >
                                <path
                                  d="M14 2 C15 7, 14 11, 14 15"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M9 11 C11 13, 13 15, 14 16 C15 15, 17 13, 19 11"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>

                        <div
                          ref={(el) => {
                            nodeRefs.current[idx] = el;
                          }}
                          className={`flex items-center gap-3.5 rounded-full border px-5 py-2.5 transition-all duration-200 group-hover:-translate-y-0.5 ${
                            isHovered
                              ? "border-[var(--color-accent)]/60 bg-white shadow-[0_6px_20px_rgba(224,49,49,0.1)]"
                              : "border-zinc-200/85 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
                          }`}
                        >
                          {item.icon ? (
                            <Image
                              src={item.icon}
                              alt=""
                              width={40}
                              height={40}
                              unoptimized
                              className="h-10 w-10 shrink-0 object-contain"
                            />
                          ) : item.fallbackIcon === "webhook" ? (
                            <Webhook
                              className="h-10 w-10 shrink-0 text-[var(--color-accent)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Code2
                              className="h-10 w-10 shrink-0 text-[var(--color-ink)]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-heading text-[18px] font-bold tracking-[-0.02em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                            {item.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="relative z-10 mt-10 text-center font-body text-[12px] text-[var(--color-body)]/70">
              Hover any technology to see its engineering role
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
