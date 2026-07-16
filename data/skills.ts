import type { SkillCategory, SkillConnection } from "@/types";

/**
 * Node positions are percentages within the constellation's bounding box.
 * Every category also gets an implicit line back to CONSTELLATION_HUB —
 * skillCrossConnections adds a few extra links on top of that so the graph
 * doesn't read as a plain wheel-and-spokes.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    x: 18,
    y: 18,
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "C++",
    ],
  },

  {
    id: "frontend",
    label: "Frontend",
    x: 78,
    y: 14,
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Leaflet",
    ],
  },

  {
    id: "backend",
    label: "Backend",
    x: 12,
    y: 62,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
    ],
  },

  {
    id: "ai",
    label: "AI",
    x: 50,
    y: 50,
    items: [
      "OpenAI API",
      "Node NLP Libraries",
      "Vector Embeddings",
      "Cosine similarity",
    ],
  },

  {
    id: "database",
    label: "Databases",
    x: 82,
    y: 64,
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
    ],
  },

  {
    id: "tools",
    label: "Tools",
    x: 50,
    y: 88,
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
    ],
  },
];

export const skillCrossConnections: SkillConnection[] = [
  { a: "languages", b: "frontend" },
  { a: "languages", b: "backend" },
  { a: "backend", b: "database" },
  { a: "frontend", b: "ai" },
  { a: "ai", b: "database" },
  { a: "database", b: "tools" },
];

export const CONSTELLATION_HUB = { x: 50, y: 50 };
