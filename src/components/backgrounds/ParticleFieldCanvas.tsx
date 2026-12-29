"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ParticleFieldCanvasProps {
  variant?: "dark" | "light";
  density?: number;
  className?: string;
}

/**
 * Lightweight flowing crimson stippled particle wave rendered on HTML5 Canvas.
 * Respects prefers-reduced-motion by drawing a single crisp static frame.
 */
export function ParticleFieldCanvas({
  variant = "dark",
  density = 46,
  className,
}: ParticleFieldCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const cols = density;
    const rows = 14;

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.00055;

      for (let i = 0; i < cols; i++) {
        const xNorm = i / (cols - 1);
        const x = xNorm * width;

        for (let j = 0; j < rows; j++) {
          const yNorm = j / (rows - 1);

          const wave =
            Math.sin(xNorm * 5.2 + t + yNorm * 2.1) * 0.22 +
            Math.cos(xNorm * 3.1 - t * 0.8 + yNorm * 3.4) * 0.14;

          const y = (0.55 + (yNorm - 0.5) * 0.65 + wave) * height;
          const depth = 1 - Math.abs(yNorm - 0.5) * 1.4;
          const radius = 0.85 + Math.max(0, depth) * 1.15;

          const alphaBase = variant === "dark" ? 0.55 : 0.48;
          const alpha =
            Math.max(0.05, alphaBase * depth) *
            (0.45 + 0.55 * Math.sin(xNorm * Math.PI));

          ctx.fillStyle =
            variant === "dark"
              ? `rgba(240, 78, 78, ${alpha.toFixed(3)})`
              : `rgba(224, 49, 49, ${alpha.toFixed(3)})`;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(0);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [variant, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none h-full w-full", className)}
    />
  );
}
