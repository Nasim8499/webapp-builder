import React from "react";

// Lightweight SVG sparkline so the console needs no charting dependency.
// The viewBox is stretched to the container; strokes keep a constant width.
export default function Sparkline({ data = [], color = "blue.400", height = 64, max, showArea = true }) {
  const values = data.length ? data : [0];
  const peak = max ?? Math.max(...values, 1);
  const step = 100 / Math.max(values.length - 1, 1);
  const points = values.map((value, index) => [index * step, 40 - (value / peak) * 36]);
  const line = points.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `0,40 ${line} 100,40`;
  const stroke = `var(--chakra-colors-${color.replace(".", "-")})`;

  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height={height} role="img" aria-hidden="true">
      {showArea && <polygon points={area} fill={stroke} opacity={0.14} />}
      <polyline points={line} fill="none" stroke={stroke} strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
