"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface AnimatedServiceIconProps {
  slug: string;
  hovered: boolean;
}

const LORDICON_SLUGS = new Set([
  "web-engineering",
  "saas-product-engineering",
  "ecommerce-dashboards",
  "product-design",
  "custom-software",
]);

/**
 * Capability icons: uses crisp two-tone animated SVGs matching your exact
 * selected silhouettes for Cloud & DevOps, Mobile Apps, and AI & Automation,
 * and verified local Lordicon v3 Lottie animations for the rest.
 */
export function AnimatedServiceIcon({
  slug,
  hovered,
}: AnimatedServiceIconProps) {
  const reduced = useReducedMotion();
  const active = hovered && !reduced;

  const renderCustomAnimatedIcon = () => {
    switch (slug) {
      case "cloud-devops":
        // cloud-code silhouette: black cloud + animated vermilion < \ > brackets
        return (
          <svg
            viewBox="0 0 28 28"
            className="h-7 w-7"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M7.8 21h12.6a4.4 4.4 0 0 0 .9-8.7A6.2 6.2 0 0 0 9.4 9.9a4.7 4.7 0 0 0-1.6 11.1Z"
              stroke="#0A0A0C"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { pathLength: [0.7, 1] } : { pathLength: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
            <motion.path
              d="m11.2 14.3-2 1.9 2 1.9"
              stroke="#E03131"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, -1.5, 0] } : { x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="m17.6 14.3 2 1.9-2 1.9"
              stroke="#E03131"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, 1.5, 0] } : { x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.line
              x1="13.2"
              y1="14.2"
              x2="15.6"
              y2="18.3"
              stroke="#E03131"
              strokeWidth="1.9"
              strokeLinecap="round"
              animate={active ? { rotate: [0, 22, 0] } : { rotate: 0 }}
              style={{ transformOrigin: "14.4px 16.25px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
        );

      case "mobile-apps":
        // smartphone-code silhouette: open-right rounded phone + bottom bar + animated < >
        return (
          <svg
            viewBox="0 0 28 28"
            className="h-7 w-7"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M17.5 8.5V7a2.5 2.5 0 0 0-2.5-2.5H8.5A2.5 2.5 0 0 0 6 7v14a2.5 2.5 0 0 0 2.5 2.5H15a2.5 2.5 0 0 0 2.5-2.5v-1.5"
              stroke="#0A0A0C"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.line
              x1="10.2"
              y1="19.8"
              x2="13.4"
              y2="19.8"
              stroke="#0A0A0C"
              strokeWidth="2"
              strokeLinecap="round"
              animate={active ? { scaleX: [0.6, 1.2, 1] } : { scaleX: 1 }}
              style={{ transformOrigin: "11.8px 19.8px" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
            <motion.path
              d="m14.8 11.4-2.8 2.6 2.8 2.6"
              stroke="#E03131"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, -1.6, 0] } : { x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="m19.2 11.4 2.8 2.6-2.8 2.6"
              stroke="#E03131"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, 1.6, 0] } : { x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
        );

      case "ai-automation":
        // ai-chip silhouette: rounded chip with outer pins + pulsing vermilion AI mark
        return (
          <svg
            viewBox="0 0 28 28"
            className="h-7 w-7"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M11 4.2V6M17 4.2V6M11 22v1.8M17 22v1.8M4.2 11H6M4.2 17H6M22 11h1.8M22 17h1.8"
              stroke="#0A0A0C"
              strokeWidth="2"
              strokeLinecap="round"
              animate={active ? { opacity: [0.45, 1, 0.75, 1] } : { opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
            <rect
              x="6"
              y="6"
              width="16"
              height="16"
              rx="3.2"
              stroke="#0A0A0C"
              strokeWidth="2"
            />
            <motion.g
              animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              style={{ transformOrigin: "14px 14px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Crisp vector "A" */}
              <path
                d="M10.2 17.5 12.1 10.5l1.9 7"
                stroke="#E03131"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="10.8"
                y1="15.2"
                x2="13.4"
                y2="15.2"
                stroke="#E03131"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Crisp vector "I" */}
              <path
                d="M16.2 10.5h2.2M17.3 10.5v7M16.2 17.5h2.2"
                stroke="#E03131"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
        hovered
          ? "border-[var(--color-accent)]/40 bg-[#FFF5F5]"
          : "border-[#E4E4E7] bg-[#F5F5F7]"
      }`}
    >
      {LORDICON_SLUGS.has(slug) ? (
        <lord-icon
          src={`/icons/${slug}.json`}
          trigger="hover"
          target="a"
          stroke="bold"
          colors="primary:#0a0a0c,secondary:#e03131"
          style={{ width: "28px", height: "28px" }}
        />
      ) : (
        renderCustomAnimatedIcon()
      )}
    </div>
  );
}
