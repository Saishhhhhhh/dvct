"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  FileInput,
  GitBranch,
  Cpu,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GridBeamBackground } from "@/components/backgrounds/GridBeamBackground";

const WORKFLOW_NODES = [
  { id: "input", label: "Input", detail: "Structured request or document", icon: FileInput },
  { id: "orchestration", label: "Orchestration", detail: "Context routing & validation", icon: GitBranch },
  { id: "model", label: "Approved model", detail: "Scoped inference or API call", icon: Cpu },
  { id: "review", label: "Human review", detail: "Approval or rule verification", icon: UserCheck },
  { id: "output", label: "Output", detail: "Auditable system action", icon: CheckCircle2 },
];

export function AiWorkflow() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section className="relative overflow-hidden bg-[#08080A] py-20 text-white lg:py-28">
      <GridBeamBackground />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[var(--color-accent)]/15 px-3.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent-coral)]">
              AI &amp; automation
            </span>
            <h2 className="type-h2 mt-4 text-white">
              Build intelligence into everyday operations.
            </h2>
            <p className="type-lead mt-4 max-w-[580px] text-[var(--color-muted-dark)]">
              We explore where AI can reduce repetitive work, improve
              information access and support better decisions. Our approach
              starts with the workflow, not the model.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Button href="/services/ai-automation" size="lg">
              Explore AI &amp; automation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-white/12 bg-[#111115]/90 p-6 backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <span className="font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-white">
              Illustrative workflow architecture
            </span>
            <span className="font-body text-[12px] text-[var(--color-muted-dark)]">
              Not a proprietary client implementation
            </span>
          </div>

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            {WORKFLOW_NODES.map((node, index) => {
              const Icon = node.icon;
              const isActive = activeIndex === index;

              return (
                <li key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-[var(--color-accent)] bg-[#1B1011]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    {isActive && !prefersReducedMotion ? (
                      <motion.span
                        layoutId="dvct-ai-pipeline-glow"
                        className="absolute inset-x-0 top-0 h-[2px] bg-[var(--color-accent)]"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    ) : null}

                    <div>
                      <div className="flex items-center justify-between">
                        <Icon
                          className={`h-5 w-5 ${
                            isActive ? "text-[var(--color-accent-coral)]" : "text-[#A1A1AA]"
                          }`}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                        <span className="font-heading text-[12px] font-bold text-[#A1A1AA]">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-4 font-heading text-[15px] font-bold text-white">
                        {node.label}
                      </p>
                    </div>
                    <p className="mt-1.5 font-body text-[13px] leading-[1.45] text-[#B8B8BE]">
                      {node.detail}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
