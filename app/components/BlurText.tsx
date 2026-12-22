import * as motion from "motion/react-client"
import type { Variants } from "motion/react";

interface BlurTextProps {
  text: string;
  as?: "p" | "span";
  animateBy?: "words" | "chars";
  delay?: number;
  duration?: number;
  className?: string;
}

export function BlurText({
  text,
  as = "p",
  animateBy = "words",
  delay = 0.05,
  duration = 0.6,
  className = "",
}: BlurTextProps) {
  const Container = as === "span" ? motion.span : motion.p;
  const segments = animateBy === "words" ? text.split(" ") : text.split("");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <Container
      aria-label={text}
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          aria-hidden="true"
          variants={itemVariants}
          style={{
            display: "inline-block",
            whiteSpace: segment === " " ? "pre" : "normal",
          }}
        >
          {segment}
          {animateBy === "words" && index < segments.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Container>
  );
}
