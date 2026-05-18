"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface ScrollProgressProps {
  position?: "top" | "bottom" | "left" | "right";
  color?: string;
  height?: number;
  showPercentage?: boolean;
  className?: string;
}

const ScrollProgress: React.FC<ScrollProgressProps> = ({
  position = "top",
  color = "var(--color-primary-red)",
  height = 3,
  showPercentage = false,
  className = "",
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const isHorizontal = position === "top" || position === "bottom";

  const positionStyles: Record<string, React.CSSProperties> = {
    top: {
      top: 0,
      left: 0,
      right: 0,
      height: `${height}px`,
      transformOrigin: "left",
    },
    bottom: {
      bottom: 0,
      left: 0,
      right: 0,
      height: `${height}px`,
      transformOrigin: "left",
    },
    left: {
      top: 0,
      left: 0,
      bottom: 0,
      width: `${height}px`,
      transformOrigin: "top",
    },
    right: {
      top: 0,
      right: 0,
      bottom: 0,
      width: `${height}px`,
      transformOrigin: "top",
    },
  };

  return (
    <>
      <motion.div
        className={`fixed z-[9999] ${className}`}
        style={{
          ...positionStyles[position],
          backgroundColor: color,
          scaleX: isHorizontal ? scaleX : 1,
          scaleY: isHorizontal ? 1 : scaleX,
        }}
      />
      {showPercentage && (
        <motion.div
          className="fixed bottom-8 right-8 z-[9999] w-14 h-14 rounded-full bg-primary-black flex items-center justify-center text-white text-sm font-bold shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.span>{Math.round(scrollYProgress.get() * 100)}%</motion.span>
        </motion.div>
      )}
    </>
  );
};

export default ScrollProgress;
