"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 20;

const CHARS = "abcdefghijklmnopqrstuvwxyz";

type HyperTextProps = {
  text: string;
  className?: string;
  animateOnLoad?: boolean;
};

export default function HyperText({
  text,
  className,
  animateOnLoad = false,
}: HyperTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isScrambling, setIsScrambling] = useState(false);

  const stopScramble = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setDisplayText(text);
    setIsScrambling(false);
  };

  const startScramble = () => {
    stopScramble();
    setIsScrambling(true);

    let pos = 0;

    intervalRef.current = setInterval(() => {
      const scrambled = text
        .split("")
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char;
          }

          if (char === " ") return " ";

          const randomCharIndex = Math.floor(Math.random() * CHARS.length);
          const randomChar = CHARS[randomCharIndex];

          return randomChar;
        })
        .join("");

      setDisplayText(scrambled);
      pos++;

      if (pos >= text.length * CYCLES_PER_LETTER) {
        stopScramble();
      }
    }, SHUFFLE_TIME);
  };

  useEffect(() => {
    if (animateOnLoad) {
      startScramble();
    }

    return () => stopScramble();
  }, [text]);

  return (
    <motion.span
      className={`inline-block whitespace-nowrap cursor-pointer ${className}`}
      onHoverStart={startScramble}
    >
      {displayText}
    </motion.span>
  );
}
