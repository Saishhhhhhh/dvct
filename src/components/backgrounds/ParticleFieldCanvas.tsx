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
 * Pauses automatically when scrolled out of view or when tab is hidden,
 * and respects prefers-reduced-motion.
 */
export function ParticleFieldCanvas({
  variant = "dark",
  density = 28,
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
    let isVisible = false;
    let lastDraw = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const cols = Math.min(density, 28);
    const rows = 10;
    const baseFill = variant === "dark" ? "#F04E4E" : "#E03131";

    const renderFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = baseFill;
      const t = timeMs * 0.00055;

      for (let i = 0; i < cols; i++) {
        const xNorm = i / (cols - 1);
        const x = xNorm * width;
        const sinX = Math.sin(xNorm * Math.PI);

        for (let j = 0; j < rows; j++) {
          const yNorm = j / (rows - 1);
          const wave =
            Math.sin(xNorm * 5.2 + t + yNorm * 2.1) * 0.22 +
            Math.cos(xNorm * 3.1 - t * 0.8 + yNorm * 3.4) * 0.14;

          const y = (0.55 + (yNorm - 0.5) * 0.65 + wave) * height;
          const depth = 1 - Math.abs(yNorm - 0.5) * 1.4;
          const size = 1.6 + Math.max(0, depth) * 2.0;

          const alphaBase = variant === "dark" ? 0.55 : 0.48;
          ctx.globalAlpha =
            Math.max(0.05, alphaBase * depth) * (0.45 + 0.55 * sinX);
          ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (timeMs: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      if (timeMs - lastDraw >= 32) {
        lastDraw = timeMs;
        renderFrame(timeMs);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (!prefersReduced && isVisible && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    renderFrame(0);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) start();
        else stop();
      },
      { rootMargin: "150px" }
    );
    io.observe(canvas);

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      stop();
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
