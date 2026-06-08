"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CountUp from "@/components/ui/CountUp";

const PARTNERS = [
  { name: "Canal+", src: "/logo/canal+.png" },
  { name: "Keyza", src: "/logo/keyza.png" },
  { name: "Cab démè So", src: "/logo/cab_deme_so.png" },
  { name: "Kairama", src: "/logo/kairama.png" },
  { name: "Baguette d'or", src: "/logo/baguette_d_or.jpg" },
  { name: "Bleuet", src: "/logo/bleuet.jpg" },
  { name: "Donilab", src: "/logo/donilab.png" },
  { name: "ESGIC", src: "/logo/esgic.jpg" },
  { name: "IAM", src: "/logo/iam.jpg" },
  { name: "Impact Hub", src: "/logo/impact_hub.svg" },
  { name: "Incef", src: "/logo/incef.jpg" },
  { name: "Kaziko", src: "/logo/kaziko.png" },
  { name: "UBA", src: "/logo/uba.png" },
  { name: "Yeleen Ma", src: "/logo/yeleen_ma.png" },
  {name: "ICRED", src: "/logo/icred.jpeg"},
  {name: "igs", src: "/logo/igs.jpeg"},
  {name: "kalaman", src: "/logo/kalaman.jpeg"},
  {name: "Mister Kebab", src: "/logo/mister_kebab.jpeg"},
];

const METRICS = [
  {
    value: 21,
    suffix: "+",
    label: "Entreprises accompagnées",
    description: "PME, startups & organisations",
  },
  {
    value: 4,
    suffix: "+",
    label: "Années d'expertise",
    description: "En marketing digital",
  },
  {
    value: 98,
    suffix: "%",
    label: "Clients satisfaits",
    description: "Taux de recommandation",
  },
  {
    value: 150,
    suffix: "%",
    label: "Croissance moyenne",
    description: "De nos clients",
  },
];

const SocialProof = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 md:py-20 bg-white overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-dots opacity-30" />

      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-gray-50 to-transparent" />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-black">
              Des partenaires qui{" "}
              <span className="text-primary-red">grandissent</span> avec nous
            </h2>
          </motion.div>
        </div>

        {/* Infinite Logo Carousel */}
        <div className="relative w-full mb-20">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

          {/* First row - scrolling left */}
          <div className="flex mb-8">
            <motion.div
              animate={{ x: [0, -1920] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-16 pr-16"
            >
              {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="relative w-32 h-16 shrink-0 opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-pointer"
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Second row - scrolling right (reversed) */}
          <div className="flex">
            <motion.div
              animate={{ x: [-1920, 0] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 45,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-16 pr-16"
            >
              {[
                ...PARTNERS.slice().reverse(),
                ...PARTNERS.slice().reverse(),
                ...PARTNERS.slice().reverse(),
              ].map((partner, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="relative w-32 h-16 shrink-0 opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-pointer"
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {METRICS.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative"
              >
                <div className="relative bg-gray-50 hover:bg-white rounded-2xl p-6 md:p-8 transition-all duration-500 hover:shadow-xl border border-transparent hover:border-gray-100">
                  {/* Accent line */}
                  <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-primary-red to-primary-red/50 rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                  <div className="text-4xl md:text-5xl font-bold font-display text-primary-black mb-2">
                    <CountUp
                      end={metric.value}
                      suffix={metric.suffix}
                      delay={0.3 + index * 0.1}
                    />
                  </div>
                  <p className="text-lg font-semibold text-primary-black mb-1">
                    {metric.label}
                  </p>
                  <p className="text-sm text-gray-500">{metric.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;
