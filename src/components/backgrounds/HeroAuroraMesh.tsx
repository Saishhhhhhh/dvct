import * as React from "react";

/**
 * Ambient obsidian & vermilion aurora mesh paired with a subtle masked dot grid.
 * GPU-composited transforms only; automatically paused under prefers-reduced-motion.
 */
export function HeroAuroraMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural dot matrix faded toward edges */}
      <div
        className="dvct-dot-grid absolute inset-0 opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 65% 40%, black 20%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 65% 40%, black 20%, transparent 78%)",
        }}
      />

      {/* Primary drifting crimson-graphite radial glow */}
      <div
        className="animate-dvct-aurora absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(224, 49, 49, 0.34) 0%, rgba(160, 24, 24, 0.14) 45%, transparent 75%)",
        }}
      />

      {/* Secondary warm charcoal drifting wash */}
      <div
        className="animate-dvct-aurora-alt absolute -bottom-32 left-1/4 h-[460px] w-[600px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(240, 78, 78, 0.18) 0%, rgba(30, 30, 34, 0.25) 55%, transparent 80%)",
        }}
      />
    </div>
  );
}
