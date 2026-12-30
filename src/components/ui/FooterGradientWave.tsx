"use client";

import * as React from "react";

interface WaveLayer {
  amplitude: number;
  wavelength: number;
  speed: number;
  phase: number;
  yRatio: number;
  colorStart: string;
  colorEnd: string;
}

const WAVE_LAYERS: WaveLayer[] = [
  {
    amplitude: 48,
    wavelength: 0.0022,
    speed: 0.42,
    phase: 0,
    yRatio: 0.34,
    colorStart: "rgba(224, 49, 49, 0.075)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
  {
    amplitude: 62,
    wavelength: 0.0017,
    speed: -0.32,
    phase: 1.8,
    yRatio: 0.5,
    colorStart: "rgba(244, 63, 94, 0.055)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
  {
    amplitude: 42,
    wavelength: 0.0027,
    speed: 0.28,
    phase: 3.4,
    yRatio: 0.64,
    colorStart: "rgba(24, 24, 27, 0.038)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
  {
    amplitude: 54,
    wavelength: 0.0019,
    speed: -0.22,
    phase: 5.1,
    yRatio: 0.76,
    colorStart: "rgba(224, 49, 49, 0.05)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
];

/**
 * Silky, very faint DVCT-themed gradient wave backdrop for the white footer card.
 */
export function FooterGradientWave() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const layer of WAVE_LAYERS) {
        const baseY = height * layer.yRatio;
        const grad = ctx.createLinearGradient(0, baseY - layer.amplitude, 0, height);
        grad.addColorStop(0, layer.colorStart);
        grad.addColorStop(0.65, layer.colorEnd);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.moveTo(0, height);

        const step = 12;
        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * layer.wavelength + t * layer.speed + layer.phase) *
              layer.amplitude +
            Math.cos(
              x * layer.wavelength * 0.55 - t * layer.speed * 0.7 + layer.phase
            ) *
              (layer.amplitude * 0.42);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(0);
    });
    ro.observe(container);

    if (reducedMotion) {
      drawFrame(0);
      return () => ro.disconnect();
    }

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      drawFrame(elapsed);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
