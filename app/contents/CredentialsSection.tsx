import { ArrowUpRight, Award, Boxes, Braces, Code2, GraduationCap, Sparkles, Wrench } from "lucide-react";
import { Section } from "../components/Section";

const skillGroups = [
  { name: "Frontend", icon: Code2, skills: ["React", "React Native", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"] },
  { name: "AI-assisted development", icon: Sparkles, skills: ["AI workflows", "Reusable skills", "AI agents"] },
  { name: "State management", icon: Boxes, skills: ["Context API", "Zustand", "Redux"] },
  { name: "APIs and testing", icon: Braces, skills: ["GraphQL", "Apollo", "Jest", "Cypress"] },
  { name: "Tools", icon: Wrench, skills: ["Expo", "GitHub Actions", "Fastlane", "Sentry", "Mixpanel"] },
];

export const SkillsSection = () => (
    <Section id="skills" title="Technical skills" eyebrow="Tools and technologies" className="py-8 sm:py-12" contentClassName="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ name, icon: Icon, skills }, index) => (
          <article key={name} className={`rounded-2xl border border-white/10 bg-neutral-900 p-4 text-neutral-100 ${index === 0 ? "sm:col-span-2" : ""}`}>
            <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon size={17} aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold tracking-tight">{name}</h3>
            </div>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {skills.map(skill => (
                <li key={skill} className="rounded-lg border border-white/10 bg-black/25 px-2.5 py-1 text-sm text-neutral-200">{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
);

export const CredentialsSection = () => (
  <>
    <Section id="education" title="Education" eyebrow="Academic background" className="py-8 sm:py-12">
      <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-5">
        <GraduationCap className="shrink-0 text-brand" aria-hidden="true" />
        <div>
          <h3 className="text-xl font-semibold">Bachelor of Science in Information Technology</h3>
          <p className="mt-1 text-neutral-300">Sathaye College, Mumbai University</p>
          <p className="mt-1 text-sm text-neutral-400">2014 – 2017</p>
        </div>
      </div>
    </Section>
    <Section id="certifications" title="Certification" eyebrow="Professional credential" className="py-8 sm:py-12">
      <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-5">
        <Award className="shrink-0 text-brand" aria-hidden="true" />
        <div>
          <h3 className="text-xl font-semibold">Front-End Web Developer Nanodegree</h3>
          <p className="mt-1 text-neutral-300">Udacity · 2018</p>
          <a href="https://www.udacity.com/certificate/AJKDMHZR" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand">
            View certificate on Udacity <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  </>
);
