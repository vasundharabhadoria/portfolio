"use client";

import Link from "next/link";
import { useState } from "react";
import { SocialIcon } from "@/components/ui/social-icon";
import type { SocialLink } from "@/types";

interface ContactLinkProps {
  link: SocialLink;
}

const SHARED_CLASSES =
  "inline-flex items-center gap-2 rounded-full border border-border bg-[rgba(29,33,28,0.4)] px-6 py-4 text-sm font-medium text-text transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-moss hover:bg-[rgba(122,132,80,0.08)]";

/**
 * "No bright buttons. Use subtle outlines. Hover transitions should change
 * from charcoal to muted olive" — this is that rule, as a reusable
 * component instead of one-off classes on each link.
 */
export function ContactLink({ link }: ContactLinkProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const isEmail = link.href.startsWith("mailto:");
  // Anything that isn't a same-site route (external http(s) links, or a
  // local file like /resume.pdf meant to be viewed, not navigated to) opens
  // in a new tab so visitors never lose their place on the page.
  const opensNewTab = link.href.startsWith("http") || /\.[a-z0-9]+$/i.test(link.href);

  async function handleCopy() {
    const email = link.href.replace("mailto:", "");

    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      // Clipboard API can be unavailable (older browsers, non-secure
      // context) or blocked by permissions — fall back to just opening
      // the user's mail client instead of leaving the button inert.
      setCopyFailed(true);
      window.location.href = link.href;
    }

    setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2000);
  }

  if (isEmail) {
    return (
      <button type="button" onClick={handleCopy} className={SHARED_CLASSES}>
        <SocialIcon icon={link.icon} className="h-4 w-4" />
        <span aria-live="polite">{copied ? "Copied!" : copyFailed ? "Opening email…" : "Email"}</span>
      </button>
    );
  }

  return (
    <Link
      href={link.href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      className={SHARED_CLASSES}
    >
      <SocialIcon icon={link.icon} className="h-4 w-4" />
      {link.label}
    </Link>
  );
}
