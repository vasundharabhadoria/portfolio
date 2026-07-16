"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Registering a plugin twice is harmless in GSAP, but centralizing it here
 * means every consumer imports the same already-registered instance instead
 * of each component re-registering its own copy.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
