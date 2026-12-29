"use client";

import React from "react";

/**
 * Borderless animated Client PC ⇄ Cloud API ⇄ Database schematic.
 * Uses pure inline SVG + CSS keyframe animation so data packets stream smoothly
 * directly over the card background without boxed borders.
 */
export function TechCircuitVisual() {
  return (
    <div className="pointer-events-none my-4 flex w-full items-center justify-center">
      <svg
        viewBox="0 0 360 112"
        fill="none"
        aria-hidden="true"
        className="h-[112px] w-full max-w-[350px] select-none"
      >
        <defs>
          <radialGradient id="dvct-cloud-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E03131" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#E03131" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient crimson glow behind center cloud */}
        <circle cx="180" cy="46" r="38" fill="url(#dvct-cloud-glow)" />

        {/* Dual horizontal dashed transfer lanes */}
        <line
          x1="78"
          y1="38"
          x2="148"
          y2="38"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="212"
          y1="38"
          x2="282"
          y2="38"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="78"
          y1="54"
          x2="148"
          y2="54"
          stroke="rgba(224,49,49,0.4)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <line
          x1="212"
          y1="54"
          x2="282"
          y2="54"
          stroke="rgba(224,49,49,0.4)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Animated white request packets (PC → Cloud → DB) */}
        <circle r="3" fill="#FFFFFF">
          <animate
            attributeName="cx"
            values="78;146"
            dur="1.4s"
            repeatCount="indefinite"
          />
          <animate attributeName="cy" values="38;38" dur="1.4s" repeatCount="indefinite" />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            dur="1.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="3" fill="#FFFFFF">
          <animate
            attributeName="cx"
            values="212;280"
            dur="1.4s"
            begin="0.7s"
            repeatCount="indefinite"
          />
          <animate attributeName="cy" values="38;38" dur="1.4s" repeatCount="indefinite" />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            dur="1.4s"
            begin="0.7s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Animated vermilion response packets (DB → Cloud → PC) */}
        <circle r="3" fill="#FF4D4D">
          <animate
            attributeName="cx"
            values="280;212"
            dur="1.6s"
            repeatCount="indefinite"
          />
          <animate attributeName="cy" values="54;54" dur="1.6s" repeatCount="indefinite" />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            dur="1.6s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="3" fill="#FF4D4D">
          <animate
            attributeName="cx"
            values="146;78"
            dur="1.6s"
            begin="0.8s"
            repeatCount="indefinite"
          />
          <animate attributeName="cy" values="54;54" dur="1.6s" repeatCount="indefinite" />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            dur="1.6s"
            begin="0.8s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Borderless Client PC Icon */}
        <g transform="translate(24, 22)">
          <rect
            x="4"
            y="4"
            width="40"
            height="27"
            rx="4"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <line
            x1="12"
            y1="13"
            x2="26"
            y2="13"
            stroke="#E03131"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <animate
              attributeName="x2"
              values="18;32;18"
              dur="2s"
              repeatCount="indefinite"
            />
          </line>
          <line
            x1="12"
            y1="20"
            x2="34"
            y2="20"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="38"
            x2="48"
            y2="38"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Borderless Cloud API Icon */}
        <g transform="translate(152, 24)">
          <path
            d="M14 34H42C49.5 34 51 23 43.5 21.5C42 11 26 9.5 22 19C12 18 7.5 34 14 34Z"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="25" r="3.2" fill="#E03131">
            <animate
              attributeName="r"
              values="2.8;4.6;2.8"
              dur="1.4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="1;0.6;1"
              dur="1.4s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* Borderless Database Icon */}
        <g transform="translate(292, 20)">
          <ellipse cx="20" cy="10" rx="18" ry="6.5" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M2 10V36C2 39.6 10 42.5 20 42.5C30 42.5 38 39.6 38 36V10"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M2 23C2 26.6 10 29.5 20 29.5C30 29.5 38 26.6 38 23"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <circle cx="28" cy="20" r="2.2" fill="#E03131">
            <animate
              attributeName="opacity"
              values="1;0.2;1"
              dur="1.1s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="28" cy="33" r="2.2" fill="#FFFFFF">
            <animate
              attributeName="opacity"
              values="0.2;1;0.2"
              dur="1.1s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* Clean minimal labels */}
        <text
          x="48"
          y="90"
          textAnchor="middle"
          fill="rgba(255,255,255,0.6)"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="var(--font-body), sans-serif"
        >
          CLIENT PC
        </text>
        <text
          x="180"
          y="90"
          textAnchor="middle"
          fill="#F04E4E"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="var(--font-body), sans-serif"
        >
          CLOUD API
        </text>
        <text
          x="312"
          y="90"
          textAnchor="middle"
          fill="rgba(255,255,255,0.6)"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1"
          fontFamily="var(--font-body), sans-serif"
        >
          DATABASE
        </text>
      </svg>
    </div>
  );
}
