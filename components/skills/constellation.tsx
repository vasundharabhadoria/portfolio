"use client";

import { skillCategories } from "@/data/skills";
import { useConstellationHighlight } from "@/hooks/use-constellation-highlight";
import { ConstellationNode } from "@/components/skills/constellation-node";
import { ConstellationLines } from "@/components/skills/constellation-lines";

/**
 * The interactive replacement for "boring skill cards": hovering (or
 * focusing, via keyboard) a category lights up its connections and reveals
 * its stack in the detail line below.
 */
export function Constellation() {
  const { hoveredId, setHoveredId } = useConstellationHighlight();
  const hoveredCategory = skillCategories.find((c) => c.id === hoveredId);

  return (
    <div>
      <div className="relative h-[420px] w-full sm:h-[520px]">
        <ConstellationLines hoveredId={hoveredId} />
        {skillCategories.map((category) => (
          <ConstellationNode
            key={category.id}
            category={category}
            active={hoveredId === category.id}
            onHover={setHoveredId}
          />
        ))}
      </div>

      <p
        id="skill-detail"
        aria-live="polite"
        className="mt-5 min-h-[24px] text-center text-sm text-text-secondary"
      >
        {hoveredCategory ? hoveredCategory.items.join("  ·  ") : "\u00A0"}
      </p>
    </div>
  );
}
