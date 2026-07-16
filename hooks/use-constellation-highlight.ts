"use client";

import { useState } from "react";

/**
 * Tracks which category id is currently hovered/focused in the skills
 * constellation. Kept separate from the rendering components so the
 * "what's highlighted" logic can be unit-reasoned about independently of
 * the SVG/DOM that displays it.
 */
export function useConstellationHighlight() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return { hoveredId, setHoveredId };
}
