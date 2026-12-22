import { useRef } from "react"

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import classnames from "classnames"
import { TimelineAnimateEntry } from "./TimelineAnimate"
import { CONTENT_LIFT } from "../constants"

type TimelineAnimateRowProps = TimelineAnimateEntry & {
  isLast: boolean
  rowRef: (node: HTMLLIElement | null) => void
  indexRef: (node: HTMLDivElement | null) => void
}

export const TimelineAnimateRow = ({
  index,
  content,
  isLast,
  rowRef,
  indexRef,
}: TimelineAnimateRowProps) => {
  const localRowRef = useRef<HTMLLIElement>(null)

  const { scrollYProgress } = useScroll({
    target: localRowRef,
    offset: ["start 70%", "start 45%"],
  })

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  })
  const opacity = useTransform(progress, [0, 1], [0, 1])
  const y = useTransform(progress, [0, 1], [32, 0])
  const contentY = useTransform(
    progress,
    [0, 1],
    [32 - CONTENT_LIFT, -CONTENT_LIFT]
  )

  return (
    <li
      ref={(node) => {
        localRowRef.current = node
        rowRef(node)
      }}
      className={classnames("relative", !isLast && "pb-10 sm:pb-16")}
    >
      <motion.div
        ref={indexRef}
        style={{ opacity, y }}
        aria-hidden="true"
        className="absolute left-3 w-fit -translate-x-1/2 px-1 text-center text-lg font-semibold text-muted-foreground sm:left-9 sm:text-xl"
      >
        {index}
      </motion.div>
      <motion.div
        style={{ opacity, y: contentY }}
        className="min-w-0 pl-10 sm:pl-20"
      >
        {content}
      </motion.div>
    </li>
  )
}
