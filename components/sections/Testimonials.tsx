"use client";

import Image from "next/image";
import { TextReveal } from "@/components/ui/TextReveal";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUpRight, Quote } from "lucide-react";

// --- DATA ---

const PARTNERS = [
  { name: "Canal+", src: "/logo/canal+.png" },
  { name: "Keyza Harmony", src: "/logo/keyza.png" },
  { name: "Cab démè So", src: "/logo/cab_deme_so.png" },
  { name: "Kairama", src: "/logo/kairama.png" },
  { name: "baguette d'or", src: "/logo/baguette_d_or.jpg" },
  { name: "Bleuet", src: "/logo/bleuet.jpg" },
  { name: "coin", src: "/logo/coin.png" },
  { name: "Donilab", src: "/logo/donilab.png" },
  { name: "ESGIC", src: "/logo/esgic.jpg" },
  { name: "IAM", src: "/logo/iam.jpg" },
  { name: "Impact Hub", src: "/logo/impact_hub.svg" },
  { name: "Incef", src: "/logo/incef.jpg" },
  { name: "Kaziko", src: "/logo/kaziko.png" },
  { name: "UBA", src: "/logo/uba.png" },
  { name: "yeleen Ma", src: "/logo/yeleen_ma.png" },
  {name: "ICRED", src: "/logo/icred.jpeg"},
  {name: "igs", src: "/logo/igs.jpeg"},
  {name: "kalaman", src: "/logo/kalaman.jpeg"},
  {name: "Mister Kebab", src: "/logo/mister_kebab.jpeg"},
];

const PROJECTS = [
  {
    id: 1,
    category: "Stratégie 360°",
    title: "Lancement de Marque Nykera",
    description: "Une campagne globale déployée sur 3 continents.",
    year: "2025",
    image: "/images/lancementdemarque.png",
  },
  {
    id: 2,
    category: "Web & UX/UI",
    title: "Plateforme joonu",
    description: "Refonte complète augmentant la conversion de 150%.",
    year: "2025",
    image: "/images/b2b.PNG",
  },
  {
    id: 3,
    category: "Branding",
    title: "Refonte Identité",
    description: "Une nouvelle charte graphique audacieuse et moderne.",
    year: "2025",
    image: "/images/refontbrand.png",
  },
  {
    id: 4,
    category: "Communication",
    title: "Vision & Résultat",
    description: "Stratégie digitale pour une croissance durable.",
    year: "2024",
    image: "/images/vissionAndresultat.png",
  },
];

const REVIEWS = [
  {
    text: "Exelite a transformé notre vision en une réalité numérique époustouflante. Leur souci du détail est inégalé.",
    author: "Directeur Marketing",
    company: "Canal+",
  },
  {
    text: "Une équipe proactive qui comprend les enjeux du marché africain et international. Résultats immédiats.",
    author: "CEO",
    company: "UBA Group",
  },
  {
    text: "Le rebranding a donné un second souffle à notre activité. Le design est juste magnifique.",
    author: "Fondatrice",
    company: "Keyza Harmony",
  },
  {
    text: "Professionnalisme, créativité et rigueur technique. Un partenaire de confiance pour nos projets web.",
    author: "CTO",
    company: "Donilab",
  },
];

// --- COMPONENTS ---

