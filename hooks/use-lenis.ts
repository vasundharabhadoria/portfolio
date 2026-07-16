"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Owns the Lenis smooth-scroll instance's lifecycle: create on mount, drive
 * it with requestAnimationFrame, destroy on unmount. Returns a ref (not
 * state) because consumers only need the instance inside event handlers
 * (e.g. nav click -> scrollTo) — a ref avoids re-rendering the whole tree
 * on every scroll tick.
 */
export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Respect the user's motion preference: skip custom easing entirely
      // and let the browser's native (instant) scrolling take over.
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
