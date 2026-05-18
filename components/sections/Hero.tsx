"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLoading } from "@/context/LoadingContext";
import { useRef, useState, useEffect } from "react";
import SplitText from "@/components/ui/SplitText";
import MagneticButton from "@/components/ui/MagneticButton";
import CountUp from "@/components/ui/CountUp";

const STATS = [
  { value: 21, suffix: "+", label: "Clients accompagnés" },
  { value: 4, suffix: " ans", label: "D'expertise" },
  { value: 150, suffix: "%", label: "Croissance moyenne" },
];

const Hero = () => {
  const { isLoading, isTransitionComplete } = useLoading();
  const containerRef = useRef(null);

  // State to control when animations should start
  const [shouldAnimate, setShouldAnimate] = useState(false);

  // Start animations after transition is complete with a small delay
  useEffect(() => {
    if (isTransitionComplete && !isLoading) {
      const timer = setTimeout(() => {
        setShouldAnimate(true);
      }, 100); // Small delay for smooth transition
      return () => clearTimeout(timer);
    }
  }, [isTransitionComplete, isLoading]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  // Stagger delay base for animations
  const baseDelay = shouldAnimate ? 0 : 999;

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-gray-50"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-light opacity-50" />

      {/* Animated gradient orbs - only animate after transition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          shouldAnimate ? { opacity: 1, rotate: 360, scale: [1, 1.1, 1] } : {}
        }
        transition={{
          opacity: { duration: 1, delay: 0.2 },
          rotate: { duration: 50, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -top-[30%] -right-[20%] w-[80vw] h-[80vw] max-w-200 max-h-200 bg-linear-to-br from-primary-red/10 via-transparent to-transparent rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={shouldAnimate ? { opacity: 1, rotate: -360 } : {}}
        transition={{
          opacity: { duration: 1, delay: 0.3 },
          rotate: { duration: 60, repeat: Infinity, ease: "linear" },
        }}
        className="absolute -bottom-[20%] -left-[20%] w-[60vw] h-[60vw] max-w-150 max-h-150 bg-linear-to-tr from-gray-200/50 via-transparent to-transparent rounded-full blur-[80px] pointer-events-none"
      />

      {/* Main Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-32 pb-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-200px)]">
          {/* Left Column - Text Content */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-8">
            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-montserrat tracking-tight leading-[0.95]">
                {shouldAnimate && (
                  <>
                    <SplitText
                      type="words"
                      animation="slideUp"
                      stagger={0.08}
                      delay={0.2}
                      className="text-primary-black"
                    >
                      Nous gérons votre
                    </SplitText>
                    <br />
                    <SplitText
                      type="words"
                      animation="slideUp"
                      delay={0.4}
                      stagger={0.08}
                      className="text-primary-red"
                    >
                      communication
                    </SplitText>
                    <br />
                    <SplitText
                      type="words"
                      animation="slideUp"
                      delay={0.6}
                      stagger={0.08}
                      className="text-primary-black"
                    >
                      digitale.
                    </SplitText>
                  </>
                )}
              </h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: baseDelay + 0.8,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="text-lg md:text-xl text-gray-600 font-syne  max-w-lg"
            >
              Un système marketing digital complet : stratégie claire, contenus
              engageants, et un suivi hebdomadaire pour des résultats
              mesurables.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: baseDelay + 1,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="flex flex-col justify-center items-center sm:flex-row gap-4"
            >
              <MagneticButton strength={0.15}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-primary-black text-white font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-primary-black/20"
                >
                  <span>Démarrer un projet</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagneticButton>

              {/* <MagneticButton strength={0.1}>
                <Link
                  href="#services"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-gray-800 font-semibold rounded-full border border-gray-200 transition-all duration-300 hover:border-primary-red hover:text-primary-red hover:shadow-lg"
                >
                  <Play className="w-4 h-4 transition-transform group-hover:scale-110" />
                  <span>Voir nos services</span>
                </Link>
              </MagneticButton> */}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: baseDelay + 1.2,
                duration: 0.6,
                ease: "easeOut",
              }}
              className="flex gap-8 pt-8 border-t border-gray-200"
            >
              {STATS.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-bold font-display text-primary-black">
                    {shouldAnimate && (
                      <CountUp
                        end={stat.value}
                        suffix={stat.suffix}
                        delay={1.4 + index * 0.2}
                      />
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Visual Bento Grid */}
          <div className="lg:col-span-6 xl:col-span-7 relative">
            <div className="relative h-125 md:h-150 lg:h-175">
              {/* Main Image */}
              <motion.div
                style={{ y: y1 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={shouldAnimate ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  delay: baseDelay + 0.3,
                  duration: 0.8,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="absolute top-0 right-0 w-[70%] h-[60%] rounded-3xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="/images/firstImage.jpg"
                  alt="Agence de communication digitale Exelite en action a Bamako"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 70vw, 45vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />
              </motion.div>

              {/* Secondary Image */}
              <motion.div
                style={{ y: y2 }}
                initial={{ opacity: 0, x: -50 }}
                animate={shouldAnimate ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: baseDelay + 0.5,
                  duration: 0.8,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="absolute bottom-[15%] left-0 w-[55%] h-[45%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
              >
                <Image
                  src="/images/firstherorpng.png"
                  alt="Strategie digitale et creation de contenu pour entreprises au Mali"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 55vw, 35vw"
                />
              </motion.div>

              {/* Floating Card - Results */}
              <motion.div
                style={{ y: y3 }}
                initial={{ opacity: 0, y: 30 }}
                animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: baseDelay + 0.7,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                className="absolute top-[55%] right-[5%] z-20"
              >
                <motion.div
                  animate={shouldAnimate ? { y: [0, -10, 0] } : {}}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-gray-100"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-red/10 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-primary-red"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        Croissance moyenne
                      </p>
                      <p className="text-2xl font-bold text-primary-black font-display">
                        +150%
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Card - Clients */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={shouldAnimate ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  delay: baseDelay + 0.9,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                className="absolute bottom-[5%] right-[30%] z-20"
              >
                <motion.div
                  animate={shouldAnimate ? { y: [0, 8, 0] } : {}}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                  className="bg-primary-black p-4 rounded-2xl shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-gray-600 border-2 border-primary-black"
                        />
                      ))}
                    </div>
                    <div className="text-white">
                      <p className="text-xs opacity-60">Clients actifs</p>
                      <p className="font-bold">+50 entreprises</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={shouldAnimate ? { opacity: 1, rotate: 360 } : {}}
                transition={{
                  opacity: { delay: baseDelay + 1, duration: 0.5 },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                }}
                className="absolute top-[20%] left-[30%] w-20 h-20 border border-primary-red/20 rounded-full"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={
                  shouldAnimate ? { opacity: 1, scale: [1, 1.2, 1] } : {}
                }
                transition={{
                  opacity: { delay: baseDelay + 1.1, duration: 0.5 },
                  scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute bottom-[30%] right-[40%] w-3 h-3 bg-primary-red rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={shouldAnimate ? { opacity: 1 } : {}}
          transition={{ delay: baseDelay + 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-400 uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={shouldAnimate ? { y: [0, 8, 0] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-gray-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
