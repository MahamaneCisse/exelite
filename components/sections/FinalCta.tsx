"use client";

import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { TextReveal } from "@/components/ui/TextReveal";
import { motion } from "framer-motion";

const FinalCta = () => {
  return (
    <section
      id="contact"
      className="w-full py-24 md:py-32 relative overflow-hidden bg-primary-black text-white"
    >
      {/* Background Decorative Elements - Subtle Aurora */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-50%] left-[-20%] w-screen h-[100vw] bg-gradient-radial from-primary-red/20 to-transparent blur-[120px] opacity-40" />
        <div className="absolute bottom-[-50%] right-[-20%] w-[100vw] h-[100vw] bg-gradient-radial from-blue-900/20 to-transparent blur-[120px] opacity-40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter leading-[0.9] font-sans">
          <span className="block text-transparent bg-clip-text bg-linear-to-b from-white to-white/60">
            PRÊT À
          </span>
          <span className="block text-primary-red mt-3">DÉCOLLER ?</span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-16 max-w-2xl mx-auto font-light"
        >
          Ne laissez plus votre communication au hasard. <br />
          Construisons votre succès digital, ensemble.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href="https://wa.me/+22376299793"
            target="_blank"
            className="group relative inline-flex items-center justify-center gap-3 bg-white text-primary-black px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-transform duration-300"
          >
            <span>Démarrer un projet</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="mailto:contact@exelite.net"
            className="group inline-flex items-center justify-center gap-2 text-white border-b border-white/20 pb-1 hover:border-white transition-all duration-300 text-lg"
          >
            <span>Nous écrire un email</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCta;
