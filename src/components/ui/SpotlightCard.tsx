"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "dark" | "light";
}

/**
 * Interactive mouse-tracking spotlight border card with rounded architectural corners.
 */
export function SpotlightCard({
  children,
  className,
  tone = "dark",
  ...props
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos(null)}
      className={cn(
        "relative overflow-hidden rounded-3xl border transition-all duration-300",
        tone === "dark"
          ? "border-white/12 bg-[var(--color-charcoal)] hover:border-[var(--color-accent-coral)]/50"
          : "border-[var(--color-line)] bg-[var(--color-paper)] hover:border-[var(--color-accent)]/40",
        className
      )}
      {...props}
    >
      {pos ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            background:
              tone === "dark"
                ? `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(224, 49, 49, 0.16), transparent 58%)`
                : `radial-gradient(460px circle at ${pos.x}px ${pos.y}px, rgba(224, 49, 49, 0.08), transparent 58%)`,
          }}
        />
      ) : null}
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
