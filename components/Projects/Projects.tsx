import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 md:py-36">
      <div className="mx-auto w-[92%] max-w-6xl">
        <div className="eyebrow mb-4">Selected Work</div>
        <Reveal>
          <h2 className="mb-4 font-display text-h2 font-bold tracking-tight">
            Featured Projects
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="max-w-xl leading-relaxed text-muted">
            A few builds I&apos;m proud to put my name on.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-7">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <ProjectCard project={project} reversed={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
