"use client";

import { motion, type Variants } from "framer-motion";
import { fadeInUp } from "@/utils/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
}

/**
 * Wraps children in a scroll-triggered reveal (blur -> sharp, translate,
 * fade). Centralizing this means every section animates in with identical
 * timing/easing — consistent motion is part of the frozen design language,
 * the same way the color palette is.
 */
export function Reveal({ children, className, delay = 0, variants = fadeInUp }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
