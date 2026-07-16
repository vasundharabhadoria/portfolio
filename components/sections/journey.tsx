import { Reveal } from "@/components/animations/reveal";
import { timeline } from "@/data/timeline";

export function Journey() {
  return (
    <section id="journey" className="mx-auto w-full max-w-[900px] px-[8vw] py-[10vh]">
      <Reveal className="mb-20 max-w-prose">
        <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-moss">
          Journey
        </div>
        <h2 className="text-[clamp(32px,4.2vw,52px)]">How I got here</h2>
      </Reveal>

      <div className="relative border-l border-border pl-8">
        {timeline.map((entry, index) => (
          <Reveal key={entry.title} delay={index * 0.08} className="relative pb-14 last:pb-0">
            <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-sage bg-bg" />
            <div className="mb-2 text-[13px] font-medium tracking-wide text-sage">
              {entry.years}
            </div>
            <h3 className="mb-2 text-[22px] font-semibold">{entry.title}</h3>
            <p className="max-w-[560px] text-[15px] leading-relaxed text-text-secondary">
              {entry.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
