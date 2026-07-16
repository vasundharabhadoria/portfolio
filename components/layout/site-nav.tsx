"use client";

import { siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { cn } from "@/lib/utils";
import { NavLink } from "@/components/layout/nav-link";

const NAV_TARGETS = siteConfig.nav.map((item) => item.target);

export function SiteNav() {
  const visible = useScrolledPast(0.5);
  const activeId = useActiveSection(NAV_TARGETS);

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed left-0 right-0 top-0 z-50 flex justify-center px-4 py-5",
        "transition-all duration-500 ease-premium",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
      )}
    >
      <ul
        className={cn(
          "no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-border p-2 backdrop-blur-xl",
          // Arbitrary rgba matching --bg-secondary at 55%: Tailwind can't
          // apply opacity modifiers to colors sourced from CSS custom
          // properties, so the glass background is spelled out directly.
          "bg-[rgba(20,23,19,0.55)]"
        )}
      >
        {siteConfig.nav.map((item) => (
          <li key={item.target} className="shrink-0">
            <NavLink target={item.target} label={item.label} active={activeId === item.target} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
