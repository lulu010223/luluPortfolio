import Link from "next/link";
import type { Project } from "@/data/projects";
import { Badge } from "./Badge";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-lg border border-white/10 bg-white/[0.035] p-6 transition duration-200 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">{project.period}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">
            {project.title}
          </h3>
        </div>
        <span className="text-xl text-zinc-500 transition group-hover:translate-x-1 group-hover:text-white">
          →
        </span>
      </div>
      <p className="mb-5 flex-1 text-sm leading-6 text-zinc-400">
        {project.summary}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.techStack.slice(0, 5).map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </Link>
  );
}
