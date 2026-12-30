"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, UserCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GridBeamBackground } from "@/components/backgrounds/GridBeamBackground";

const HOVER_NOTES: Record<string, string> = {
  brief: "pulls topics, tone & dates from your calendar",
  n8n: "schedules runs & routes tasks in parallel",
  gemini: "extracts key hooks & carousel outlines",
  claude: "writes voice-matched copy for each channel",
  review: "pauses for your quick approval before posting",
  LinkedIn: "publishes posts & carousels at peak hours",
  Instagram: "schedules Reels, captions & alt text",
  X: "formats & publishes concise threads",
  YouTube: "syncs Shorts titles, descriptions & tags",
};

const SOCIAL_CHANNELS = [
  { name: "LinkedIn", icon: "/icons/brands/linkedin.svg", invert: false },
  { name: "Instagram", icon: "/icons/brands/instagram.svg", invert: false },
  { name: "X", icon: "/icons/brands/x.svg", invert: true },
  { name: "YouTube", icon: "/icons/brands/youtube.svg", invert: false },
];

/**
 * Floating handwritten annotation + curved brush-stroke arrow in open space (no box).
 */
function FloatingHandNote({
  text,
  align = "center",
}: {
  text: string;
  align?: "center" | "left" | "right";
}) {
  const posClass =
    align === "left"
      ? "left-0 items-start text-left"
      : align === "right"
        ? "right-0 items-end text-right"
        : "left-1/2 -translate-x-1/2 items-center text-center";

  return (
    <motion.div
      role="tooltip"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none absolute bottom-full z-40 mb-2 flex w-[230px] flex-col ${posClass}`}
    >
      <p className=" -rotate-2 font-[family-name:var(--font-hand)] text-[24px] leading-[1.05] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
        {text}
      </p>
      {/* Handmade brush-style curved arrow pointing down to the icon */}
      <svg
        viewBox="0 0 64 38"
        className={`mt-0.5 h-8 w-14 text-[var(--color-accent-coral)] ${
          align === "right" ? "-scale-x-100" : ""
        }`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 4 C24 6, 38 14, 42 32"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M11 6 C25 8, 36 16, 41 31"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M33 25 C37 28, 40 31, 42 33 C44 29, 47 25, 50 22"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

const iconPlate =
  "inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#141418] p-3 shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200";

export function AiWorkflow() {
  const [hoveredKey, setHoveredKey] = React.useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#08080A] py-20 text-white lg:py-28">
      <GridBeamBackground />

      <Container className="relative z-10">
        {/* Editorial 12-column Header — 2-line right copy & coral line-2 headline */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-8 bg-[var(--color-accent)]"
              />
              <p className="font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-coral)]">
                AI &amp; automation
              </p>
            </div>
            <h2 className="type-h2 text-white">
              Build intelligence into
              <br />
              <span className="text-[var(--color-accent-coral)]">
                everyday operations.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-lead max-w-[460px] text-[var(--color-muted-dark)]">
              We start with the workflow, not the model &mdash; connecting
              tools, human review and AI.
            </p>
            <Button href="/services/ai-automation" size="default">
              Explore AI &amp; automation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Open, Cardless Hand-Annotated Automation Flow */}
        <div className="mt-20 pt-6">
          <div className="hidden items-center justify-between gap-2 lg:flex">
            {/* 1. Content Brief */}
            <div
              className="relative flex flex-col items-center text-center"
              onMouseEnter={() => setHoveredKey("brief")}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <AnimatePresence>
                {hoveredKey === "brief" ? (
                  <FloatingHandNote text={HOVER_NOTES.brief} align="left" />
                ) : null}
              </AnimatePresence>
              <button
                type="button"
                onFocus={() => setHoveredKey("brief")}
                onBlur={() => setHoveredKey(null)}
                className="group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <div className="flex items-center gap-2.5 transition-transform duration-200 group-hover:-translate-y-1">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] ring-2 ring-transparent transition-all group-hover:ring-[var(--color-accent)]">
                    <Image
                      src="/icons/brands/notion.svg"
                      alt="Notion"
                      width={30}
                      height={30}
                      unoptimized
                    />
                  </span>
                  <span
                    className={`${iconPlate} group-hover:border-[var(--color-accent)]/60`}
                  >
                    <Image
                      src="/icons/brands/google-sheets.svg"
                      alt="Google Sheets"
                      width={30}
                      height={30}
                      unoptimized
                    />
                  </span>
                </div>
                <p className="mt-3.5 font-heading text-[15px] font-bold text-white">
                  Content Brief
                </p>
                <p className="mt-0.5 font-body text-[12px] text-white/50">
                  Calendar &amp; topics
                </p>
              </button>
            </div>

            {/* Handmade Sketch Arrow 1 */}
            <div className="flex flex-col items-center px-1">
              <span className="mb-1 -rotate-2 font-[family-name:var(--font-hand)] text-[24px] leading-none text-[var(--color-accent-coral)]">
                pulls topics
              </span>
              <svg viewBox="0 0 104 34" className="h-8 w-24" fill="none">
                <path
                  d="M4 21 Q30 9, 56 16 T92 17"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M83 11 C88 14, 92 16, 94 17 C90 20, 86 22, 82 24"
                  stroke="#F04E4E"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle r="2.6" fill="#FF4D4D">
                  <animateMotion
                    dur="1.8s"
                    repeatCount="indefinite"
                    path="M4 21 Q30 9, 56 16 T92 17"
                  />
                </circle>
              </svg>
            </div>

            {/* 2. n8n Orchestrator */}
            <div
              className="relative flex flex-col items-center text-center"
              onMouseEnter={() => setHoveredKey("n8n")}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <AnimatePresence>
                {hoveredKey === "n8n" ? (
                  <FloatingHandNote text={HOVER_NOTES.n8n} />
                ) : null}
              </AnimatePresence>
              <button
                type="button"
                onFocus={() => setHoveredKey("n8n")}
                onBlur={() => setHoveredKey(null)}
                className="group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-accent)]/45 bg-[#161012] p-3.5 shadow-[0_0_28px_rgba(224,49,49,0.2)] transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[var(--color-accent)]">
                  <Image
                    src="/icons/brands/n8n.svg"
                    alt="n8n"
                    width={34}
                    height={34}
                    unoptimized
                  />
                </span>
                <p className="mt-3.5 font-heading text-[15px] font-bold text-white">
                  n8n Router
                </p>
                <p className="mt-0.5 font-body text-[12px] text-white/50">
                  Trigger &amp; schedule
                </p>
              </button>
            </div>

            {/* Handmade Split Sketch Arrow 2 */}
            <div className="flex flex-col items-center px-1">
              <span className="mb-1 rotate-1 font-[family-name:var(--font-hand)] text-[24px] leading-none text-white/85">
                routes &amp; drafts
              </span>
              <svg viewBox="0 0 104 72" className="h-[72px] w-24" fill="none">
                <path
                  d="M4 36 C30 34, 46 15, 92 17"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M4 36 C30 38, 46 57, 92 55"
                  stroke="rgba(240,78,78,0.6)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M84 12 C89 15, 92 16, 94 17 C90 19, 86 21, 84 22"
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M84 50 C89 53, 92 54, 94 55 C90 57, 86 59, 84 60"
                  stroke="#F04E4E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle r="2.5" fill="#FFFFFF">
                  <animateMotion
                    dur="1.6s"
                    repeatCount="indefinite"
                    path="M4 36 C30 34, 46 15, 92 17"
                  />
                </circle>
                <circle r="2.5" fill="#FF4D4D">
                  <animateMotion
                    dur="1.6s"
                    begin="0.45s"
                    repeatCount="indefinite"
                    path="M4 36 C30 38, 46 57, 92 55"
                  />
                </circle>
              </svg>
            </div>

            {/* 3. Parallel Gemini & Claude */}
            <div className="flex flex-col items-start gap-6">
              <div
                className="relative"
                onMouseEnter={() => setHoveredKey("gemini")}
                onMouseLeave={() => setHoveredKey(null)}
              >
                <AnimatePresence>
                  {hoveredKey === "gemini" ? (
                    <FloatingHandNote text={HOVER_NOTES.gemini} />
                  ) : null}
                </AnimatePresence>
                <button
                  type="button"
                  onFocus={() => setHoveredKey("gemini")}
                  onBlur={() => setHoveredKey(null)}
                  className="group flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
                >
                  <span className={`${iconPlate} group-hover:border-white/50`}>
                    <Image
                      src="/icons/brands/google-gemini.svg"
                      alt="Gemini"
                      width={30}
                      height={30}
                      unoptimized
                    />
                  </span>
                  <div>
                    <p className="font-heading text-[15px] font-bold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                      Gemini
                    </p>
                    <p className="font-body text-[12px] text-white/50">
                      Hooks &amp; outline
                    </p>
                  </div>
                </button>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setHoveredKey("claude")}
                onMouseLeave={() => setHoveredKey(null)}
              >
                <AnimatePresence>
                  {hoveredKey === "claude" ? (
                    <FloatingHandNote text={HOVER_NOTES.claude} />
                  ) : null}
                </AnimatePresence>
                <button
                  type="button"
                  onFocus={() => setHoveredKey("claude")}
                  onBlur={() => setHoveredKey(null)}
                  className="group flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
                >
                  <span
                    className={`${iconPlate} group-hover:border-[var(--color-accent)]/60`}
                  >
                    <Image
                      src="/icons/brands/claude-ai.svg"
                      alt="Claude"
                      width={30}
                      height={30}
                      unoptimized
                    />
                  </span>
                  <div>
                    <p className="font-heading text-[15px] font-bold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                      Claude
                    </p>
                    <p className="font-body text-[12px] text-white/50">
                      Voice &amp; copy
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Handmade Merge Sketch Arrow 3 */}
            <div className="flex flex-col items-center px-1">
              <span className="mb-1 -rotate-2 font-[family-name:var(--font-hand)] text-[24px] leading-none text-[var(--color-accent-coral)]">
                you approve
              </span>
              <svg viewBox="0 0 104 72" className="h-[72px] w-24" fill="none">
                <path
                  d="M6 17 C44 15, 58 33, 92 36"
                  stroke="rgba(255,255,255,0.42)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M6 55 C44 57, 58 38, 92 36"
                  stroke="rgba(240,78,78,0.6)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M84 30 C89 33, 92 35, 94 36 C90 38, 86 40, 84 42"
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle r="2.5" fill="#FFFFFF">
                  <animateMotion
                    dur="1.6s"
                    begin="0.6s"
                    repeatCount="indefinite"
                    path="M6 17 C44 15, 58 33, 92 36"
                  />
                </circle>
                <circle r="2.5" fill="#FF4D4D">
                  <animateMotion
                    dur="1.6s"
                    begin="0.9s"
                    repeatCount="indefinite"
                    path="M6 55 C44 57, 58 38, 92 36"
                  />
                </circle>
              </svg>
            </div>

            {/* 4. Human Review */}
            <div
              className="relative flex flex-col items-center text-center"
              onMouseEnter={() => setHoveredKey("review")}
              onMouseLeave={() => setHoveredKey(null)}
            >
              <AnimatePresence>
                {hoveredKey === "review" ? (
                  <FloatingHandNote text={HOVER_NOTES.review} />
                ) : null}
              </AnimatePresence>
              <button
                type="button"
                onFocus={() => setHoveredKey("review")}
                onBlur={() => setHoveredKey(null)}
                className="group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <span className="inline-flex h-15 w-15 items-center justify-center rounded-full border border-white/25 bg-[#141418] text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[var(--color-accent)]">
                  <UserCheck className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-3.5 font-heading text-[15px] font-bold text-white">
                  Human Review
                </p>
                <p className="mt-0.5 font-body text-[12px] text-white/50">
                  Sign-off gate
                </p>
              </button>
            </div>

            {/* Handmade Fan-Out Sketch Arrow 4 */}
            <div className="flex flex-col items-center px-1">
              <span className="mb-1 rotate-1 font-[family-name:var(--font-hand)] text-[24px] leading-none text-white/85">
                publishes live
              </span>
              <svg viewBox="0 0 104 188" className="h-[188px] w-24" fill="none">
                <path d="M4 94 C38 92, 52 22, 94 22" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 94 C38 92, 52 68, 94 68" stroke="rgba(240,78,78,0.6)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 94 C38 96, 52 120, 94 120" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 94 C38 98, 52 166, 94 166" stroke="rgba(240,78,78,0.6)" strokeWidth="1.5" strokeLinecap="round" />
                <circle r="2.4" fill="#FFFFFF">
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="M4 94 C38 92, 52 22, 94 22" />
                </circle>
                <circle r="2.4" fill="#FF4D4D">
                  <animateMotion dur="1.7s" begin="0.3s" repeatCount="indefinite" path="M4 94 C38 92, 52 68, 94 68" />
                </circle>
                <circle r="2.4" fill="#FFFFFF">
                  <animateMotion dur="1.7s" begin="0.6s" repeatCount="indefinite" path="M4 94 C38 96, 52 120, 94 120" />
                </circle>
                <circle r="2.4" fill="#FF4D4D">
                  <animateMotion dur="1.7s" begin="0.9s" repeatCount="indefinite" path="M4 94 C38 98, 52 166, 94 166" />
                </circle>
              </svg>
            </div>

            {/* 5. Social Channels */}
            <div className="flex flex-col gap-3.5">
              {SOCIAL_CHANNELS.map((ch) => (
                <div
                  key={ch.name}
                  className="relative"
                  onMouseEnter={() => setHoveredKey(ch.name)}
                  onMouseLeave={() => setHoveredKey(null)}
                >
                  <AnimatePresence>
                    {hoveredKey === ch.name ? (
                      <FloatingHandNote
                        text={HOVER_NOTES[ch.name]}
                        align="right"
                      />
                    ) : null}
                  </AnimatePresence>
                  <button
                    type="button"
                    onFocus={() => setHoveredKey(ch.name)}
                    onBlur={() => setHoveredKey(null)}
                    className="group flex items-center gap-3 cursor-pointer focus:outline-none"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#141418] p-2 shadow-md transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--color-accent)]/70">
                      <Image
                        src={ch.icon}
                        alt={ch.name}
                        width={24}
                        height={24}
                        unoptimized
                        className={ch.invert ? "brightness-0 invert" : ""}
                      />
                    </span>
                    <span className="font-heading text-[14px] font-bold text-white transition-colors group-hover:text-[var(--color-accent-coral)]">
                      {ch.name}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile / Tablet Clean Cardless Sequence */}
          <div className="flex flex-col items-center gap-4 lg:hidden">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white p-2">
                <Image src="/icons/brands/notion.svg" alt="Notion" width={24} height={24} unoptimized />
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#141418] p-2">
                <Image src="/icons/brands/google-sheets.svg" alt="Google Sheets" width={24} height={24} unoptimized />
              </span>
              <span className="font-heading text-[15px] font-bold text-white">
                Content Brief
              </span>
            </div>

            <span className="font-[family-name:var(--font-hand)] text-[24px] text-[var(--color-accent-coral)]">
              &darr; pulls topics &amp; routes via n8n
            </span>

            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-accent)]/40 bg-[#161012] p-2">
                <Image src="/icons/brands/n8n.svg" alt="n8n" width={26} height={26} unoptimized />
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#141418] p-2">
                <Image src="/icons/brands/google-gemini.svg" alt="Gemini" width={24} height={24} unoptimized />
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#141418] p-2">
                <Image src="/icons/brands/claude-ai.svg" alt="Claude" width={24} height={24} unoptimized />
              </span>
            </div>

            <span className="font-[family-name:var(--font-hand)] text-[24px] text-white/85">
              &darr; you approve &amp; publish live
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {SOCIAL_CHANNELS.map((ch) => (
                <div key={ch.name} className="flex items-center gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#141418] p-2">
                    <Image src={ch.icon} alt={ch.name} width={20} height={20} unoptimized className={ch.invert ? "brightness-0 invert" : ""} />
                  </span>
                  <span className="font-heading text-[13px] font-bold text-white">
                    {ch.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-14 text-center font-body text-[12px] text-white/40">
            Hover any icon to see what happens &middot; Illustrative social
            media automation architecture
          </p>
        </div>
      </Container>
    </section>
  );
}
