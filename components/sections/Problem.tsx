"use client";

import { useRef } from "react";
import { Layers, Activity, Clock, AlertCircle, X } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitText from "@/components/ui/SplitText";

const PROBLEMS = [
  {
    icon: Layers,
    title: "Fragmentation",
    description:
      "Multiples prestataires, qualité inégale, décisions lentes. Vous perdez du temps et de l'énergie.",
    stat: "73%",
    statLabel: "des dirigeants perdent du temps à coordonner",
  },
  {
    icon: Activity,
    title: "Flou Stratégique",
    description:
      "Des actions sans direction claire = pas d'impact mesurable. Vous publiez, mais rien ne change.",
    stat: "60%",
    statLabel: "des entreprises n'ont pas de stratégie claire",
  },
  {
    icon: Clock,
    title: "Charge Mentale",
    description:
      "Vous êtes dans l'opérationnel au lieu de développer votre business. Le digital vous épuise.",
    stat: "85%",
    statLabel: "du temps perdu en tâches non-stratégiques",
  },
  {
    icon: AlertCircle,
    title: "Invisibilité",
    description:
      "Vous investissez sans savoir ce qui fonctionne. Pas de KPI, pas de visibilité sur le ROI.",
    stat: "45%",
    statLabel: "des budgets marketing gaspillés",
  },
];

const Problem = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const xRight = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const gridOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.02, 0.05, 0.05, 0.02]
  );

  return (
    <section
      ref={containerRef}
      id="problem"
      className="relative w-full py-20 md:py-24 bg-primary-black overflow-hidden"
    >
      {/* Animated Grid Background */}
      <motion.div
        style={{ opacity: gridOpacity }}
        className="absolute inset-0 bg-grid"
      />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-red/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Scrolling Text Decoration */}
      <div className="absolute top-16 left-0 right-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ x: xLeft }}
          className="text-[12vw] font-black text-white/[0.02] whitespace-nowrap leading-none uppercase font-display"
        >
          Les obstacles • Les obstacles • Les obstacles •
        </motion.div>
      </div>
      <div className="absolute bottom-16 left-0 right-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ x: xRight }}
          className="text-[10vw] font-black text-white/[0.02] whitespace-nowrap leading-none uppercase font-display"
        >
          Fragmentation • Chaos • Flou • Invisibilité •
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.05] text-white mb-8">
            <SplitText
              type="words"
              animation="slideUp"
              stagger={0.05}
              className="text-white"
            >
              La com&apos; n&apos;est pas
            </SplitText>
            <br />
            <span className="text-primary-red">
              <SplitText
                type="words"
                animation="slideUp"
                delay={0.2}
                stagger={0.05}
              >
                un casse-tête.
              </SplitText>
            </span>
            <br />
            <SplitText
              type="words"
              animation="slideUp"
              delay={0.4}
              stagger={0.05}
              className="text-white"
            >
              C&apos;est un système.
            </SplitText>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-400 max-w-2xl"
          >
            Si vous gérez votre communication sans structure claire, vous faites
            face à ces obstacles :
          </motion.p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {PROBLEMS.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="relative bg-white/[0.03] backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-white/[0.05] overflow-hidden transition-all duration-500 hover:bg-white/[0.06] hover:border-white/10">
                {/* Red accent on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Icon */}
                <div className="relative z-10 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary-red/20 transition-all duration-500">
                    <problem.icon
                      className="w-8 h-8 text-primary-red"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-white font-display">
                      {problem.title}
                    </h3>
                    <X className="w-5 h-5 text-primary-red/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-gray-400 text-lg leading-relaxed mb-6">
                    {problem.description}
                  </p>

                  {/* Stat */}
                  <div className="pt-6 border-t border-white/[0.05]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-primary-red font-display">
                        {problem.stat}
                      </span>
                      <span className="text-sm text-gray-500">
                        {problem.statLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-3xl" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/10"
        >
          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gray-700 border-2 border-primary-black"
                  style={{ zIndex: 5 - i }}
                />
              ))}
              <div className="w-10 h-10 rounded-full bg-primary-red border-2 border-primary-black flex items-center justify-center text-xs font-bold text-white">
                +21
              </div>
            </div>
            <p className="text-lg text-gray-400">
              <span className="text-white font-semibold">21+ entreprises</span>{" "}
              ont déjà transformé leur communication
            </p>
          </div>

          <motion.p className="text-2xl md:text-3xl text-gray-300 font-light max-w-lg text-center md:text-right">
            Exelite a été fondé pour transformer ce chaos en un{" "}
            <span className="text-white font-semibold">
              moteur de croissance
            </span>{" "}
            structuré.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
