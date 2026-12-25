import Image from "next/image";

export interface ExperienceStep {
  id: string;
  logo: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  status?: { text: string; tone: "positive" | "accent" };
  stack: string[];
  description: string[];
}

export const ExperienceCard = ({
  logo,
  company,
  role,
  period,
  location,
  status,
  stack,
  description,
}: Omit<ExperienceStep, "id">) => (
  <article className="space-y-6 font-sans text-neutral-100 sm:space-y-7">
    <div className="flex items-center gap-4 sm:gap-5">
      <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-neutral-900 sm:size-14">
        <Image src={logo} alt="" width={64} height={64} className="size-full object-cover" />
      </div>
      <div>
        <p className="text-sm font-normal text-neutral-400 sm:text-base">{company}</p>
        <h3 className="text-xl font-medium leading-tight tracking-tight text-neutral-100 sm:text-2xl">
          {role}
        </h3>
      </div>
    </div>

    <div className="space-y-5 sm:space-y-6">
      <p className="flex items-start gap-3 text-sm font-normal text-neutral-300 sm:text-base">
        <span className="w-6 shrink-0 text-center" aria-hidden="true">📅</span>
        <span>
          {period}
          {location && <span className="block text-neutral-400">{location}</span>}
          {status && <span className="ml-2 text-neutral-400">{status.text}</span>}
        </span>
      </p>

      <div className="flex items-start gap-3">
        <span className="w-6 shrink-0 text-center text-lg" aria-hidden="true">🏅</span>
        <ul aria-label="Stack" className="flex flex-wrap gap-2">
          {stack.map(tech => (
            <li key={tech} className="rounded-full bg-neutral-800 px-3 py-1 text-xs font-normal text-neutral-300 sm:text-sm">
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <ul className="list-disc space-y-2 pl-6 text-sm font-normal leading-relaxed text-neutral-300 marker:text-neutral-500 sm:pl-9 sm:text-base">
        {description.map((point, index) => (
          <li key={index} className="pl-1">
            {point.split(/(\*\*.*?\*\*)/g).map((part, partIndex) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={partIndex} className="font-semibold text-neutral-100">{part.slice(2, -2)}</strong>
              ) : part
            )}
          </li>
        ))}
      </ul>
    </div>
  </article>
);
