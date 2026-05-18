"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import { BsTiktok, BsFacebook, BsInstagram, BsLinkedin } from "react-icons/bs";

export default function ContactContent() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen bg-primary-black text-white pt-12 md:pt-16 pb-12 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-primary-red/5 to-transparent opacity-50" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-primary-red/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[80px]" />

        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-gray-300 transition-colors group hover:bg-white hover:text-primary-black"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Retour a l&apos;accueil</span>
          </Link>
        </motion.div>

        {/* Header Section */}
        <div className="mb-16 md:mb-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            Parlons de <span className="text-primary-red">Vous</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Une idée ? Un projet ? Ou simplement envie de dire bonjour ? Nous
            sommes tout ouïe.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-primary-red inline-block" />
                Nos Coordonnées
              </h3>
              <div className="space-y-8">
                <a
                  href="mailto:wele@exelite.net"
                  className="group flex items-start gap-4 text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <div className="p-3 bg-white/5 rounded-full group-hover:bg-primary-red/20 transition-colors duration-300">
                    <Mail className="w-6 h-6 text-primary-red" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">
                      Email
                    </p>
                    <p className="text-lg">wele@exelite.net</p>
                  </div>
                </a>

                <a
                  href="tel:+22376299793"
                  className="group flex items-start gap-4 text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <div className="p-3 bg-white/5 rounded-full group-hover:bg-primary-red/20 transition-colors duration-300">
                    <Phone className="w-6 h-6 text-primary-red" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">
                      Téléphone
                    </p>
                    <p className="text-lg">+223 76 29 97 93</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 text-gray-400">
                  <div className="p-3 bg-white/5 rounded-full">
                    <MapPin className="w-6 h-6 text-primary-red" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">
                      Bureau
                    </p>
                    <p className="text-lg">Lafiabougou, Bamako, Mali</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-red/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2" />
              <h3 className="text-xl font-display font-bold mb-4">
                Prêt à démarrer ?
              </h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Réservez un appel découverte gratuit de 30 minutes pour discuter
                de votre projet et voir comment nous pouvons vous aider.
              </p>
              <MagneticButton strength={0.1}>
                <Link
                  href="https://wa.me/+22376299793"
                  target="_blank"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-red text-white text-sm font-semibold rounded-full hover:bg-white hover:text-primary-black transition-all duration-300"
                >
                  <span>Réserver un appel</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/5 p-8 md:p-10 rounded-3xl border border-white/5 backdrop-blur-sm"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Message envoyé !</h3>
                <p className="text-gray-400">
                  Merci de nous avoir contactés. Nous reviendrons vers vous très
                  prochainement.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-primary-red hover:text-white transition-colors text-sm font-medium underline underline-offset-4"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-gray-400 ml-1"
                    >
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-gray-400 ml-1"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="text-sm font-medium text-gray-400 ml-1"
                    >
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300"
                      placeholder="+223 ..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="text-sm font-medium text-gray-400 ml-1"
                    >
                      Sujet
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300"
                      placeholder="Demande de devis..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-400 ml-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300 resize-none"
                    placeholder="Parlez-nous de votre projet..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group relative flex items-center justify-center gap-3 bg-white text-primary-black py-4 rounded-xl font-bold text-lg hover:bg-primary-red hover:text-white transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Envoyer le message</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Social Media Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 md:mt-32 border-t border-white/10 pt-16 text-center"
        >
          <h3 className="text-2xl font-display font-bold mb-8">
            Suivez-nous sur les réseaux
          </h3>
          <div className="flex justify-center items-center gap-8">
            <a
              href="https://www.linkedin.com/company/exelite/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#0077b5] transition-colors duration-300 transform hover:scale-110"
            >
              <BsLinkedin size={32} />
            </a>
            <a
              href="https://www.instagram.com/exelite_digital?igsh=MXh1c2QzY3hwaXczZQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#E1306C] transition-colors duration-300 transform hover:scale-110"
            >
              <BsInstagram size={32} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100064075568749"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#1877F2] transition-colors duration-300 transform hover:scale-110"
            >
              <BsFacebook size={32} />
            </a>
            <a
              href="https://vm.tiktok.com/ZMHEMNhq1m9bt-Ob0i5/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#000000] hover:bg-white hover:rounded-full transition-all duration-300 transform hover:scale-110"
            >
              <BsTiktok size={32} />
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
