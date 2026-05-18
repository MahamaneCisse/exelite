"use client";

import React, { useRef } from "react";
import { motion, useInView, TargetAndTransition } from "framer-motion";

type SplitType = "chars" | "words" | "lines";

interface AnimationConfig {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
}

interface SplitTextProps {
  children: string;
  className?: string;
  type?: SplitType;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
  animation?: "fadeUp" | "fadeIn" | "slideUp" | "scale" | "blur";
}

const animations: Record<string, AnimationConfig> = {
  fadeUp: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  slideUp: {
    initial: { y: "100%" },
    animate: { y: 0 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
  },
  blur: {
    initial: { opacity: 0, filter: "blur(10px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
  },
};

const SplitText: React.FC<SplitTextProps> = ({
  children,
  className = "",
  type = "chars",
  delay = 0,
  stagger = 0.03,
  duration = 0.5,
  once = true,
  threshold = 0.2,
  animation = "fadeUp",
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  const currentAnimation = animations[animation];

  const splitContent = () => {
    switch (type) {
      case "chars":
        return children.split("").map((char, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={currentAnimation.initial}
              animate={
                isInView ? currentAnimation.animate : currentAnimation.initial
              }
              transition={{
                duration,
                delay: delay + i * stagger,
                ease: [0.33, 1, 0.68, 1],
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ));

      case "words":
        return children.split(" ").map((word, i) => (
          <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              className="inline-block"
              initial={currentAnimation.initial}
              animate={
                isInView ? currentAnimation.animate : currentAnimation.initial
              }
              transition={{
                duration,
                delay: delay + i * stagger,
                ease: [0.33, 1, 0.68, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ));

      case "lines":
        return children.split("\n").map((line, i) => (
          <span key={i} className="block overflow-hidden">
            <motion.span
              className="block"
              initial={currentAnimation.initial}
              animate={
                isInView ? currentAnimation.animate : currentAnimation.initial
              }
              transition={{
                duration,
                delay: delay + i * stagger,
                ease: [0.33, 1, 0.68, 1],
              }}
            >
              {line}
            </motion.span>
          </span>
        ));

      default:
        return children;
    }
  };

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {splitContent()}
    </span>
  );
};

export default SplitText;
