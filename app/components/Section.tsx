import { type ReactNode } from "react"

interface SectionProps {
  title?: string
  eyebrow?: string
  id?: string
  className?: string
  contentClassName?: string
  titleClassName?: string
  children?: ReactNode
}

export const Section = ({
  title,
  eyebrow,
  id,
  className = "py-8 sm:py-16 lg:py-24",
  contentClassName = "space-y-8",
  titleClassName = "text-brand",
  children,
}: SectionProps) => {
  return (
    <section id={id} className={className}>
      <div className={`mx-auto w-full max-w-[1024px] px-4 sm:px-6 lg:px-8 ${contentClassName}`}>
        {(title || eyebrow) && (
          <div className="space-y-2">
            {title && (
              <p className={`text-lg font-medium italic sm:text-xl ${titleClassName}`}>
                {"// "}{title}
              </p>
            )}
            {eyebrow && (
              <h2 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
                {eyebrow}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
