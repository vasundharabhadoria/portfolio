"use client";

import { cn } from "@/lib/utils";
import type { SkillCategory } from "@/types";

interface ConstellationNodeProps {
  category: SkillCategory;
  active: boolean;
  onHover: (id: string | null) => void;
}

/**
 * Rendered as a <button> (not a <div>) so the constellation is fully
 * keyboard-navigable: tabbing to a node and the mouse hovering it produce
 * the same highlighted state via onFocus/onBlur mirroring onMouseEnter/Leave.
 */
export function ConstellationNode({ category, active, onHover }: ConstellationNodeProps) {
  return (
    <button
      type="button"
      onMouseEnter={() => onHover(category.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(category.id)}
      onBlur={() => onHover(null)}
      style={{ left: `${category.x}%`, top: `${category.y}%` }}
      aria-describedby="skill-detail"
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-4 py-2.5",
        "text-sm font-semibold transition-all duration-300 ease-premium",
        active
          ? "scale-[1.08] border-sage bg-[rgba(156,175,136,0.10)] text-text"
          : "border-[rgba(164,106,75,0.4)] bg-[rgba(29,33,28,0.7)] text-text backdrop-blur-md"
      )}
    >
      {category.label}
    </button>
  );
}
