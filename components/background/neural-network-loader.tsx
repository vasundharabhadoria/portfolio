"use client";

import dynamic from "next/dynamic";

/**
 * The canvas simulation has zero server-renderable content (it's
 * aria-hidden and entirely mouse/RAF driven), so there's no SEO or
 * first-paint cost to skipping SSR for it — only a smaller initial
 * server-rendered payload and a separate JS chunk the browser can fetch
 * in parallel with the rest of the page.
 */
const NeuralNetworkBackground = dynamic(
  () => import("@/components/background/neural-network").then((mod) => mod.NeuralNetworkBackground),
  { ssr: false }
);

export function NeuralNetworkLoader() {
  return <NeuralNetworkBackground />;
}
