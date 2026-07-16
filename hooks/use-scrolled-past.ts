"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once the page has scrolled past `thresholdRatio` of the
 * viewport height. The nav uses this to stay invisible over the hero and
 * fade in only once the user starts scrolling, per the frozen design.
 */
export function useScrolledPast(thresholdRatio = 0.5): boolean {
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolledPast(window.scrollY > window.innerHeight * thresholdRatio);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [thresholdRatio]);

  return scrolledPast;
}
