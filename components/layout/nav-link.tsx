"use client";

import { cn } from "@/lib/utils";
import { useLenisRef } from "@/components/layout/smooth-scroll-provider";

interface NavLinkProps {
  target: string;
  label: string;
  active: boolean;
}

/**
 * A single nav item. Scrolling is delegated to Lenis when available (so
 * clicking a link feels identical to the wheel-driven smooth scroll)
 * falling back to native smooth scrollIntoView if Lenis isn't ready yet
 * (e.g. reduced-motion users, where useLenis intentionally skips setup).
 */
export function NavLink({ target, label, active }: NavLinkProps) {
  const lenisRef = useLenisRef();

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const el = document.getElementById(target);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <a
      href={`#${target}`}
      onClick={handleClick}
      aria-current={active ? "true" : undefined}
      className={cn(
        "whitespace-nowrap rounded-full px-3 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-300 sm:px-4",
        active ? "bg-white/[0.06] text-text" : "text-text-secondary hover:text-text"
      )}
    >
      {label}
    </a>
  );
}
