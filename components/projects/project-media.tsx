/**
 * The parallax layer is deliberately larger than its container
 * (inset -10%) so the GSAP-driven vertical drift never reveals empty
 * edges as it moves.
 */
"use client";

import Image from "next/image";
import { useParallax } from "@/hooks/use-parallax";

interface ProjectMediaProps {
  image: string;
  title: string;
}

export function ProjectMedia({
  image,
  title,
}: ProjectMediaProps) {
  const parallaxRef = useParallax<HTMLDivElement>(50);

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface">
      <div
        ref={parallaxRef}
        className="absolute inset-[-5%]"
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}