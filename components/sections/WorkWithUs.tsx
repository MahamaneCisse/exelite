"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import { TextReveal } from "@/components/ui/TextReveal";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 0.84, 0.39, 0.96] },
  },
};

const WorkWithUs = () => {
  return (
    <section
      id="work-with-us"
      className="relative w-full py-20 md:py-44 overflow-hidden bg-neutral-950 text-white"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,0,0,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(255,0,0,0.12),transparent_45%)]" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04] mix-blend-overlay" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-[3.2rem] md:text-[5rem] font-display font-bold leading-[1.05] mb-12">
              <TextReveal className="block">TRAVAILLER AVEC</TextReveal>
              <TextReveal className="block text-primary-red">
                EXELITE
              </TextReveal>
            </h2>

            <motion.div variants={item} className="space-y-10 max-w-xl">
              <p className="text-xl md:text-2xl text-neutral-300 font-medium">
                Nous ne sommes pas là pour{" "}
                <span className="text-primary-red font-bold">
                  publier du contenu vide
                </span>
                .
              </p>

              <p className="text-lg text-neutral-400 leading-relaxed">
                Nous concevons des stratégies qui transforment votre marketing
                en{" "}
                <span className="text-white font-semibold">
                  moteur de croissance mesurable
                </span>
                , structuré et piloté avec rigueur.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT – INTERACTIVE CTA CARD */}
          <motion.div
            initial={{ opacity: 0, y: 80, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 0.84, 0.39, 0.96] }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.04 }}
            className="relative group rounded-[36px] p-8 bg-neutral-900 border border-white/10 shadow-[0_40px_120px_-30px_rgba(255,0,0,0.45)]"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-primary-red/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-700 blur-xl" />

            <div className="relative space-y-8">
              <h3 className="text-3xl font-display font-bold">
                Démarrons un projet ambitieux.
              </h3>

              <p className="text-neutral-400 text-lg max-w-md">
                Audit, stratégie, exécution et pilotage. Tout est pensé pour
                produire des résultats concrets.
              </p>

              <Link
                href="https://wa.me/+22376299793"
                target="_blank"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-6 py-4 sm:px-10 sm:py-6 rounded-full bg-primary-red text-white font-bold text-base sm:text-lg shadow-lg shadow-primary-red/40 transition-all duration-500 sm:hover:gap-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-red/60"
              >
                <span className="whitespace-nowrap">Planifier un échange</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkWithUs;
