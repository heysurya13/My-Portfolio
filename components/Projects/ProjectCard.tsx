import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ProjectCard({
  project,
  reversed,
}: {
  project: Project;
  reversed?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid min-h-[340px] grid-cols-1 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card to-card-2 md:grid-cols-2",
        reversed && "md:[direction:rtl]"
      )}
    >
      <div className="relative h-60 overflow-hidden md:h-auto" style={{ direction: "ltr" }}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/15 to-transparent" />
      </div>
      <div
        className="flex flex-col justify-center p-8 md:p-11"
        style={{ direction: "ltr" }}
      >
        <div className="mb-2.5 font-mono text-xs text-accent">{project.index}</div>
        <h3 className="mb-3 font-display text-3xl">{project.title}</h3>
        <p className="mb-5 leading-relaxed text-muted">{project.description}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3.5 py-1.5 font-mono text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-5">
          <a
            href={project.liveUrl}
            data-magnetic
            className="border-b border-accent pb-0.5 text-sm font-semibold"
          >
            Open Project →
          </a>
          <a href={project.githubUrl} data-magnetic className="text-sm font-semibold text-muted">
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
