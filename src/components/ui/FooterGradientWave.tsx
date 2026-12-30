"use client";

import * as React from "react";

interface WaveLayer {
  amplitude: number;
  wavelength: number;
  speed: number;
  phase: number;
  yRatio: number;
  colorStart: string;
  colorMid: string;
  colorEnd: string;
}

const WAVE_LAYERS: WaveLayer[] = [
  {
    amplitude: 38,
    wavelength: 0.0026,
    speed: 1.35,
    phase: 0,
    yRatio: 0.28,
    colorStart: "rgba(224, 49, 49, 0.13)",
    colorMid: "rgba(244, 63, 94, 0.05)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
  {
    amplitude: 46,
    wavelength: 0.0021,
    speed: -1.05,
    phase: 1.9,
    yRatio: 0.45,
    colorStart: "rgba(251, 113, 133, 0.11)",
    colorMid: "rgba(224, 49, 49, 0.04)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
  {
    amplitude: 34,
    wavelength: 0.0031,
    speed: 0.9,
    phase: 3.6,
    yRatio: 0.62,
    colorStart: "rgba(24, 24, 27, 0.055)",
    colorMid: "rgba(24, 24, 27, 0.02)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
  {
    amplitude: 42,
    wavelength: 0.0023,
    speed: -0.85,
    phase: 5.0,
    yRatio: 0.76,
    colorStart: "rgba(224, 49, 49, 0.1)",
    colorMid: "rgba(255, 255, 255, 0.02)",
    colorEnd: "rgba(255, 255, 255, 0)",
  },
];

/**
 * Silky, faint DVCT-themed animated gradient wave backdrop for the white footer card.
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
        const baseY =
          height * layer.yRatio + Math.sin(t * 0.65 + layer.phase) * 10;
        const grad = ctx.createLinearGradient(0, baseY - layer.amplitude, 0, height);
        grad.addColorStop(0, layer.colorStart);
        grad.addColorStop(0.5, layer.colorMid);
        grad.addColorStop(1, layer.colorEnd);

        ctx.beginPath();
        ctx.moveTo(0, height);

        const step = 10;
        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * layer.wavelength + t * layer.speed + layer.phase) *
              layer.amplitude +
            Math.cos(
              x * layer.wavelength * 0.6 - t * layer.speed * 0.75 + layer.phase
            ) *
              (layer.amplitude * 0.45);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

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
