"use client";

import Image from "next/image";
import {
  Target,
  UserCheck,
  HeartHandshake,
  Zap,
  ChartNoAxesCombined,
  LucideIcon,
} from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// --- DATA ---
const FEATURES = [
  {
    title: "Un seul interlocuteur",
    description: (
      <>
        <span className="font-bold text-primary-red">
          Un chef de projet dédié.
        </span>
        <br />
        Centralisation, planification et reporting. Fini de courir après les
        prestataires.
      </>
    ),
    icon: UserCheck,
    isDark: false,
  },
  {
    title: "Humain & Pro",
    description: (
      <>
        <span className="font-bold text-primary-red">
          Simple, Clair, Efficace.
        </span>
        <br />
        Pas de jargon inutile. On parle objectifs et résultats concrets pour
        votre business.
      </>
    ),
    icon: HeartHandshake,
    isDark: true,
  },
  {
    title: "Solutions adaptées",
    description: (
      <>
        <span className="font-bold text-primary-red">Du sur-mesure.</span>
        <br />
        Budget, équipe, timing : on s&apos;adapte à vos contraintes réelles pour
        avancer.
      </>
    ),
    icon: Zap,
    isDark: false,
  },
  {
    title: "Pilotage & Transparence",
    description: (
      <>
        <span className="font-bold text-primary-red">
          KPIs simples & suivi.
        </span>
        <br />
        Vous savez toujours ce qui fonctionne, ce qui bloque et où va votre
        budget.
      </>
    ),
    icon: ChartNoAxesCombined,
    isDark: true,
  },
];

// --- COMPONENT ---

const FeatureCard = ({
  title,
  description,
  icon: Icon,
  isDark,
  index,
}: {
  title: string;
  description: React.ReactNode;
  icon: LucideIcon;
  isDark: boolean;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
      className={`group relative p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-1 ${
        isDark
          ? "bg-primary-black border-primary-black/50 text-white shadow-xl shadow-black/10"
          : "bg-white border-gray-100 text-primary-black shadow-lg shadow-gray-200/50 hover:border-primary-red/20"
      }`}
    >
      {/* Hover Gradient Effect */}
      <div
        className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
          isDark
            ? "bg-radial-gradient from-primary-red/10 to-transparent"
            : "bg-linear-to-br from-gray-50 to-white"
        }`}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start mb-6">
          <div
            className={`p-3 rounded-2xl transition-transform duration-500 group-hover:scale-110 ${
              isDark
                ? "bg-white/10 text-white"
                : "bg-primary-red/5 text-primary-red"
            }`}
          >
            <Icon size={24} strokeWidth={1.5} />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold font-display mb-3 tracking-tight">
            {title}
          </h3>
          <p
            className={`text-sm font-medium leading-relaxed ${
              isDark ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const WhyUs = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      id="why-us"
      className="relative w-full py-32 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-24 md:max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-bold font-display text-primary-black leading-[0.9] mb-8">
            <TextReveal>Pourquoi choisir</TextReveal> <br />
            <span className="text-primary-red">Exelite ?</span>
          </h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-gray-500 font-light max-w-2xl leading-relaxed"
          >
            Parce qu’on ne{" "}
            <span className="font-semibold text-primary-black">
              “fait pas juste du digital”
            </span>
            . On construit un système marketing qui{" "}
            <span className="text-primary-red font-semibold">perform</span>.
          </motion.p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Big Visual (Sticky/Parallax) */}
          <motion.div
            style={{ y: yParallax }}
            className="lg:col-span-5 relative min-h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/images/lowfront.png"
              alt="Vision stratégique"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent p-10 flex flex-col justify-end">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center mb-8 text-white group-hover:bg-white group-hover:text-primary-black transition-all duration-500">
                <Target size={36} strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl font-bold text-white font-display mb-4">
                Vision & Résultats
              </h3>
              <p className="text-gray-300 text-lg font-light leading-relaxed">
                Chaque action a un objectif business : plus de visibilité utile,
                plus de demandes qualifiées et un ROI mesurable.
              </p>
            </div>
          </motion.div>

          {/* Right Column: 2x2 Grid of Benefits */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((feature, idx) => (
              <FeatureCard key={idx} index={idx} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
