import classnames from "classnames"
import { type ComponentProps } from "react"
import Image from 'next/image'

const Badge = ({ className, ...props }: ComponentProps<"span">) => (
  <span
    data-slot="badge"
    className={classnames(
      "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent bg-secondary px-2 py-0.5 text-xs font-medium whitespace-nowrap text-secondary-foreground",
      className
    )}
    {...props}
  />
)

const ICONS = {
  calendar:
    "https://cdn.21st.dev/assets/mirror/5d/5d627b2be605614ee3610dd6ba4384f0d6c693cdfe19873ed6fd6993e3746594.png",
  medal:
    "https://cdn.21st.dev/assets/mirror/fd/fd10840332a419a46c1c4d97fc8c945cf4419bb737a191834dac9bbce21ffdd9.png",
  speaker:
    "https://cdn.21st.dev/assets/mirror/33/33f4db7d0eb7646a2d45cb72bf21a55db8a82965ca3e45fa7e2d83d888c7b607.png",
}

export interface ExperienceStep {
  id: string
  logo: string
  company: string
  role: string
  period: string
  status?: { text: string; tone: "positive" | "accent" }
  stack: string[]
  achievement: string
  description: string[]
}

export const ExperienceCard = ({
  logo,
  company,
  role,
  period,
  status,
  stack,
  achievement,
  description,
}: Omit<ExperienceStep, "id">) => {
  return (
    <div className="space-y-4">
      <div className="mb-2 flex gap-3 sm:items-center">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-muted-background sm:size-13.5">
          <Image
            src={logo}
            alt={`${company} logo`}
            width={36}
            height={36}
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-muted">{company}</p>
          <h3 className="text-lg font-bold sm:text-2xl">{role}</h3>
        </div>
      </div>

      <div className="space-y-3 text-sm sm:text-base">
        <p className="flex items-center gap-2">
          <img
            src={ICONS.calendar}
            alt=""
            aria-hidden="true"
            className="size-6"
          />
          <span>
            {period}
            {status && (
              <span
                className={classnames(
                  "ml-1 font-medium",
                  status.tone === "positive"
                    ? "text-primary"
                    : "text-muted"
                )}
              >
                {status.text}
              </span>
            )}
          </span>
        </p>

        <div className="flex gap-2 sm:items-center">
          <img src={ICONS.medal} alt="" aria-hidden="true" className="size-6" />
          <ul aria-label="Stack" className="flex flex-wrap items-center gap-2">
            {stack.map((tech) => (
              <li key={tech}>
                <Badge className="h-5.5 rounded-full font-semibold bg-muted-background text-[#fafafa]">
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <p className="flex items-start gap-2 font-medium">
          <img
            src={ICONS.speaker}
            alt=""
            aria-hidden="true"
            className="size-6"
          />
          <span className="text-base font-semibold">{achievement}</span>
        </p>
      </div>

      <ul className="pl-8">
        {description.map((value, index) => (
          <li key={index} className="text-muted font-medium pb-1 list-disc">
            {value}
          </li>
        ))}
      </ul>
    </div>
  )
}