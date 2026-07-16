"use client";

import { useRef } from "react";
import { useNeuralNetworkCanvas } from "@/hooks/use-neural-network-canvas";
import { useScrollOpacity } from "@/hooks/use-scroll-opacity";

/**
 * Renders the animated neural network / firefly canvas fixed behind all
 * content. Mounted once in the root layout — NOT per-section — so it reads
 * as one continuous living background rather than a hero decoration, per
 * the frozen design ("the animated network continues throughout the page").
 */
export function NeuralNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useNeuralNetworkCanvas(canvasRef);
  const opacity = useScrollOpacity(0.9, 0.12);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full transition-opacity duration-500 ease-premium"
      style={{ opacity }}
    />
  );
}
