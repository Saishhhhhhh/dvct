"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface AnimatedServiceIconProps {
  slug: string;
  hovered: boolean;
}

/**
 * Classy, cohesive two-tone (#0A0A0C + #E03131) animated SVG capability icons.
 * Every icon animates smoothly on hover via Motion without external player lag.
 */
export function AnimatedServiceIcon({
  slug,
  hovered,
}: AnimatedServiceIconProps) {
  const reduced = useReducedMotion();
  const active = hovered && !reduced;

  const renderIcon = () => {
    switch (slug) {
      case "web-engineering":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="9.5" stroke="#0A0A0C" strokeWidth="1.85" />
            <motion.ellipse
              cx="14"
              cy="14"
              rx="4.2"
              ry="9.5"
              stroke="#E03131"
              strokeWidth="1.75"
              animate={active ? { rx: [4.2, 6.8, 4.2] } : { rx: 4.2 }}
              transition={
                active
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.line
              x1="4.8"
              y1="14"
              x2="23.2"
              y2="14"
              stroke="#0A0A0C"
              strokeWidth="1.75"
              animate={active ? { y1: [14, 12.2, 14], y2: [14, 12.2, 14] } : { y1: 14, y2: 14 }}
              transition={
                active
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
          </svg>
        );

      case "saas-product-engineering":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <line x1="5" y1="22.5" x2="23" y2="22.5" stroke="#0A0A0C" strokeWidth="1.85" strokeLinecap="round" />
            <motion.rect
              x="6.5"
              y="14"
              width="3.6"
              height="8.5"
              rx="1"
              stroke="#0A0A0C"
              strokeWidth="1.75"
              animate={active ? { height: [8.5, 11.5, 8.5], y: [14, 11, 14] } : { height: 8.5, y: 14 }}
              transition={
                active
                  ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.rect
              x="12.2"
              y="9.5"
              width="3.6"
              height="13"
              rx="1"
              stroke="#E03131"
              strokeWidth="1.75"
              animate={active ? { height: [13, 8.5, 13], y: [9.5, 14, 9.5] } : { height: 13, y: 9.5 }}
              transition={
                active
                  ? { duration: 0.9, delay: 0.15, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.rect
              x="17.9"
              y="6"
              width="3.6"
              height="16.5"
              rx="1"
              stroke="#E03131"
              strokeWidth="1.75"
              animate={active ? { height: [16.5, 12, 16.5], y: [6, 10.5, 6] } : { height: 16.5, y: 6 }}
              transition={
                active
                  ? { duration: 0.9, delay: 0.3, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
          </svg>
        );

      case "cloud-devops":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <path
              d="M7.8 21h12.6a4.4 4.4 0 0 0 .9-8.7A6.2 6.2 0 0 0 9.4 9.9a4.7 4.7 0 0 0-1.6 11.1Z"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d="m11.2 14.3-2 1.9 2 1.9"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, -1.6, 0] } : { x: 0 }}
              transition={
                active
                  ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.path
              d="m17.6 14.3 2 1.9-2 1.9"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, 1.6, 0] } : { x: 0 }}
              transition={
                active
                  ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.line
              x1="13.2"
              y1="14.2"
              x2="15.6"
              y2="18.3"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              animate={active ? { rotate: [0, 18, 0] } : { rotate: 0 }}
              style={{ transformOrigin: "14.4px 16.25px" }}
              transition={
                active
                  ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
          </svg>
        );

      case "mobile-apps":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <path
              d="M17.5 8.5V7a2.5 2.5 0 0 0-2.5-2.5H8.5A2.5 2.5 0 0 0 6 7v14a2.5 2.5 0 0 0 2.5 2.5H15a2.5 2.5 0 0 0 2.5-2.5v-1.5"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.line
              x1="10.2"
              y1="19.8"
              x2="13.4"
              y2="19.8"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinecap="round"
              animate={active ? { scaleX: [0.7, 1.25, 0.7] } : { scaleX: 1 }}
              style={{ transformOrigin: "11.8px 19.8px" }}
              transition={
                active
                  ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.path
              d="m14.8 11.4-2.8 2.6 2.8 2.6"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, -1.6, 0] } : { x: 0 }}
              transition={
                active
                  ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.path
              d="m19.2 11.4 2.8 2.6-2.8 2.6"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { x: [0, 1.6, 0] } : { x: 0 }}
              transition={
                active
                  ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
          </svg>
        );

      case "ai-automation":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <motion.path
              d="M11 4.2V6M17 4.2V6M11 22v1.8M17 22v1.8M4.2 11H6M4.2 17H6M22 11h1.8M22 17h1.8"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinecap="round"
              animate={active ? { opacity: [0.35, 1, 0.35] } : { opacity: 1 }}
              transition={
                active
                  ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <rect x="6" y="6" width="16" height="16" rx="3.2" stroke="#0A0A0C" strokeWidth="1.85" />
            <motion.g
              animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              style={{ transformOrigin: "14px 14px" }}
              transition={
                active
                  ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            >
              <path d="M10.2 17.5 12.1 10.5l1.9 7" stroke="#E03131" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="10.8" y1="15.2" x2="13.4" y2="15.2" stroke="#E03131" strokeWidth="1.75" strokeLinecap="round" />
              <path d="M16.2 10.5h2.2M17.3 10.5v7M16.2 17.5h2.2" stroke="#E03131" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
          </svg>
        );

      case "ecommerce-dashboards":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <path
              d="M6.5 10.5h15l-1.1 11.5a1.6 1.6 0 0 1-1.6 1.5H9.2a1.6 1.6 0 0 1-1.6-1.5L6.5 10.5Z"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinejoin="round"
            />
            <motion.path
              d="M10.5 10.5V8.3a3.5 3.5 0 0 1 7 0v2.2"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinecap="round"
              animate={active ? { y: [0, -1.5, 0] } : { y: 0 }}
              transition={
                active
                  ? { duration: 0.85, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.path
              d="m11 16.5 2 2 4.2-4.2"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { scale: [0.9, 1.15, 0.9] } : { scale: 1 }}
              style={{ transformOrigin: "14px 16.5px" }}
              transition={
                active
                  ? { duration: 0.85, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
          </svg>
        );

      case "product-design":
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <motion.path
              d="M5 22.5 C 9 18, 12 22, 16 18.5"
              stroke="#E03131"
              strokeWidth="1.85"
              strokeLinecap="round"
              animate={active ? { pathLength: [0.25, 1, 0.25] } : { pathLength: 1 }}
              transition={
                active
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.g
              animate={active ? { rotate: [0, -8, 4, 0], y: [0, -1.2, 0] } : { rotate: 0, y: 0 }}
              style={{ transformOrigin: "17px 12px" }}
              transition={
                active
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            >
              <path
                d="M19.8 5.2 22.8 8.2 12.2 18.8 8.5 19.5 9.2 15.8 19.8 5.2Z"
                stroke="#0A0A0C"
                strokeWidth="1.85"
                strokeLinejoin="round"
              />
              <line x1="17.2" y1="7.8" x2="20.2" y2="10.8" stroke="#E03131" strokeWidth="1.8" />
            </motion.g>
          </svg>
        );

      case "custom-software":
      default:
        return (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
            <motion.path
              d="M8.5 18.5 13 13l4 3 5-6"
              stroke="#0A0A0C"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={active ? { pathLength: [0.4, 1, 0.4] } : { pathLength: 1 }}
              transition={
                active
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.circle
              cx="8.5"
              cy="18.5"
              r="2.2"
              fill="#FFFFFF"
              stroke="#E03131"
              strokeWidth="1.85"
              animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }}
              style={{ transformOrigin: "8.5px 18.5px" }}
              transition={
                active
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
            <motion.circle
              cx="22"
              cy="10"
              r="2.2"
              fill="#FFFFFF"
              stroke="#E03131"
              strokeWidth="1.85"
              animate={active ? { scale: [1, 1.25, 1] } : { scale: 1 }}
              style={{ transformOrigin: "22px 10px" }}
              transition={
                active
                  ? { duration: 1.1, delay: 0.3, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.25 }
              }
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-200 ${
        hovered ? "scale-110" : "scale-100"
      }`}
    >
      {renderIcon()}
    </div>
  );
}
