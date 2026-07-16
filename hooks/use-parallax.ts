"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Applies a subtle vertical parallax to the returned ref's element as it
 * scrolls through the viewport (scrubbed to scroll position, not just
 * triggered once). This is the one deliberate use of GSAP in the project —
 * "GSAP only where necessary" — because Framer Motion's whileInView is an
 * enter/exit primitive, not a scroll-scrubbed one, and a parallax needs the
 * latter. Used by ProjectMedia for the "smooth parallax" on project images.
 */
export function useParallax<T extends HTMLElement>(distance = 60) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -distance },
        {
          y: distance,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [distance]);

  return ref;
}
