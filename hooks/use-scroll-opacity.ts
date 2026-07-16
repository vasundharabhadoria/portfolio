"use client";

import { useEffect, useState } from "react";

/**
 * Fades from opacity 1 down to `min` as the user scrolls through
 * `fadeDistanceRatio` * window.innerHeight pixels. Used to dim the neural
 * network from "hero centerpiece" to "quiet ambient layer" once scrolling
 * begins, per the frozen design ("opacity decreases after hero").
 */
export function useScrollOpacity(fadeDistanceRatio = 0.9, min = 0.12): number {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    function update() {
      const fadeDistance = window.innerHeight * fadeDistanceRatio;
      const ratio = 1 - window.scrollY / fadeDistance;
      setOpacity(Math.min(1, Math.max(min, ratio)));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [fadeDistanceRatio, min]);

  return opacity;
}
