import { Reveal } from "@/components/animations/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-content px-[8vw] py-[10vh]">
      <Reveal className="max-w-prose">
        <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-moss">
          Selected Work
        </div>
        <h2 className="text-[clamp(32px,4.2vw,52px)]">Featured projects</h2>
      </Reveal>

      <div>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
