"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface KineticGridProps {
  className?: string;
  children?: React.ReactNode;
  spacing?: number;
  accentColor?: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  strength: number;
}

/**
 * Interactive kinetic grid canvas that warps toward the pointer and ripples on click.
 * Respects prefers-reduced-motion by rendering a crisp static grid.
 */
export function KineticGrid({
  className,
  children,
  spacing = 34,
  accentColor = "224, 49, 49",
}: KineticGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -1000, y: -1000, active: false };
    const ripples: Ripple[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getPoint = (bx: number, by: number) => {
      let x = bx;
      let y = by;
      let energy = 0;

      if (pointer.active) {
        const dx = pointer.x - bx;
        const dy = pointer.y - by;
        const dist = Math.hypot(dx, dy);
        const radius = 140;
        if (dist < radius && dist > 0.001) {
          const factor = Math.pow(1 - dist / radius, 2);
          const pull = 18 * factor;
          x += (dx / dist) * pull;
          y += (dy / dist) * pull;
          energy = Math.max(energy, factor);
        }
      }

      for (const r of ripples) {
        const dx = bx - r.x;
        const dy = by - r.y;
        const dist = Math.hypot(dx, dy);
        const diff = Math.abs(dist - r.radius);
        if (diff < 46 && dist > 0.001) {
          const wave = Math.cos((diff / 46) * (Math.PI / 2)) * r.strength;
          x += (dx / dist) * wave * 12;
          y += (dy / dist) * wave * 12;
          energy = Math.max(energy, wave);
        }
      }

      return { x, y, energy };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      // Advance active ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 4.5;
        ripples[i].strength *= 0.96;
        if (ripples[i].strength < 0.02 || ripples[i].radius > Math.max(width, height) * 1.4) {
          ripples.splice(i, 1);
        }
      }

      const grid: { x: number; y: number; energy: number }[][] = [];
      for (let r = 0; r < rows; r++) {
        const row: { x: number; y: number; energy: number }[] = [];
        for (let c = 0; c < cols; c++) {
          row.push(getPoint(offsetX + c * spacing, offsetY + r * spacing));
        }
        grid.push(row);
      }

      // Draw horizontal & vertical warped grid lines
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = grid[r][c];
          if (c < cols - 1) {
            const pRight = grid[r][c + 1];
            const e = Math.max(p.energy, pRight.energy);
            ctx.strokeStyle =
              e > 0.04
                ? `rgba(${accentColor}, ${(0.18 + e * 0.65).toFixed(3)})`
                : "rgba(255, 255, 255, 0.09)";
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pRight.x, pRight.y);
            ctx.stroke();
          }
          if (r < rows - 1) {
            const pDown = grid[r + 1][c];
            const e = Math.max(p.energy, pDown.energy);
            ctx.strokeStyle =
              e > 0.04
                ? `rgba(${accentColor}, ${(0.18 + e * 0.65).toFixed(3)})`
                : "rgba(255, 255, 255, 0.09)";
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pDown.x, pDown.y);
            ctx.stroke();
          }
        }
      }

      // Draw intersection dots
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = grid[r][c];
          const rad = 1.3 + p.energy * 1.9;
          ctx.fillStyle =
            p.energy > 0.04
              ? `rgba(${accentColor}, ${(0.45 + p.energy * 0.55).toFixed(3)})`
              : "rgba(255, 255, 255, 0.22)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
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

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 2,
        strength: 1,
      });
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    container.addEventListener("pointermove", handleMove);
    container.addEventListener("pointerleave", handleLeave);
    container.addEventListener("click", handleClick);

    return () => {
      ro.disconnect();
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
      container.removeEventListener("click", handleClick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [spacing, accentColor]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-[#0D0D10]",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
