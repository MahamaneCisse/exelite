"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact" || pathname === "/contact/";
  const isLegalPage =
    pathname === "/cgu" ||
    pathname === "/cgu/" ||
    pathname === "/politique-confidentialite" ||
    pathname === "/politique-confidentialite/";
  const shouldHideHeader = isContactPage || isLegalPage;

  return (
    <>
      {!shouldHideHeader && <Header />}
      {children}
      {!isLegalPage && <Footer />}
    </>
  );
}
