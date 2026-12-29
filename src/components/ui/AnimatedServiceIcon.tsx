"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import type { IconHandle } from "@animateicons/react";
import {
  GlobeIcon,
  LayersIcon,
  CpuIcon,
  CloudUploadIcon,
  LayoutDashboardIcon,
  SmartphoneIcon,
  CompassIcon,
  BlocksIcon,
} from "@animateicons/react/lucide";

interface AnimatedServiceIconProps {
  slug: string;
  hovered: boolean;
}

const ICON_MAP: Record<
  string,
  React.ForwardRefExoticComponent<
    { size?: number; className?: string } & React.RefAttributes<IconHandle>
  >
> = {
  "web-engineering": GlobeIcon,
  "saas-product-engineering": LayersIcon,
  "ai-automation": CpuIcon,
  "cloud-devops": CloudUploadIcon,
  "ecommerce-dashboards": LayoutDashboardIcon,
  "mobile-apps": SmartphoneIcon,
  "product-design": CompassIcon,
  "custom-software": BlocksIcon,
};

/**
 * Animated capability icons powered by @animateicons/react.
 * Plays smoothly when the parent mega-menu row is hovered or focused.
 */
export function AnimatedServiceIcon({
  slug,
  hovered,
}: AnimatedServiceIconProps) {
  const reduced = useReducedMotion();
  const iconRef = useRef<IconHandle | null>(null);
  const Icon = ICON_MAP[slug] ?? LayersIcon;

  useEffect(() => {
    if (reduced) return;
    if (hovered) {
      iconRef.current?.startAnimation();
    } else {
      iconRef.current?.stopAnimation();
    }
  }, [hovered, reduced]);

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
        hovered
          ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
          : "border-[#E4E4E7] bg-[#F5F5F7] text-[#0A0A0C]"
      }`}
    >
      <Icon ref={iconRef} size={20} className="pointer-events-none" />
    </div>
  );
}
