"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  animate,
} from "framer-motion";
import Image from "next/image";
import { useLoading } from "@/context/LoadingContext";

const words = ["Vision", "Stratégie", "Impact"];

const Preloader = () => {
  const { isLoading, setIsLoading, completeTransition } = useLoading();
  const [currentWord, setCurrentWord] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const count = useMotionValue(0);
  const [displayCount, setDisplayCount] = useState(0);

  // Detect mobile for optimized animations
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";

      // Word animation - faster on mobile
      const wordDelay = isMobile ? 300 : 400;
      const wordInterval = setInterval(() => {
        setCurrentWord((prev) => {
          if (prev >= words.length - 1) {
            clearInterval(wordInterval);
            return prev;
          }
          return prev + 1;
        });
      }, wordDelay);

      // Count animation - shorter on mobile
      const duration = isMobile ? 1.8 : 2.5;
      const controls = animate(count, 100, {
        duration,
        ease: [0.33, 1, 0.68, 1],
        onUpdate: (latest) => {
          setDisplayCount(Math.round(latest));
        },
        onComplete: () => {
          // Add a small delay before hiding
          setTimeout(() => {
            setIsLoading(false);
            // Notify that transition will complete after exit animation
            setTimeout(() => {
              completeTransition();
            }, 600); // Wait for exit animation
          }, 300);
        },
      });

      return () => {
        controls.stop();
        clearInterval(wordInterval);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading, setIsLoading, count, isMobile, completeTransition]);

  // Simplified exit animation for better performance
  const containerVariants = {
    initial: { opacity: 1 },
    exit: {
      opacity: 0,
      y: isMobile ? 0 : -30,
      transition: {
        duration: 0.5,
        ease: [0.33, 1, 0.68, 1] as const,
      },
    },
  };

  const overlayVariants = {
    initial: { scaleY: 1 },
    exit: {
      scaleY: 0,
      transition: {
        duration: 0.6,
        ease: [0.76, 0, 0.24, 1] as const,
        delay: 0.1,
      },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <>
          {/* Main Preloader Content */}
          <motion.div
            variants={containerVariants}
            initial="initial"
            exit="exit"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary-black overflow-hidden"
          >
            {/* Simplified background for mobile - no blur animations */}
            {!isMobile && (
              <>
                <motion.div
                  className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-red/10"
                  style={{ filter: "blur(120px)" }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.4, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-white/5"
                  style={{ filter: "blur(100px)" }}
                  animate={{
                    scale: [1.1, 1, 1.1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </>
            )}

            {/* Static gradient for mobile */}
            {isMobile && (
              <div className="absolute inset-0 bg-gradient-radial from-primary-red/5 via-transparent to-transparent" />
            )}

            {/* Main content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center px-4"
            >
              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mb-8 md:mb-12 relative w-36 h-14 md:w-48 md:h-20"
              >
                <Image
                  src="/logo/logo_red_white.png"
                  alt="Exelite Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>

              {/* Words animation - simplified for mobile */}
              <div className="h-12 md:h-16 overflow-hidden mb-6 md:mb-8">
                <motion.div
                  animate={{ y: currentWord * (isMobile ? -48 : -64) }}
                  transition={{
                    duration: 0.4,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                  className="flex flex-col"
                >
                  {words.map((word, index) => (
                    <span
                      key={word}
                      className={`h-12 md:h-16 flex items-center justify-center text-3xl md:text-5xl font-display font-bold ${
                        index === words.length - 1
                          ? "text-primary-red"
                          : "text-white/60"
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* Progress bar */}
              <div className="w-56 md:w-80">
                <div className="flex justify-between items-center mb-2 md:mb-3">
                  <span className="text-white/40 text-[10px] md:text-xs uppercase tracking-widest font-medium">
                    Chargement
                  </span>
                  <span className="text-white font-display text-xl md:text-2xl font-bold tabular-nums">
                    {displayCount}%
                  </span>
                </div>
                <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary-red origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: displayCount / 100 }}
                    transition={{ duration: 0.05 }}
                    style={{ transformOrigin: "left" }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Smooth transition overlay */}
          <motion.div
            variants={overlayVariants}
            initial="initial"
            exit="exit"
            className="fixed inset-0 z-[9998] bg-primary-black origin-top"
            style={{ pointerEvents: "none" }}
          />
        </>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
