import { Reveal } from "@/components/animations/reveal";
import { learningTopics } from "@/data/learning";
import { cn } from "@/lib/utils";

/**
 * Was "Writing & Learning" with clickable-looking entries that all pointed
 * to href="#" and shared a fake "Currently Learning" date — that read as
 * dead links to nonexistent articles. This is the honest version: a plain
 * (non-link) status list of what's actually being worked on right now.
 */
export function Learning() {
  return (
    <section id="learning" className="mx-auto w-full max-w-content px-[8vw] py-[10vh]">
      <Reveal className="mb-16 max-w-prose">
        <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-moss">
          Currently Learning
        </div>
        <h2 className="text-[clamp(32px,4.2vw,52px)]">What I&apos;m exploring right now</h2>
      </Reveal>

      <div>
        {learningTopics.map((topic, index) => (
          <Reveal key={topic.title} delay={index * 0.06}>
            <div
              className={cn(
                "flex items-baseline justify-between gap-6 border-t border-border py-6",
                index === learningTopics.length - 1 && "border-b"
              )}
            >
              <span className="text-lg font-medium text-text">{topic.title}</span>
              <span className="shrink-0 text-[13px] text-text-secondary">{topic.status}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
