"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
}

/**
 * Subtle zero-gravity floating particle field for white sections.
 * Particles drift weightlessly and gently steer away from the cursor.
 */
export function AntigravityDots() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = false;
    const pointer = { x: -1000, y: -1000, active: false };
    let particles: Particle[] = [];

    const seed = () => {
      const count = Math.min(52, Math.max(24, Math.floor((width * height) / 18000)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.15 - Math.random() * 0.25,
        r: idx % 5 === 0 ? 2.4 : 1.5 + Math.random() * 1.1,
        color: idx % 4 === 0 ? "224, 49, 49" : "24, 24, 27",
        alpha: idx % 4 === 0 ? 0.38 : 0.16,
      }));
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const draw = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const repulse = 120;
          if (dist < repulse && dist > 0.1) {
            const force = (1 - dist / repulse) * 0.8;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Gentle damping back to weightless drift
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.vy -= 0.004;
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (isVisible && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    resize();

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) start();
        else stop();
      },
      { rootMargin: "150px" }
    );
    io.observe(container);

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    container.addEventListener("pointermove", handleMove);
    container.addEventListener("pointerleave", handleLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("visibilitychange", onVis);
      stop();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
