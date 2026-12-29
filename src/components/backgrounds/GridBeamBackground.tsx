import * as React from "react";

/**
 * Architectural subtle grid with sweeping crimson light beams.
 * Designed for dark engineering & capability showcase sections.
 */
export function GridBeamBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Horizontal subtle sweeping light beams */}
      <div
        className="animate-dvct-beam absolute left-0 top-[22%] h-px w-[45%]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(240, 78, 78, 0.85), transparent)",
        }}
      />
      <div
        className="animate-dvct-beam absolute left-0 top-[68%] h-px w-[40%]"
        style={{
          animationDelay: "4.2s",
          background:
            "linear-gradient(90deg, transparent, rgba(224, 49, 49, 0.7), transparent)",
        }}
      />
    </div>
  );
}
