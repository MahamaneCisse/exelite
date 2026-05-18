"use client";

import { useRef } from "react";
import { Compass, Users, Monitor, BarChart3, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import SplitText from "@/components/ui/SplitText";
import MagneticButton from "@/components/ui/MagneticButton";
import Link from "next/link";

const SERVICES = [
  {
    id: "01",
    icon: Compass,
    title: "Strategie digitale",
    description:
      "Une feuille de route claire pour aligner message, priorites et execution autour de vos objectifs business.",
    features: ["Audit & diagnostic", "Positionnement", "Plan d'action"],
    href: "/services",
  },
  {
    id: "02",
    icon: Users,
    title: "Reseaux sociaux & contenu",
    description:
      "Du contenu qui attire, rassure et transforme vos visiteurs en prospects plus qualifies.",
    features: [
      "Community management",
      "Creation de contenu",
      "Calendrier editorial",
    ],
    href: "/services/community-management-mali",
  },
  {
    id: "03",
    icon: Monitor,
    title: "Site vitrine & web design",
    description:
      "Un site pense pour convertir, inspirer confiance et mieux se positionner sur Google.",
    features: ["Site vitrine", "Landing pages", "Maintenance"],
    href: "/services/site-vitrine-mali",
  },
  {
    id: "04",
    icon: BarChart3,
    title: "Performance & landing pages",
    description:
      "Des pages plus claires, des KPI simples et un pilotage utile pour faire monter les resultats.",
    features: ["Reporting mensuel", "Analytics", "Optimisation continue"],
    href: "/services/landing-page-bamako",
  },
];

const Solution = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      ref={containerRef}
      id="services"
      className="relative w-full py-20 md:py-24 bg-cream overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light opacity-30" />
      <motion.div
        style={{ y }}
        className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-primary-red/5 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="absolute top-20 right-0 text-[15vw] font-black text-primary-black/[0.02] leading-none pointer-events-none uppercase font-display select-none whitespace-nowrap">
        Services
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold font-display leading-[1.1] text-primary-black">
              <SplitText type="words" animation="slideUp" stagger={0.05}>
                On pilote votre
              </SplitText>
              <br />
              <span className="text-primary-red">
                <SplitText
                  type="words"
                  animation="slideUp"
                  delay={0.2}
                  stagger={0.05}
                >
                  marketing digital
                </SplitText>
              </span>
              <br />
              <SplitText
                type="words"
                animation="slideUp"
                delay={0.4}
                stagger={0.05}
              >
                sur plusieurs pages.
              </SplitText>
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-gray-600 max-w-md font-light leading-relaxed"
          >
            Nous avons decoupe les services en pages dediees pour viser des
            intentions plus precises et plus faciles a referencer.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: index * 0.15,
                duration: 0.7,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="group relative"
            >
              <Link
                href={service.href}
                className="relative block bg-white rounded-3xl p-8 md:p-10 overflow-hidden border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-primary-black/5 hover:border-gray-200 hover:-translate-y-1"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-500">
                        <service.icon
                          className="w-7 h-7 text-primary-red"
                          strokeWidth={1.5}
                        />
                      </div>
                      <span className="text-6xl font-black text-gray-100 group-hover:text-gray-200/50 font-display transition-colors duration-500">
                        {service.id}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-primary-black font-display mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors duration-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-red">
                    Voir la page dediee
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-red group-hover:w-full transition-all duration-700 ease-out" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            Besoin d&apos;une page ciblee pour un service plus precis ?
          </p>
          <MagneticButton strength={0.15}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-primary-black text-white font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-primary-black/20"
            >
              <span>Explorer les pages services</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

export default Solution;
