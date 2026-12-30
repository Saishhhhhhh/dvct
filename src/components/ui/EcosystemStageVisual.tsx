"use client";

import React from "react";

export interface NodeBox {
  cx: number;
  cy: number;
  left: number;
  right: number;
  top: number;
}

interface EcosystemStageVisualProps {
  groupId: string;
  stageWidth: number;
  stageHeight: number;
  hubBottom: { x: number; y: number } | null;
  nodes: (NodeBox | null)[];
  hoveredIndex: number | null;
  columns: number;
}

function buildRoundedPath(
  pts: Array<{ x: number; y: number }>,
  radius = 12
): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const next = pts[i + 1];

    const dx1 = curr.x - prev.x;
    const dy1 = curr.y - prev.y;
    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;

    const len1 = Math.hypot(dx1, dy1);
    const len2 = Math.hypot(dx2, dy2);
    if (len1 < 0.5 || len2 < 0.5) continue;

    const r = Math.min(radius, len1 / 2, len2 / 2);
    const p1x = curr.x - (dx1 / len1) * r;
    const p1y = curr.y - (dy1 / len1) * r;
    const p2x = curr.x + (dx2 / len2) * r;
    const p2y = curr.y + (dy2 / len2) * r;

    d += ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)}`;
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
  }

  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/**
 * Architectural SVG connection graph that links the active category hub
 * directly to each technology node in the grid, with live hover highlighting
 * and animated data-pulse packets along the exact connection paths.
 */
export function EcosystemStageVisual({
  groupId,
  stageWidth,
  stageHeight,
  hubBottom,
  nodes,
  hoveredIndex,
  columns,
}: EcosystemStageVisualProps) {
  if (!hubBottom || stageWidth === 0 || stageHeight === 0) {
    return null;
  }

  const hx = hubBottom.x;
  const hy = hubBottom.y;
  const busY = hy + 22;

  // Compute gutter X coordinates from row 0 / row 1 nodes when available
  const col0Node = nodes[3] ?? nodes[0];
  const col1Node = nodes[4] ?? nodes[1];
  const col2Node = nodes[5] ?? nodes[2];

  const leftGutterX = col0Node ? Math.max(18, col0Node.left - 24) : 24;
  const gap1X =
    col0Node && col1Node
      ? (col0Node.right + col1Node.left) / 2
      : stageWidth * 0.35;
  const rightGutterX = col2Node
    ? Math.min(stageWidth - 18, col2Node.right + 24)
    : stageWidth - 24;

  const paths = nodes.map((node, idx) => {
    if (!node) return null;
    const row = Math.floor(idx / columns);
    const col = idx % columns;

    let pts: Array<{ x: number; y: number }>;
    let endPt: { x: number; y: number };

    if (row === 0) {
      endPt = { x: node.cx, y: node.top };
      pts = [
        { x: hx, y: hy },
        { x: hx, y: busY },
        { x: node.cx, y: busY },
        endPt,
      ];
    } else if (columns === 3) {
      if (col === 0) {
        endPt = { x: node.left, y: node.cy };
        pts = [
          { x: hx, y: hy },
          { x: hx, y: busY },
          { x: leftGutterX, y: busY },
          { x: leftGutterX, y: node.cy },
          endPt,
        ];
      } else if (col === 1) {
        endPt = { x: node.left, y: node.cy };
        pts = [
          { x: hx, y: hy },
          { x: hx, y: busY },
          { x: gap1X, y: busY },
          { x: gap1X, y: node.cy },
          endPt,
        ];
      } else {
        endPt = { x: node.right, y: node.cy };
        pts = [
          { x: hx, y: hy },
          { x: hx, y: busY },
          { x: rightGutterX, y: busY },
          { x: rightGutterX, y: node.cy },
          endPt,
        ];
      }
    } else {
      // 2-column mobile/tablet layout: route along left & right outer rails
      if (col === 0) {
        endPt = { x: node.left, y: node.cy };
        pts = [
          { x: hx, y: hy },
          { x: hx, y: busY },
          { x: leftGutterX, y: busY },
          { x: leftGutterX, y: node.cy },
          endPt,
        ];
      } else {
        endPt = { x: node.right, y: node.cy };
        pts = [
          { x: hx, y: hy },
          { x: hx, y: busY },
          { x: rightGutterX, y: busY },
          { x: rightGutterX, y: node.cy },
          endPt,
        ];
      }
    }

    return {
      idx,
      d: buildRoundedPath(pts, 12),
      endPt,
    };
  });

  const hasHover = hoveredIndex !== null;

  return (
    <svg
      viewBox={`0 0 ${stageWidth} ${stageHeight}`}
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    >
      {/* Subtle base grid dots */}
      <defs>
        <pattern
          id={`eco-dots-${groupId}`}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.5" cy="1.5" r="1" fill="#E4E4E7" opacity="0.6" />
        </pattern>
      </defs>
      <rect
        width={stageWidth}
        height={stageHeight}
        fill={`url(#eco-dots-${groupId})`}
      />

      {/* Base connection traces from Category Hub -> every Tech Node */}
      {paths.map((item) => {
        if (!item) return null;
        const isActive = hoveredIndex === item.idx;
        const strokeColor = isActive
          ? "#E03131"
          : hasHover
            ? "#E4E4E7"
            : "#D4D4D8";
        const strokeWidth = isActive ? 2 : 1.25;
        const opacity = isActive ? 1 : hasHover ? 0.45 : 0.9;

        return (
          <g key={`${groupId}-trace-${item.idx}`}>
            <path
              d={item.d}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={opacity}
              style={{
                transition: "stroke 180ms ease, opacity 180ms ease, stroke-width 180ms ease",
              }}
            />
            {/* Terminal connection dot at each technology node */}
            <circle
              cx={item.endPt.x}
              cy={item.endPt.y}
              r={isActive ? 4 : 2.8}
              fill={isActive ? "#E03131" : "#FFFFFF"}
              stroke={isActive ? "#E03131" : "#A1A1AA"}
              strokeWidth={1.5}
              opacity={hasHover && !isActive ? 0.35 : 1}
              style={{ transition: "all 180ms ease" }}
            />
          </g>
        );
      })}

      {/* Animated signal pulses flowing from Category Hub -> Tech Nodes */}
      {paths.map((item) => {
        if (!item) return null;
        const isActive = hoveredIndex === item.idx;
        // When hovering a specific node, only animate that node's active red pulse
        if (hasHover && !isActive) return null;

        return (
          <circle
            key={`${groupId}-pulse-${item.idx}`}
            r={isActive ? 3.8 : 2.4}
            fill="#E03131"
            opacity={isActive ? 1 : 0.72}
          >
            <animateMotion
              dur={isActive ? "1.35s" : `${2.4 + (item.idx % 3) * 0.45}s`}
              begin={isActive ? "0s" : `${(item.idx * 0.28).toFixed(2)}s`}
              repeatCount="indefinite"
              path={item.d}
            />
          </circle>
        );
      })}

      {/* Hub anchor port */}
      <circle
        cx={hx}
        cy={hy}
        r={4.5}
        fill="#E03131"
        stroke="#FFFFFF"
        strokeWidth={2}
      />
    </svg>
  );
}