const ProjectRow = ({
  project,
  index,
  setHovered,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  setHovered: (i: number | null) => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className="group relative flex flex-col md:flex-row items-start md:items-center justify-between py-12 border-b border-gray-200 cursor-pointer transition-colors hover:border-primary-red/50"
    >
      <div className="flex items-baseline gap-6 md:w-1/2">
        <span className="text-sm font-mono text-gray-400">0{index + 1}</span>
        <h3 className="text-3xl md:text-5xl font-display font-bold text-primary-black group-hover:text-primary-red transition-colors duration-300">
          {project.title}
        </h3>
      </div>

      <div className="mt-4 md:mt-0 md:w-1/3 flex items-center justify-between md:justify-end gap-8">
        <p className="text-gray-500 font-light text-sm md:text-base max-w-[250px]">
          {project.description}
        </p>
        <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-primary-red group-hover:border-primary-red transition-all duration-300 transform group-hover:-rotate-45">
          <ArrowUpRight className="w-5 h-5 text-primary-black group-hover:text-white transition-colors" />
        </div>
      </div>

      {/* Mobile Image (Visible only on small screens) */}
      <div className="md:hidden w-full mt-6 h-48 relative rounded-lg overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-slide testimonials every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % REVIEWS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-white py-24 md:py-32">
      {/* 1. PARTNER LOGOS (Subtle Trust Signal) */}
      <div className="mb-24 md:mb-32">
        <p className="text-center text-sm font-mono text-gray-400 uppercase tracking-widest mb-8">
          Ils nous font confiance
        </p>
        <div className="relative w-full overflow-hidden flex">
          {/* Fade Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-linear-to-r from-white to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-linear-to-l from-white to-transparent" />

          <motion.div
            className="flex gap-16 items-center whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          >
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <div
                key={i}
                className="relative w-32 h-16 shrink-0 opacity-40 hover:opacity-100 transition-all duration-500"
              >
                <Image
                  src={partner.src}
                  alt={partner.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 2. SECTION HEADER */}
        <div className="flex flex-col md:flex-row justify-between mb-20">
          <div>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-primary-black leading-[0.9]">
              <TextReveal>Projets</TextReveal> <br />
              <span className="text-primary-red">Réalisés.</span>
            </h2>
          </div>
          <p className="mt-8 md:mt-0 text-gray-500 max-w-sm text-right">
            Une sélection de nos collaborations les plus impactantes. Design,
            Stratégie et Performance.
          </p>
        </div>

        {/* 3. INTERACTIVE PROJECT LIST */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* List */}
          <div className="w-full md:w-2/3 pr-0 md:pr-12 z-10">
            {PROJECTS.map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={index}
                setHovered={setHoveredProject}
              />
            ))}
          </div>

          {/* Sticky Image Preview (Desktop Only) */}
          <div className="hidden md:block w-1/3 relative">
            <div className="sticky top-1/2 -translate-y-1/2 h-[350px] w-full pointer-events-none">
              <AnimatePresence mode="wait">
                {hoveredProject !== null && (
                  <motion.div
                    key={hoveredProject}
                    initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                    transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl shadow-primary-red/20"
                  >
                    <Image
                      src={PROJECTS[hoveredProject].image}
                      alt="Project Preview"
                      fill
                      className="object-cover"
                    />
                    {/* Overlay Info */}
                    <div className="absolute bottom-0 left-0 w-full p-6 bg-linear-to-t from-black/80 to-transparent">
                      <p className="text-white font-mono text-sm uppercase tracking-wider">
                        {PROJECTS[hoveredProject].category}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Default Placeholder when no hover */}
              {hoveredProject === null && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.1 }}
                  className="absolute inset-0 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center"
                >
                  <span className="text-gray-400 font-display text-xl">
                    Survolez un projet
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* 4. TESTIMONIALS SLIDER (Bottom) */}
        <div className="mt-32 border-t border-gray-100 pt-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <h3 className="text-3xl font-display font-bold mb-4">
                La voix de <br />
                <span className="text-primary-red">nos clients.</span>
              </h3>
              <div className="w-12 h-1 bg-primary-black mb-6"></div>
              <p className="text-gray-500 text-sm">
                La satisfaction de nos partenaires est notre plus belle
                récompense.
              </p>
            </div>

            <div className="w-full md:w-2/3">
              <div className="relative h-75 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="w-full h-75"
                  >
                    <div className="bg-gray-50 p-8 md:p-12 rounded-2xl border border-gray-100 relative h-full flex flex-col justify-center">
                      <Quote className="w-5 h-5 md:w-10 md:h-10 text-primary-red mb-6 opacity-30 absolute top-8 left-8" />
                      <div className="pl-6 md:pl-8 relative z-10">
                        <p className="text-xl md:text-2xl text-primary-black font-medium leading-relaxed mb-8 italic">
                          &quot;{REVIEWS[activeTestimonial].text}&quot;
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary-red/10 flex items-center justify-center font-bold text-primary-red text-lg border border-primary-red/20">
                            {REVIEWS[activeTestimonial].author[0]}
                          </div>
                          <div>
                            <p className="text-base font-bold text-primary-black">
                              {REVIEWS[activeTestimonial].author}
                            </p>
                            <p className="text-sm text-gray-500">
                              {REVIEWS[activeTestimonial].company}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Indicators */}
              <div className="flex gap-2 mt-4 justify-center md:justify-start">
                {REVIEWS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeTestimonial
                        ? "w-8 bg-primary-red"
                        : "w-2 bg-gray-200"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
