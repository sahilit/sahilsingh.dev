import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"

import {
  useScroll,
  useTransform,
} from "motion/react"

import classnames from "classnames"
import { TimelineAnimateRow } from "./TimelineAnimateRow"
import { TimelineAnimateSegment } from "./TimelineAnimateSegment"
import { LINE_GAP } from "../constants"

export interface TimelineAnimateEntry {
  index: string
  content: ReactNode
}

type Segment = { start: number; end: number }

export const TimelineAnimate = ({
  data,
  className,
}: {
  data: TimelineAnimateEntry[]
  className?: string
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLOListElement>(null)
  const rowNodes = useRef<Array<HTMLLIElement | null>>([])
  const indexNodes = useRef<Array<HTMLDivElement | null>>([])
  const [segments, setSegments] = useState<Segment[]>([])

  useEffect(() => {
    const contentNode = contentRef.current

    if (!contentNode) return

    const measure = () => {
      const containerTop = contentNode.getBoundingClientRect().top

      const bounds = rowNodes.current
        .map((rowNode, nodeIndex) =>
          rowNode ? { rowNode, indexNode: indexNodes.current[nodeIndex] } : null
        )
        .filter(
          (
            entry
          ): entry is { rowNode: HTMLLIElement; indexNode: HTMLDivElement } =>
            !!entry?.indexNode
        )
        .map(({ rowNode, indexNode }) => {
          const top = rowNode.getBoundingClientRect().top - containerTop
          const height = indexNode.getBoundingClientRect().height

          return { top, bottom: top + height }
        })

      if (!bounds.length) return

      let cursor = 0
      const nextSegments: Segment[] = []

      bounds.forEach((bound) => {
        nextSegments.push({
          start: cursor,
          end: Math.max(cursor, bound.top - LINE_GAP),
        })
        cursor = bound.bottom + LINE_GAP
      })

      setSegments(nextSegments)
    }

    measure()

    const observer = new ResizeObserver(measure)

    observer.observe(contentNode)

    return () => observer.disconnect()
  }, [data.length])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  })

  const totalHeight = segments.at(-1)?.end ?? 0
  const revealed = useTransform(scrollYProgress, [0, 1], [0, totalHeight])

  return (
    <div ref={containerRef} className={classnames("relative w-full", className)}>
      <ol ref={contentRef} className="relative list-none">
        <li aria-hidden="true" className="h-16 sm:h-30" />

        {data.map((item, itemIndex) => (
          <TimelineAnimateRow
            key={item.index}
            {...item}
            isLast={itemIndex === data.length - 1}
            rowRef={(node) => (rowNodes.current[itemIndex] = node)}
            indexRef={(node) => (indexNodes.current[itemIndex] = node)}
          />
        ))}

        {segments.map((segment, segmentIndex) => (
          <TimelineAnimateSegment
            key={segmentIndex}
            start={segment.start}
            end={segment.end}
            revealed={revealed}
          />
        ))}
      </ol>
    </div>
  )
}