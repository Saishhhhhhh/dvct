import * as React from "react";

/**
 * Subtle architectural dark grid with ultra-thin, slow-gliding vermilion hairlines.
 */
export function GridBeamBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Crisp technical grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(224,49,49,0.05), transparent 70%)",
        }}
      />

      {/* Ultra-thin, restrained sweeping hairlines */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="beam-h" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E03131" stopOpacity="0" />
            <stop offset="50%" stopColor="#E03131" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#E03131" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam-v" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E03131" stopOpacity="0" />
            <stop offset="50%" stopColor="#E03131" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E03131" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect y="192" width="220" height="1" fill="url(#beam-h)">
          <animate
            attributeName="x"
            values="-240;1500"
            dur="13s"
            repeatCount="indefinite"
          />
        </rect>
        <rect y="512" width="240" height="1" fill="url(#beam-h)">
          <animate
            attributeName="x"
            values="1500;-260"
            dur="16s"
            repeatCount="indefinite"
          />
        </rect>

        <rect x="384" width="1" height="180" fill="url(#beam-v)">
          <animate
            attributeName="y"
            values="-200;840"
            dur="14s"
            repeatCount="indefinite"
          />
        </rect>
        <rect x="1024" width="1" height="180" fill="url(#beam-v)">
          <animate
            attributeName="y"
            values="840;-200"
            dur="17s"
            begin="3s"
            repeatCount="indefinite"
          />
        </rect>
      </svg>
    </div>
  );
}
