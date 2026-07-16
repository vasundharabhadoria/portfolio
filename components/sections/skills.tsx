import dynamic from "next/dynamic";
import { Reveal } from "@/components/animations/reveal";

// Code-split: the constellation's SVG/hover logic ships as its own chunk
// rather than inflating the main route bundle every visitor downloads.
const Constellation = dynamic(() =>
  import("@/components/skills/constellation").then((mod) => mod.Constellation)
);

export function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-screen flex-col items-center justify-center px-[8vw] py-[10vh]"
    >
      <div className="w-full max-w-content">
        <Reveal className="mb-20 max-w-prose">
          <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-moss">
            Skills
          </div>
          <h2 className="text-[clamp(32px,4.2vw,52px)]">Technologies I&apos;m familiar with</h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-text-secondary">
            A collection of the languages, frameworks, databases, and tools I use to
            build modern web applications. Hover (or tap) a node to see it light up
            its neighbors.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Constellation />
        </Reveal>
      </div>
    </section>
  );
}
