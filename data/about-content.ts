import type { InterestItem, ProfileCard } from "@/types";

/**
 * The About lede is split into three parts so the middle phrase can be
 * gradient-highlighted in the component, without the component needing to
 * know or parse the copy itself.
 */
export const aboutLede = {
  prefix: "I'm a ",
  emphasis: "Computer Science ",
  suffix:
    "undergraduate passionate about building scalable web applications and AI-powered tools. I enjoy solving complex backend problems while creating intuitive user experiences. Outside of coding, I'm always learning new technologies and building projects that challenge me.",
};

// Kept in sync with data/timeline.ts and data/skills.ts — these should read
// as one consistent story, not contradict the profile card next to them.
export const interests: InterestItem[] = [
  { label: "Building", value: "Full-stack apps, REST APIs, dashboards" },
  { label: "Learning", value: "AI-powered apps, OpenAI APIs, vector databases" },
  { label: "Analyzing", value: "Data with Python, SQL, and Power BI" },
  { label: "Tools", value: "React, Node.js, PostgreSQL" },
];

export const profileCard: ProfileCard = {
  name: "Vasundhara",
  title: "Final-Year Computer Science Student",
  location: "Mumbai, Maharashtra",
  highlights: ["Power BI · React · Node.js", "AI & Backend Engineering", "Always building something"],
  photoAlt: "Vasundhara",
};
