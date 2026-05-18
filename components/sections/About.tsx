"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Target,
  Layers,
  BarChart3,
} from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  Variants,
} from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const iconVariant: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 200, damping: 10 },
  },
};

const About = () => {
  const sectionRef = useRef(null);

  // Parallax for the main image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yBackground = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Smooth spring for background element
  const smoothY = useSpring(yBackground, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 md:py-32 bg-white overflow-hidden"
    >
      {/* Dynamic Background Elements */}
      <motion.div
        style={{ y: smoothY }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-50 rounded-full blur-3xl -z-10 opacity-60"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 w-64 h-64 bg-primary-red/5 rounded-full blur-3xl -z-10"
      />

      {/* SECTION TITLE */}
      <div className="max-w-7xl mx-auto px-6 mb-20 md:mb-24">
        <h2 className="text-4xl md:text-7xl font-display font-bold leading-[0.9] tracking-tight">
          <SplitText
            type="chars"
            animation="slideUp"
            stagger={0.02}
            className="block overflow-hidden"
          >
            QUI SOMMES
          </SplitText>
          <span className="text-primary-red block overflow-hidden mt-2">
            <SplitText
              type="chars"
              animation="slideUp"
              stagger={0.02}
              delay={0.2}
            >
              NOUS ?
            </SplitText>
          </span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-24 md:space-y-32">
        {/* BLOCK 1 – INTRO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Parallax Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <motion.div
                style={{ y: yImage }}
                className="relative w-full h-[120%] -top-[10%] "
              >
                <Image
                  src="/images/refontbrand.png"
                  alt="Exelite – agence marketing digitale"
                  fill
                  className="object-right object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-8 left-8 text-white z-10"
              >
                <div className="w-12 h-1 bg-primary-red mb-4" />
                <p className="text-3xl md:text-4xl font-display font-bold">
                  Depuis 2021
                </p>
                <p className="text-white/80 mt-2 text-sm font-light uppercase tracking-widest">
                  Agence Certifiée
                </p>
              </motion.div>
            </div>

            {/* Decorative outline */}
            <div className="absolute -inset-4 border border-gray-100 rounded-[2.5rem] -z-10 md:translate-x-4 md:translate-y-4" />
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <motion.h3
              variants={itemVariant}
              className="text-3xl md:text-4xl font-display font-bold leading-tight"
            >
              Exelite, agence malienne de marketing & communication{" "}
              <span className="relative inline-block text-primary-red">
                digitale
                <motion.svg
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewBox="0 0 100 10"
                  className="absolute -bottom-2 left-0 w-full h-3 text-primary-red/30"
                >
                  <path
                    d="M0 5 Q 50 10 100 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                </motion.svg>
              </span>
            </motion.h3>

            <motion.div
              variants={itemVariant}
              className="text-lg text-gray-600 leading-relaxed space-y-6"
            >
              <p>
                Exelite est une agence basée au Mali, spécialisée en marketing
                stratégique et solutions digitales. Nous accompagnons les PME,
                startups et organisations qui souhaitent passer d’une
                communication au feeling à un système clair, structuré et
                mesurable.
              </p>
              <p>
                Notre mission est simple : <strong>vous aider à grandir</strong>
                . En construisant une stratégie, en produisant les bons
                contenus, en activant les bons canaux, puis en pilotant la
                performance dans la durée.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariant}
              className="pt-6 border-t border-gray-100"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="p-2 bg-primary-red/10 rounded-lg">
                  <Target className="w-6 h-6 text-primary-red" />
                </div>
                <h4 className="text-xl font-bold font-display">
                  Notre différence
                </h4>
              </div>
              <p className="text-gray-600">
                Beaucoup d’entreprises perdent du temps et de l’argent parce que
                leur communication est fragmentée. Chez Exelite, vous avez{" "}
                <strong>un seul partenaire</strong> qui pilote votre marketing
                de A à Z, sans dispersion.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* BLOCK 3 – METHOD */}
        <div className="relative">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold mb-12 text-center"
          >
            Une méthode claire, étape par étape
          </motion.h3>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                title: "Clarifier",
                desc: "Comprendre votre activité et identifier les leviers clés.",
                icon: Layers,
              },
              {
                title: "Structurer",
                desc: "Transformer vos besoins en plan d’action clair.",
                icon: Target,
              },
              {
                title: "Produire",
                desc: "Créer et déployer les contenus et outils nécessaires.",
                icon: CheckCircle2,
              },
              {
                title: "Mesurer",
                desc: "Analyser, optimiser et renforcer ce qui fonctionne.",
                icon: BarChart3,
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={itemVariant}
                whileHover={{ y: -5 }}
                className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-primary-red/30 hover:shadow-xl hover:shadow-primary-red/5 transition-all duration-300"
              >
                <motion.div
                  variants={iconVariant}
                  className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-primary-red group-hover:text-white transition-colors duration-300"
                >
                  <step.icon size={24} />
                </motion.div>
                <p className="text-xl font-display font-bold text-primary-black mb-3 group-hover:text-primary-red transition-colors">
                  {step.title}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* BLOCK 4 – LOCAL + BENEFITS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Une agence ancrée <br />
              dans le terrain
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Nous connaissons les réalités locales, les comportements d’achat
              et les contraintes opérationnelles. Nous combinons vision
              stratégique, exécution solide et pilotage orienté résultats.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary-black text-white rounded-full font-bold text-sm uppercase tracking-wider hover:bg-primary-red transition-colors duration-300 group"
            >
              Travailler avec Exelite
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform"
                size={18}
              />
            </Link>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100"
          >
            <div className="space-y-6">
              {[
                "Stratégie claire et compréhensible",
                "Plan d’action réaliste et adapté",
                "Communication cohérente et professionnelle",
                "Suivi structuré et audits réguliers",
                "Progression mesurable dans le temps",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariant}
                  className="flex items-start gap-4 group"
                >
                  <motion.div variants={iconVariant} className="mt-1">
                    <CheckCircle2
                      className="text-primary-red group-hover:scale-110 transition-transform"
                      size={20}
                    />
                  </motion.div>
                  <span className="text-gray-700 font-medium group-hover:text-primary-black transition-colors">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
