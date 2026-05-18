"use client";

import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

interface CountUpProps {
  end: number;
  start?: number;
  duration?: number;
  delay?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  once?: boolean;
  threshold?: number;
}

const CountUp: React.FC<CountUpProps> = ({
  end,
  start = 0,
  duration = 2,
  delay = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
  once = true,
  threshold = 0.3,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });
  const count = useMotionValue(start);
  const rounded = useTransform(count, (latest) => {
    return decimals > 0
      ? latest.toFixed(decimals)
      : Math.round(latest).toLocaleString("fr-FR");
  });
  const [displayValue, setDisplayValue] = useState(
    decimals > 0 ? start.toFixed(decimals) : start.toLocaleString("fr-FR")
  );

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, end, {
        duration,
        delay,
        ease: [0.33, 1, 0.68, 1],
        onUpdate: (latest) => {
          setDisplayValue(
            decimals > 0
              ? latest.toFixed(decimals)
              : Math.round(latest).toLocaleString("fr-FR")
          );
        },
      });

      return () => controls.stop();
    }
  }, [isInView, end, duration, delay, decimals, count]);

  return (
    <motion.span
      ref={ref}
      className={`tabular-nums ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay }}
    >
      {prefix}
      {displayValue}
      {suffix}
    </motion.span>
  );
};

export default CountUp;
