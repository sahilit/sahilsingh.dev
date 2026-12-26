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
          className="group block rounded-2xl border border-white/10 bg-neutral-900 p-5 text-neutral-100 transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <div className="flex items-center gap-4">
            <ProjectMark project={project} />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-medium leading-snug text-neutral-300">
                {project.company} · {project.cardTitle}
              </h3>
              <p className="mt-1 text-xl font-semibold leading-snug tracking-tight text-brand">
                {project.highlight} <span className="text-neutral-100">{project.highlightContext}</span>
              </p>
            </div>
            <ArrowUpRight size={20} className="text-neutral-400 group-hover:text-brand" aria-hidden="true" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-neutral-300">{project.achievement}</p>
        </Link>
      ))}
    </div>
  </Section>
);
