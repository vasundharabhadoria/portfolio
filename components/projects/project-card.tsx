import { Reveal } from "@/components/animations/reveal";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectMeta } from "@/components/projects/project-meta";
import { ProjectChallenge } from "@/components/projects/project-challenge";
import { ProjectLinks } from "@/components/projects/project-links";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/**
 * Odd-indexed projects flip to image-right/text-left via md:order, per the
 * frozen "alternate layouts" brief. Everything sits directly in the page
 * flow — no bounding card, background, or shadow around the pair.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const reversed = index % 2 === 1;

  return (
    <div className="grid min-h-[80vh] items-center gap-16 py-16 md:grid-cols-2 md:gap-20">
      <Reveal className={cn(reversed && "md:order-2")}>
        <ProjectMedia
            image={project.image}
            title={project.title}
        />
      </Reveal>

      <Reveal delay={0.1} className={cn(reversed && "md:order-1")}>
        <div className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em] text-sage">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </div>
        <h3 className="mb-4 text-[clamp(26px,3vw,38px)]">{project.title}</h3>
        <p className="mb-6 text-[15px] leading-relaxed text-text-secondary">
          {project.description}
        </p>
        <ProjectMeta tags={project.tags} />
        <ProjectChallenge label="Challenge" description={project.challenge} />
        <ProjectLinks githubUrl={project.githubUrl} />
      </Reveal>
    </div>
  );
}
