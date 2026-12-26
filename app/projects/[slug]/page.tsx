import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { ProjectMark } from "../../components/ProjectMark";
import { getProject, projects } from "../../constants/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

function highlightText(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-neutral-100">{part.slice(2, -2)}</strong>
    ) : part
  );
}

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Project not found | Sahil Singh" };
  const title = `${project.company}: ${project.cardTitle} | Sahil Singh`;
  const url = `/projects/${project.slug}`;
  const image = `/social/${project.slug}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Sahil Singh", title, description: project.description, url, images: [{ url: image, width: 1200, height: 630, alt: `${project.company}: ${project.cardTitle} case study by Sahil Singh` }] },
    twitter: { card: "summary_large_image", title, description: project.description, images: [image] },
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
            <h1 className="text-2xl font-medium tracking-tight sm:text-4xl">{project.name}</h1>
          </div>
          <dl className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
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
          <div className="mt-10 space-y-8 sm:pl-12">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-neutral-100">The challenge</h2>
              <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">{project.overview}</p>
            </section>
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-neutral-100">My approach</h2>
              <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-neutral-300 marker:text-brand sm:text-lg">
                {project.contributions.map(contribution => (
                  <li key={contribution} className="pl-1">{highlightText(contribution)}</li>
                ))}
              </ul>
            </section>
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-neutral-100">The outcome</h2>
              <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">{highlightText(project.outcome)}</p>
            </section>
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
