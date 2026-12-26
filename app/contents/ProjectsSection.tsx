import { Section } from "../components/Section";
import { ProjectMark } from "../components/ProjectMark";
import { projects } from "../constants/projects";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const ProjectsSection = () => (
  <Section
    id="projects"
    title="Selected projects"
    eyebrow="Work with measurable impact"
  >
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map(project => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          className="group flex h-full flex-col rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <div className="flex items-center gap-4">
            <ProjectMark project={project} />
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-semibold leading-snug tracking-tight text-brand">
                {project.highlight} <span className="text-neutral-100">{project.highlightContext}</span> <span className="text-neutral-400">· {project.company}</span>
              </h3>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">{project.achievement}</p>
          <div className="mt-auto pt-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-white/10 pt-4">
            <p className="text-xs leading-relaxed text-neutral-400">{project.stack.slice(0, 3).join(" · ")}</p>
            <span className="text-sm font-medium text-brand">View case study <span aria-hidden="true">↗</span></span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </Section>
);
