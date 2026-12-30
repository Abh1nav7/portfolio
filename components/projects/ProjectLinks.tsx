import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links flex flex-wrap items-center gap-6">
      <a className="link" href={project.repo}><Github size={16}/> GitHub</a>
      {project.demo && <a className="link" href={project.demo}>Live demo <ArrowUpRight size={15}/></a>}
    </div>
  );
}
