import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { ProjectMark } from "../../components/ProjectMark";
import { getProject, projects } from "../../constants/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Project not found | Sahil Singh" };
  const title = `${project.name} | Sahil Singh`;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Sahil Singh", title, description: project.description, url, images: [{ url: "/sahil-profile.png", width: 600, height: 549, alt: "Sahil Singh" }] },
    twitter: { card: "summary", title, description: project.description, images: ["/sahil-profile.png"] },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const nextProject = projects[(projects.findIndex(item => item.slug === project.slug) + 1) % projects.length];

  return (
    <div id="top" className="project-surface min-h-screen text-neutral-100">
      <Header introComplete homeHref="/#top" />
      <main className="mx-auto w-full max-w-[1024px] px-4 pb-28 pt-28 sm:px-6 lg:px-8">
        <Link href="/#projects" className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand">
          <ArrowLeft size={16} aria-hidden="true" /> Selected projects
        </Link>
        <article>
          <div className="flex items-center gap-4 sm:gap-5">
            <ProjectMark project={project} />
            <div>
              <p className="text-base text-neutral-400 sm:text-xl">{project.name}</p>
              <h1 className="mt-1 text-2xl font-medium tracking-tight sm:text-4xl">{project.role}</h1>
            </div>
          </div>
          <dl className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
            <div className="flex items-start gap-4">
              <dt className="w-8 shrink-0 text-center text-xl" aria-label="Period">📅</dt>
              <dd className="text-base text-neutral-300 sm:text-xl">{project.period} <span className="text-neutral-400">{project.duration}</span></dd>
            </div>
            <div className="flex items-start gap-4">
              <dt className="w-8 shrink-0 text-center text-xl" aria-label="Technologies">🏅</dt>
              <dd className="flex flex-wrap gap-2">
                {project.stack.map(item => (
                  <span key={item} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-neutral-300 sm:text-base">{item}</span>
                ))}
              </dd>
            </div>
            <div className="flex items-start gap-4">
              <dt className="w-8 shrink-0 text-center text-xl" aria-label="Highlight">📣</dt>
              <dd><span className="block text-2xl font-semibold tracking-tight text-brand sm:text-3xl">{project.highlight}</span><span className="mt-1 block text-sm text-neutral-400">{project.highlightContext}</span></dd>
            </div>
          </dl>
          <h2 className="mt-10 text-xl font-semibold text-brand sm:pl-12 sm:text-2xl">The work</h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-400 sm:pl-12 sm:text-xl sm:leading-relaxed">
            {project.description}
          </p>
          <div className="mt-10 sm:pl-12">
            <h2 className="text-xl font-semibold text-brand sm:text-2xl">My contribution</h2>
            <ul className="mt-5 space-y-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
              {project.contributions.map(contribution => (
                <li key={contribution} className="flex gap-3">
                  <span aria-hidden="true" className="text-brand">•</span>
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
        <div className="mt-16 border-t border-white/10 pt-6">
          <Link href={`/projects/${nextProject.slug}`} className="inline-flex items-center gap-2 text-brand hover:underline">
            Next project · {nextProject.name} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
