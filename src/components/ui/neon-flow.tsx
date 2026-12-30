"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CDN_TUBES_URL =
  "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js";

const randomColors = (count: number) =>
  new Array(count)
    .fill(0)
    .map(
      () =>
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0")
    );

interface TubesApp {
  tubes?: {
    setColors: (colors: string[]) => void;
    setLightsColors: (colors: string[]) => void;
  };
  destroy?: () => void;
}

type TubesCursorFactory = (
  canvas: HTMLCanvasElement,
  options: {
    tubes: {
      colors: string[];
      lights: {
        intensity: number;
        colors: string[];
      };
    };
  }
) => TubesApp;

interface TubesBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
}

export function TubesBackground({
  children,
  className,
  enableClickInteraction = true,
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tubesRef = useRef<TubesApp | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;

    const initTubes = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const dynamicImport = new Function(
          "url",
          "return import(url)"
        ) as (url: string) => Promise<{ default: TubesCursorFactory }>;

        const mod = await dynamicImport(CDN_TUBES_URL);
        const TubesCursor = mod.default;

        if (!mounted || !canvasRef.current || typeof TubesCursor !== "function") {
          return;
        }

        const app = TubesCursor(canvasRef.current, {
          tubes: {
            colors: ["#ff2d55", "#e03131", "#ffffff"],
            lights: {
              intensity: 240,
              colors: ["#ff4d4d", "#ff008a", "#ffffff", "#ff6b35"],
            },
          },
        });

        tubesRef.current = app;
        setIsLoaded(true);
      } catch (error) {
        console.error("Failed to load TubesCursor:", error);
      }
    };

    initTubes();

    const io = new IntersectionObserver(
      ([entry]) => {
        if (canvasRef.current) {
          canvasRef.current.style.visibility = entry?.isIntersecting
            ? "visible"
            : "hidden";
        }
      },
      { rootMargin: "200px" }
    );
    if (canvasRef.current) io.observe(canvasRef.current);

    return () => {
      mounted = false;
      io.disconnect();
      tubesRef.current = null;
    };
  }, []);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!enableClickInteraction || !tubesRef.current?.tubes) return;

    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, select, textarea")) return;

    tubesRef.current.tubes.setColors(randomColors(3));
    tubesRef.current.tubes.setLightsColors(randomColors(4));
  };

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-black",
        className
      )}
      onClick={handleClick}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 block h-full w-full transition-opacity duration-500",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        style={{ touchAction: "none" }}
      />

      {/* Content overlay allows pointer events to pass through to the canvas */}
      <div className="pointer-events-none relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}

export default TubesBackground;
