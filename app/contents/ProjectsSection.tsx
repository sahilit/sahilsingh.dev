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
          className="group block rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-6"
        >
          <div className="flex items-center gap-4">
            <ProjectMark project={project} />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-neutral-400">{project.role}</p>
              <h3 className="text-xl font-semibold">{project.name}</h3>
            </div>
            <ArrowUpRight size={20} className="text-neutral-400 group-hover:text-brand" aria-hidden="true" />
          </div>
          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{project.highlight}</p>
            <p className="mt-1 text-sm text-neutral-400">{project.highlightContext}</p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">{project.achievement}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.slice(0, 3).map(item => (
              <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300">{item}</span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  </Section>
);
