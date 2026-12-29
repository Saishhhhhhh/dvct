"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Send, Check } from "lucide-react";

const STAGES = [
  { id: "trigger", label: "Webhook Trigger" },
  { id: "n8n", label: "n8n Workflow" },
  { id: "models", label: "Gemini & Claude" },
  { id: "output", label: "API Sync" },
];

/**
 * Compact live node-based AI automation canvas sized to match the bento grid height.
 */
export function AiWorkflowCanvas() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % STAGES.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  const nodeBase =
    "relative z-10 flex items-center gap-2 rounded-xl border px-3 py-2 transition-all duration-300";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0F] p-4"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      {/* Compact status bar */}
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          </span>
          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.08em] text-white/75">
            Automation pipeline
          </span>
        </div>
        <span className="font-mono text-[10.5px] font-medium text-emerald-400">
          200 OK &middot; {STAGES[step].label}
        </span>
      </div>

      {/* Node Stack */}
      <div className="flex flex-col items-center">
        {/* 1. Trigger */}
        <div
          className={`${nodeBase} w-[200px] ${
            step === 0
              ? "border-[var(--color-accent)] bg-[#1A1011] shadow-[0_0_20px_rgba(224,49,49,0.22)]"
              : "border-white/12 bg-[#141418]"
          }`}
        >
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10">
            <Image
              src="/icons/brands/gmail.svg"
              alt=""
              width={15}
              height={15}
              unoptimized
              className="h-[15px] w-[15px] object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[11.5px] font-bold leading-tight text-white">
              Incoming Email
            </p>
            <p className="font-body text-[9.5px] text-white/55">
              Gmail / CRM webhook
            </p>
          </div>
          {step > 0 ? (
            <Check className="h-3 w-3 shrink-0 text-[var(--color-accent-coral)]" />
          ) : null}
        </div>

        {/* Connector 1 */}
        <svg viewBox="0 0 24 20" className="h-5 w-6" fill="none">
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="20"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <circle cx="12" r="2.3" fill="#FF4D4D">
            <animate attributeName="cy" values="2;18" dur="1.1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="1.1s" repeatCount="indefinite" />
          </circle>
        </svg>

        {/* 2. n8n Orchestrator */}
        <div
          className={`${nodeBase} w-[200px] ${
            step === 1
              ? "border-[var(--color-accent)] bg-[#1A1011] shadow-[0_0_20px_rgba(224,49,49,0.22)]"
              : "border-white/12 bg-[#141418]"
          }`}
        >
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10">
            <Image
              src="/icons/brands/n8n.svg"
              alt=""
              width={16}
              height={16}
              unoptimized
              className="h-4 w-4 object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[11.5px] font-bold leading-tight text-white">
              n8n Orchestrator
            </p>
            <p className="font-body text-[9.5px] text-white/55">
              Route · Validate · Retry
            </p>
          </div>
          {step > 1 ? (
            <Check className="h-3 w-3 shrink-0 text-[var(--color-accent-coral)]" />
          ) : null}
        </div>

        {/* Split Connectors */}
        <svg viewBox="0 0 220 22" className="h-[22px] w-[220px]" fill="none">
          <path
            d="M110 0 V9 Q110 12 102 12 H56 Q48 12 48 16 V22"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.3"
          />
          <path
            d="M110 0 V9 Q110 12 118 12 H164 Q172 12 172 16 V22"
            stroke="rgba(224,49,49,0.4)"
            strokeWidth="1.3"
          />
          <circle r="2.2" fill="#FFFFFF">
            <animateMotion
              dur="1.3s"
              repeatCount="indefinite"
              path="M110 0 V9 Q110 12 102 12 H56 Q48 12 48 16 V22"
            />
          </circle>
          <circle r="2.2" fill="#FF4D4D">
            <animateMotion
              dur="1.3s"
              begin="0.3s"
              repeatCount="indefinite"
              path="M110 0 V9 Q110 12 118 12 H164 Q172 12 172 16 V22"
            />
          </circle>
        </svg>

        {/* 3. Parallel AI Model Nodes */}
        <div className="grid w-full max-w-[276px] grid-cols-2 gap-2">
          <div
            className={`${nodeBase} ${
              step === 2
                ? "border-white/55 bg-[#1B1B22] shadow-[0_0_16px_rgba(255,255,255,0.12)]"
                : "border-white/12 bg-[#141418]"
            }`}
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10">
              <Image
                src="/icons/brands/google-gemini.svg"
                alt=""
                width={15}
                height={15}
                unoptimized
                className="h-[15px] w-[15px] object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-heading text-[11.5px] font-bold leading-tight text-white">
                Gemini
              </p>
              <p className="truncate font-body text-[9.5px] text-white/50">
                Classify
              </p>
            </div>
          </div>

          <div
            className={`${nodeBase} ${
              step === 2
                ? "border-[var(--color-accent)] bg-[#1A1011] shadow-[0_0_16px_rgba(224,49,49,0.22)]"
                : "border-white/12 bg-[#141418]"
            }`}
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10">
              <Image
                src="/icons/brands/claude-ai.svg"
                alt=""
                width={15}
                height={15}
                unoptimized
                className="h-[15px] w-[15px] object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-heading text-[11.5px] font-bold leading-tight text-white">
                Claude
              </p>
              <p className="truncate font-body text-[9.5px] text-white/50">
                Reason
              </p>
            </div>
          </div>
        </div>

        {/* Merge Connectors */}
        <svg viewBox="0 0 220 22" className="h-[22px] w-[220px]" fill="none">
          <path
            d="M48 0 V6 Q48 10 56 10 H102 Q110 10 110 14 V22"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.3"
          />
          <path
            d="M172 0 V6 Q172 10 164 10 H118 Q110 10 110 14 V22"
            stroke="rgba(224,49,49,0.4)"
            strokeWidth="1.3"
          />
          <circle r="2.2" fill="#FFFFFF">
            <animateMotion
              dur="1.3s"
              begin="0.45s"
              repeatCount="indefinite"
              path="M48 0 V6 Q48 10 56 10 H102 Q110 10 110 14 V22"
            />
          </circle>
          <circle r="2.2" fill="#FF4D4D">
            <animateMotion
              dur="1.3s"
              begin="0.75s"
              repeatCount="indefinite"
              path="M172 0 V6 Q172 10 164 10 H118 Q110 10 110 14 V22"
            />
          </circle>
        </svg>

        {/* 4. Output Node */}
        <div
          className={`${nodeBase} w-[200px] ${
            step === 3
              ? "border-[var(--color-accent)] bg-[#1A1011] shadow-[0_0_20px_rgba(224,49,49,0.22)]"
              : "border-white/12 bg-[#141418]"
          }`}
        >
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
            <Send className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[11.5px] font-bold leading-tight text-white">
              Approved Output
            </p>
            <p className="font-body text-[9.5px] text-white/55">
              CRM · Email · Database
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
