import {
  type MotionValue,
  motion,
  useTransform,
} from "motion/react"

export const TimelineAnimateSegment = ({
  start,
  end,
  revealed,
}: {
  start: number
  end: number
  revealed: MotionValue<number>
}) => {
  const height = useTransform(revealed, (value) =>
    Math.min(Math.max(value - start, 0), end - start)
  )

  return (
    <div
      aria-hidden="true"
      style={{ top: start, height: end - start }}
      className="absolute left-3 w-0.5 -translate-x-1/2 overflow-hidden bg-transparent sm:left-9"
    >
      <motion.div
        style={{ height }}
        className="absolute inset-x-0 top-0 w-0.5 rounded-full bg-border bg-brand"
      />
    </div>
  )
}
