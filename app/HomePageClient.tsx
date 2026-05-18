"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import { motion } from "framer-motion";

// Dynamic imports keep below-the-fold sections lighter on first paint.
const SocialProof = dynamic(() => import("@/components/sections/SocialProof"), {
  loading: () => <div className="h-20 bg-transparent" />,
});
const Problem = dynamic(() => import("@/components/sections/Problem"));
const Solution = dynamic(() => import("@/components/sections/Solution"));
const About = dynamic(() => import("@/components/sections/About"));
const WhyUs = dynamic(() => import("@/components/sections/WhyUs"));
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials"),
);
const FinalCta = dynamic(() => import("@/components/sections/FinalCta"));

export default function HomePageClient() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-between"
    >
      <Hero />
      <SocialProof />
      <Problem />
      <Solution />
      <About />
      <WhyUs />
      <Testimonials />
      <FinalCta />
    </motion.main>
  );
}
