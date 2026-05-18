"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface Shape {
  type: string;
  size: number;
  x: string;
  y: string;
  color: string;
  blur: string;
  animation: {
    x: string[];
    y: string[];
    duration: number;
    rotateDuration: number;
  };
}

const ChaosBackground = () => {
  const [mounted, setMounted] = useState(false);
  const [activeShapes, setActiveShapes] = useState<Shape[]>([]);
  const { scrollYProgress } = useScroll();

  // Create parallax values - simplified for mobile performance
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -45]);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
    
    const isMobile = window.innerWidth < 768;

    // Base configuration - Increased opacity for visibility
    const baseShapes = [
      { type: "circle", size: 400, x: "10%", y: "20%", color: "bg-red-500/30", blur: "blur-3xl" },
      { type: "square", size: 300, x: "80%", y: "10%", color: "bg-blue-500/30", blur: "blur-2xl" },
      { type: "circle", size: 600, x: "50%", y: "50%", color: "bg-purple-500/20", blur: "blur-[80px]" },
      { type: "square", size: 200, x: "20%", y: "80%", color: "bg-yellow-500/30", blur: "blur-xl" },
      { type: "circle", size: 350, x: "90%", y: "60%", color: "bg-red-500/30", blur: "blur-3xl" },
    ];

    // Filter for mobile to improve performance
    const shapesToUse = isMobile ? baseShapes.slice(0, 3) : baseShapes;

    // Hydrate with random values
    const randomized = shapesToUse.map(shape => ({
      ...shape,
      animation: {
        x: [`${Math.random() * 20 - 10}%`, `${Math.random() * 20 - 10}%`], // Increased movement range
        y: [`${Math.random() * 20 - 10}%`, `${Math.random() * 20 - 10}%`],
        duration: isMobile ? 0 : 15 + Math.random() * 10,
        rotateDuration: isMobile ? 0 : 40 + Math.random() * 20
      }
    }));
    
    setActiveShapes(randomized);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* 1. Global Gradient Mesh */}
      <motion.div 
        animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-gray-400/10 rounded-full blur-3xl opacity-50" 
      />

      {/* 2. Floating "Chaos" Shapes */}
      {activeShapes.map((shape, i) => (
        <motion.div
          key={i}
          style={{ 
            y: i % 2 === 0 ? y1 : y2,
            rotate: i % 2 === 0 ? rotate1 : rotate2
          }}
          className={`absolute ${shape.color} ${shape.blur} rounded-full will-change-transform`}
          initial={{ 
            x: shape.x, 
            y: shape.y,
            scale: 0.8,
            opacity: 0 
          }}
          animate={{ 
            x: shape.animation.x,
            y: shape.animation.y,
            scale: 1,
            opacity: 1,
            rotate: shape.animation.rotateDuration ? [0, 360] : 0
          }}
          transition={{ 
            duration: shape.animation.duration || 1000, 
            repeat: Infinity, 
            ease: "linear",
            rotate: { duration: shape.animation.rotateDuration || 1000 }
          }}
        >
             <div style={{ width: shape.size, height: shape.size }} />
        </motion.div>
      ))}

      {/* 3. Grain Overlay for texture */}
      <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />
    </div>
  );
};

export default ChaosBackground;
