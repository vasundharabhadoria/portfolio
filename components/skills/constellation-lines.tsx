"use client";

import { skillCategories, skillCrossConnections, CONSTELLATION_HUB } from "@/data/skills";
import { cn } from "@/lib/utils";

interface ConstellationLinesProps {
  hoveredId: string | null;
}

const VIEWBOX_WIDTH = 1000;
const VIEWBOX_HEIGHT = 520;

function toSvgX(percent: number) {
  return (percent / 100) * VIEWBOX_WIDTH;
}
function toSvgY(percent: number) {
  return (percent / 100) * VIEWBOX_HEIGHT;
}

export function ConstellationLines({ hoveredId }: ConstellationLinesProps) {
  return (
    <svg
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Every category has an implicit spoke back to the central hub. */}
      {skillCategories.map((category) => {
        const active = hoveredId === category.id;
        return (
          <line
            key={`hub-${category.id}`}
            x1={toSvgX(CONSTELLATION_HUB.x)}
            y1={toSvgY(CONSTELLATION_HUB.y)}
            x2={toSvgX(category.x)}
            y2={toSvgY(category.y)}
            strokeWidth={active ? 1.4 : 1}
            className={cn("transition-all duration-300", active ? "stroke-moss" : "stroke-border")}
          />
        );
      })}

      {/* A handful of extra cross-links so the graph reads as a network,
          not just a wheel-and-spokes pattern. */}
      {skillCrossConnections.map((connection) => {
        const a = skillCategories.find((c) => c.id === connection.a);
        const b = skillCategories.find((c) => c.id === connection.b);
        if (!a || !b) return null;
        const active = hoveredId === connection.a || hoveredId === connection.b;
        return (
          <line
            key={`${connection.a}-${connection.b}`}
            x1={toSvgX(a.x)}
            y1={toSvgY(a.y)}
            x2={toSvgX(b.x)}
            y2={toSvgY(b.y)}
            strokeWidth={active ? 1.4 : 1}
            className={cn("transition-all duration-300", active ? "stroke-moss" : "stroke-border")}
          />
        );
      })}
    </svg>
  );
}
