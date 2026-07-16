"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_PREMIUM } from "@/utils/motion";

interface RotatingWordProps {
  words: string[];
  intervalMs?: number;
}

/**
 * Cycles through `words`, cross-fading between each. Used for the hero's
 * "Currently building / [rotating word]" line. Each word is gradient-filled
 * (moss -> clay) to read as the accent line without needing a button.
 */
export function RotatingWord({ words, intervalMs = 2600 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [words.length, intervalMs]);

  const current = words[index] ?? words[0] ?? "";

  return (
    <span className="inline-block">
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: EASE_PREMIUM }}
          className="inline-block bg-gradient-to-r from-moss to-clay bg-clip-text text-transparent"
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
