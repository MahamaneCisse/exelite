"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, Variant } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  enabled?: boolean; // New prop to control triggering
}

export const Reveal = ({
  children,
  width = "fit-content",
  delay = 0.25,
  duration = 0.5,
  direction = "up",
  className = "",
  enabled = true,
}: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView && enabled) {
      mainControls.start("visible");
    }
  }, [isInView, enabled, mainControls]);

  const getVariants = () => {
    let hidden = {};
    const visible = { opacity: 1, x: 0, y: 0 };

    switch (direction) {
      case "up":
        hidden = { opacity: 0, y: 75 };
        break;
      case "down":
        hidden = { opacity: 0, y: -75 };
        break;
      case "left":
        hidden = { opacity: 0, x: 75 };
        break;
      case "right":
        hidden = { opacity: 0, x: -75 };
        break;
      case "none":
        hidden = { opacity: 0 };
        break;
      default:
        hidden = { opacity: 0, y: 75 };
    }
    return { hidden, visible };
  };

  return (
    <div ref={ref} style={{ position: "relative", width }} className={className}>
      <motion.div
        variants={getVariants()}
        initial="hidden"
        animate={mainControls}
        transition={{ duration, delay }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  enabled?: boolean; // New prop for StaggerContainer as well
}

export const StaggerContainer = ({
  children,
  className = "",
  delayChildren = 0.2,
  staggerChildren = 0.1,
  enabled = true,
}: StaggerContainerProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const controls = useAnimation();

    useEffect(() => {
      if (isInView && enabled) {
        controls.start("visible");
      }
    }, [isInView, enabled, controls]);

  const container: Record<string, Variant> = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren,
        staggerChildren,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return <motion.div variants={item} className={className}>{children}</motion.div>;
};
