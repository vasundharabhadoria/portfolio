import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "analysis",
    category: "DATA ANALYTICS",
    title: "Customer Shopping Behavior Analysis",
    description:
      "Performed exploratory data analysis on retail customer shopping data using Python, SQL, and Power BI to identify customer behavior, sales trends, and business insights.",
    tags: [
      "Python",
      "SQL",
      "Power BI",
      "Pandas",
      "NumPy",
    ],
    challenge:
      "Designed interactive Power BI dashboards and SQL queries to transform raw customer data into meaningful business insights.",
    image: "/images/analysis.png",
    githubUrl: "https://github.com/vasundharabhadoria/customer-shopping-behavior-analysis",
  },

  {
    id: "vibescape",
    category: "FULL-STACK APPLICATION",
    title: "VibeScape",
    description:
      "A location-based platform that helps users discover places based on mood and preferences. Built with modern web technologies, interactive maps, and a PostgreSQL-backed data layer to deliver personalized recommendations.",
    tags: [
      "React.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "OpenStreetMap",
    ],
    challenge:
      "Designed an efficient data synchronization pipeline to schedule PostgreSQL upserts from OpenStreetMap data, ensuring new locations were inserted while existing records were updated without duplication. Optimized batch processing to keep the database current while minimizing unnecessary writes and maintaining data consistency.",
    image: "/images/vibescape.png",
    githubUrl: "https://github.com/vanssssssss/Vibescape",
  },
];