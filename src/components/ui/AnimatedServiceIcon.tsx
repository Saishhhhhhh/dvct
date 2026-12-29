"use client";

import React from "react";

interface AnimatedServiceIconProps {
  slug: string;
  hovered: boolean;
}

const VALID_ICONS = new Set([
  "web-engineering",
  "saas-product-engineering",
  "ai-automation",
  "cloud-devops",
  "ecommerce-dashboards",
  "mobile-apps",
  "product-design",
  "custom-software",
]);

/**
 * Official Lordicon Lottie animated icon loaded locally from /public/icons/.
 * Animates automatically when hovering anywhere on the parent link (`target="a"`).
 */
export function AnimatedServiceIcon({
  slug,
  hovered,
}: AnimatedServiceIconProps) {
  const iconFile = VALID_ICONS.has(slug) ? slug : "web-engineering";

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
        hovered
          ? "border-[var(--color-accent)]/40 bg-[#FFF5F5]"
          : "border-[#E4E4E7] bg-[#F5F5F7]"
      }`}
    >
      <lord-icon
        src={`/icons/${iconFile}.json`}
        trigger="hover"
        target="a"
        stroke="bold"
        colors="primary:#0a0a0c,secondary:#e03131"
        style={{ width: "28px", height: "28px" }}
      />
    </div>
  );
}
