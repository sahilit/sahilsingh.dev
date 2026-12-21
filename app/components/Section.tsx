import { type ReactNode } from "react"

interface SectionProps {
  title: string
  eyebrow: string
  children: ReactNode
}

export const Section = ({title, eyebrow, children}: SectionProps) => {
  return (
    <section className={"py-8 sm:py-16 lg:py-24"}>
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:space-y-8 lg:px-8">
        <div className="space-y-2">
          <p className="text-lg font-medium text-brand italic sm:text-xl">
            // {title}
          </p>
          <h2 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
            {eyebrow}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}