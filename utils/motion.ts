import type { Variants } from "framer-motion";

/**
 * Shared animation variants. Keeping these centralized means every section
 * reveals with the same timing/easing instead of each component inventing
 * its own — consistent motion is part of the frozen design language.
 */

export const EASE_PREMIUM = [0.16, 0.8, 0.24, 1] as const;

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE_PREMIUM },
  },
};

/** Wrap a list of children with this to stagger their entrance. */
export const staggerContainer = (staggerChildren = 0.08): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren },
  },
});

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_PREMIUM } },
};
