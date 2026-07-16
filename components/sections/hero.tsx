import { Reveal } from "@/components/animations/reveal";
import { RotatingWord } from "@/components/animations/rotating-word";
import { ScrollIndicator } from "@/components/layout/scroll-indicator";
import { heroContent } from "@/data/hero-content";
import { formatList } from "@/utils/format-list";

/**
 * Full-viewport hero. Deliberately NOT centered — an editorial, off-axis
 * layout with the content block resting near the bottom of the viewport.
 * No buttons, no "View Work" CTA: only the animated scroll indicator, per
 * the frozen design brief.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-end px-[8vw] pb-[14vh] pt-[12vh]"
    >
      <div className="max-w-[900px]">
        <Reveal>
          <p className="mb-6 text-[13px] font-medium uppercase tracking-[0.18em] text-sage">
            {heroContent.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="text-[clamp(40px,7vw,92px)]">
            {/* Decorative: the rotation is visual flair, not content a
                screen reader should re-announce on every word change. */}
            <span aria-hidden="true">
              {heroContent.headingLine1}
              <br />
              <RotatingWord words={heroContent.rotatingWords} />
            </span>
            {/* The actual accessible name for this heading — a stable
                sentence instead of one rotating word. */}
            <span className="sr-only">
              {heroContent.headingLine1} {formatList(heroContent.rotatingWords)}.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 max-w-[480px] text-[17px] leading-relaxed text-text-secondary">
            {heroContent.paragraph}
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.24} className="absolute bottom-[6vh] left-[8vw]">
        <ScrollIndicator />
      </Reveal>
    </section>
  );
}
