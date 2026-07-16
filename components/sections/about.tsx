import Image from "next/image";
import { MapPin, Code2, Bot, Coffee, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { aboutLede, interests, profileCard } from "@/data/about-content";
import { cn } from "@/lib/utils";

// Icons matched by index to profileCard.highlights — keeps the icon
// language consistent with the rest of the site (Lucide everywhere,
// no emoji) instead of relying on OS-default emoji glyphs.
const HIGHLIGHT_ICONS: LucideIcon[] = [Code2, Bot, Coffee];

export function About() {
  return (
    <section
      id="about"
      aria-label="About"
      className="mx-auto w-full max-w-content px-[8vw] py-[10vh]"
    >
      <div className="grid gap-16 md:grid-cols-[1.5fr_1fr] md:gap-24 items-start">
        {/* Text column — order-2 on mobile so the photo/name card (who you
            are) appears before the lede paragraph when stacked. */}
        <Reveal className="order-2 md:order-1">
          <div>
            <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-moss">
              About
            </div>

            <p className="font-display text-[clamp(22px,2.6vw,32px)] font-medium leading-snug text-text">
              {aboutLede.prefix}
              <span className="bg-gradient-to-r from-sage to-moss bg-clip-text text-transparent">
                {aboutLede.emphasis}
              </span>
              {aboutLede.suffix}
            </p>

            <ul className="mt-12">
              {interests.map((item, index) => (
                <li
                  key={item.label}
                  className={cn(
                    "flex items-center justify-between border-t border-border py-5 text-[15px] text-text-secondary",
                    index === interests.length - 1 && "border-b"
                  )}
                >
                  <span className="font-medium text-text">{item.label}</span>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Photo + name card — order-1 on mobile, order-2 (right column) on desktop. */}
        <Reveal delay={0.15} className="order-1 md:order-2">
          <div className="flex flex-col items-center md:items-end">
            <div className="relative">
              {/* Literal rgba, not a Tailwind opacity modifier: Tailwind
                  can't apply /opacity to colors sourced from this theme's
                  plain CSS-variable tokens, so `from-sage/30` would
                  silently render at full opacity instead of a soft glow. */}
              <div
                className="absolute inset-0 rounded-full blur-3xl"
                style={{
                  background:
                    "linear-gradient(to bottom right, rgba(156,175,136,0.3), rgba(138,154,107,0.3))",
                }}
              />

              <Image
                src="/images/profile.jpg"
                alt={profileCard.photoAlt}
                width={260}
                height={260}
                className="relative rounded-full border border-border object-cover"
                priority
              />
            </div>

            <div
              className="mt-8 w-full max-w-xs rounded-3xl border border-border p-6 backdrop-blur"
              style={{ background: "rgba(29,33,28,0.4)" }}
            >
              <h3 className="text-xl font-semibold text-text">{profileCard.name}</h3>
              <p className="mt-1 text-text-secondary">{profileCard.title}</p>

              <div className="mt-6 space-y-3 text-sm text-text-secondary">
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  {profileCard.location}
                </p>
                {profileCard.highlights.map((highlight, index) => {
                  const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length]!;
                  return (
                    <p key={highlight} className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                      {highlight}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
