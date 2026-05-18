"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useLoading } from "@/context/LoadingContext";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Site vitrine", href: "/services/site-vitrine-mali" },
  {
    name: "Community management",
    href: "/services/community-management-mali",
  },
  {
    name: "Identite visuelle",
    href: "/services/identite-visuelle-bamako",
  },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { isLoading } = useLoading();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const menuVariants = {
    closed: {
      clipPath: "circle(0% at calc(100% - 40px) 40px)",
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      clipPath: "circle(150% at calc(100% - 40px) 40px)",
      transition: {
        type: "spring" as const,
        stiffness: 20,
        damping: 10,
      },
    },
  };

  const linkVariants = {
    closed: { opacity: 0, y: 50 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.5,
        ease: [0.33, 1, 0.68, 1] as const,
      },
    }),
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={
          !isLoading
            ? { y: isHidden ? -100 : 0, opacity: 1 }
            : { y: -100, opacity: 0 }
        }
        transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
        className={`fixed top-0 left-0 w-full z-[60] transition-all duration-500 ${
          isScrolled && !isOpen
            ? "py-3 bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100/50"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link
              href="/"
              className="relative z-[60] group"
              onClick={() => setIsOpen(false)}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="relative h-12 w-32 md:h-14 md:w-40"
              >
                <Image
                  src={isOpen ? "/logo/logo_red_white.png" : "/logo/logo.png"}
                  alt="Exelite Logo"
                  fill
                  className="object-contain object-left transition-opacity duration-300"
                  priority
                />
              </motion.div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={
                    !isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }
                  }
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
                >
                  <MagneticButton strength={0.2}>
                    <Link
                      href={link.href}
                      className="group relative px-4 py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:text-primary-red"
                    >
                      {link.name}
                      <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-primary-red transition-all duration-300 group-hover:w-full group-hover:left-0" />
                    </Link>
                  </MagneticButton>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={
                  !isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.4 + NAV_LINKS.length * 0.08,
                }}
                className="ml-4"
              >
                <MagneticButton strength={0.15}>
                  <Link
                    href="https://wa.me/+22376299793"
                    target="_blank"
                    className="group relative inline-flex items-center gap-2 px-6 py-3 bg-primary-black text-white text-sm font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary-black/20"
                  >
                    <span className="relative z-10">Prendre RDV</span>
                    <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                    <div className="absolute inset-0 bg-primary-red translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  </Link>
                </MagneticButton>
              </motion.div>
            </nav>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden z-[60] relative w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 ${
                isOpen
                  ? "bg-white/10 text-white"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-4">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className={`absolute top-0 left-0 w-full h-[2px] origin-center transition-colors duration-300 ${
                    isOpen ? "bg-white" : "bg-current"
                  }`}
                />
                <motion.span
                  animate={
                    isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }
                  }
                  className={`absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 transition-colors duration-300 ${
                    isOpen ? "bg-white" : "bg-current"
                  }`}
                />
                <motion.span
                  animate={
                    isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                  }
                  className={`absolute bottom-0 left-0 w-full h-[2px] origin-center transition-colors duration-300 ${
                    isOpen ? "bg-white" : "bg-current"
                  }`}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 bg-primary-black z-50 lg:hidden"
          >
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary-red/10 rounded-full blur-[120px]" />
              <div className="absolute bottom-1/4 -right-1/4 w-80 h-80 bg-white/5 rounded-full blur-[100px]" />
            </div>

            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

            <div className="relative h-full flex flex-col justify-center px-8 items-center">
              <nav className="space-y-2">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.name}
                    custom={index}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    className="overflow-hidden"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center gap-4 py-4 text-4xl md:text-5xl font-display font-bold text-white/80 hover:text-white transition-colors duration-300"
                    >
                      <span className="text-primary-red/50 text-lg font-mono">
                        0{index + 1}
                      </span>
                      <span className="relative">
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-red group-hover:w-full transition-all duration-500" />
                      </span>
                      <ArrowRight className="w-6 h-6 ml-auto opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary-red" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute bottom-12 left-8 right-8"
              >
                <div className="flex flex-col gap-4">
                  <Link
                    href="https://wa.me/+22376299793"
                    target="_blank"
                    onClick={() => setIsOpen(false)}
                    className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-red text-white font-semibold rounded-full transition-all duration-300 hover:bg-white hover:text-primary-black"
                  >
                    <span>Demarrer un projet</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <div className="flex items-center justify-center gap-6 text-white/40 text-sm">
                    <span>contact@exelite.net</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span>+223 76 29 97 93</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
