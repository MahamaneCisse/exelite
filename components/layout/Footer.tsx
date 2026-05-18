"use client";

import Image from "next/image";
import Link from "next/link";
import { BsTiktok, BsFacebook, BsInstagram, BsLinkedin } from "react-icons/bs";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-black text-white pt-8 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="relative h-10 w-28 opacity-50 hover:opacity-100 transition-opacity">
            <Image
              src="/logo/TransparentBlack.png"
              alt="Exelite Logo"
              fill
              className="object-contain"
            />
          </div>

          <nav className="flex items-center gap-6 flex-wrap justify-center">
            <Link
              href="/"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Accueil
            </Link>
            <Link
              href="/services"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Services
            </Link>
            <Link
              href="/services/site-vitrine-mali"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Site vitrine
            </Link>
            <Link
              href="/services/community-management-mali"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Community management
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/cgu"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              CGU
            </Link>
            <Link
              href="/politique-confidentialite"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Confidentialite
            </Link>
          </nav>

          <div className="flex space-x-6">
            <a
              href="https://www.linkedin.com/company/exelite/"
              target="blank"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <BsLinkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/exelite_digital?igsh=MXh1c2QzY3hwaXczZQ=="
              target="blank"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <BsInstagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100064075568749"
              target="blank"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <BsFacebook size={20} />
            </a>
            <a
              href="https://vm.tiktok.com/ZMHEMNhq1m9bt-Ob0i5/"
              target="blank"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <BsTiktok size={20} />
            </a>
          </div>

          <p className="text-sm text-gray-600">
            &copy; {currentYear} Exelite. Bamako, Mali.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
