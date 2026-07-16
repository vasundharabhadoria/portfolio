/**
 * Global, cross-cutting types. Domain-specific types (Project, Skill,
 * TimelineEntry, etc.) live closer to their data in later phases, but
 * site-wide shapes used by layout/navigation live here.
 */

export interface NavItem {
  /** Section id the link scrolls to, e.g. "about" (matches an element id). */
  target: string;
  /** Visible label in the navigation. */
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Lucide icon name, resolved in components/layout/social-links.tsx */
  icon: "github" | "linkedin" | "mail" | "file-text";
}

export interface SiteConfig {
  name: string;
  role: string;
  description: string;
  url: string;
  nav: NavItem[];
  social: SocialLink[];
}

/** A single "Reading / Writing / Learning / Building" row in the About section. */
export interface InterestItem {
  label: string;
  value: string;
}

/** The photo + name card in the About section. */
export interface ProfileCard {
  name: string;
  title: string;
  location: string;
  highlights: string[];
  photoAlt: string;
}

/** One entry in the Journey timeline. */
export interface TimelineEntry {
  years: string;
  title: string;
  description: string;
}

/**
 * One node in the Skills constellation. x/y are percentages (0-100) of the
 * constellation's bounding box, matching how the original design positioned
 * nodes with CSS `left`/`top` percentages.
 */
export interface SkillCategory {
  id: string;
  label: string;
  x: number;
  y: number;
  items: string[];
}

/** A cross-link drawn between two SkillCategory ids (in addition to every
 * category's implicit line back to the central hub). */
export interface SkillConnection {
  a: string;
  b: string;
}

/** One entry in the Featured Projects section. */
export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  challenge: string;
  image: string;
  githubUrl: string; 
}

/** One topic in the "Currently Learning" list — a status tag, not a
 * published article, so it never pretends to link somewhere real. */
export interface LearningTopic {
  title: string;
  status: string;
}



