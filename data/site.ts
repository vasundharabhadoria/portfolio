import type { SiteConfig } from "@/types";

/**
 * Edit this file to personalize the site: name, tagline, navigation items,
 * and social links. Everything here is consumed by layout and section
 * components — there should be no hardcoded personal info elsewhere.
 */
export const siteConfig: SiteConfig = {
  name: "Vasundhara",
  role: "Final-Year Computer Science Student",
  description:
    "I build modern web applications using React, Next.js, Node.js, and PostgreSQL, with a growing focus on AI-powered solutions. I enjoy turning ideas into reliable, user-friendly software.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  nav: [
    { target: "hero", label: "Home" },
    { target: "about", label: "About" },
    { target: "journey", label: "Journey" },
    { target: "skills", label: "Skills" },
    { target: "projects", label: "Work" },
    { target: "learning", label: "Learning" },
    { target: "contact", label: "Contact" },
  ],
  social: [
    { label: "Email", href: "mailto:vasu.281105@gmail.com", icon: "mail" },
    { label: "GitHub", href: "https://github.com/vasundharabhadoria/", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vasundhara-6069822b0/", icon: "linkedin" },
    { label: "Resume", href: "/resume.pdf", icon: "file-text" },
  ],
};
