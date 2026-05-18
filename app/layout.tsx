import type { Metadata } from "next";
import { Montserrat, Syne } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import WhatasappCta from "@/components/ui/WhatasappCta";
import Preloader from "@/components/ui/Preloader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { LoadingProvider } from "@/context/LoadingContext";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ClientLayout from "@/components/layout/ClientLayout";
import {
  defaultDescription,
  defaultTitle,
  seoKeywords,
  siteUrl,
} from "@/app/seo";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Exelite",
  },
  description: defaultDescription,
  keywords: seoKeywords,
  authors: [{ name: "Exelite" }],
  creator: "Exelite",
  publisher: "Exelite",
  category: "marketing",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: defaultTitle,
    description:
      "Agence de communication digitale a Bamako pour strategie, reseaux sociaux, branding et creation de site web.",
    url: siteUrl,
    siteName: "Exelite",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo/logo_icon_red_white.png",
        width: 1200,
        height: 630,
        alt: "Exelite, agence de communication digitale au Mali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description:
      "Strategie digitale, community management, branding et creation de site web a Bamako.",
    images: ["/logo/logo_icon_red_white.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  "@id": `${siteUrl}/#organization`,
  name: "Exelite",
  url: siteUrl,
  logo: `${siteUrl}/logo/logo_exelite.png`,
  image: `${siteUrl}/logo/logo_icon_red_white.png`,
  description: defaultDescription,
  address: {
    "@type": "PostalAddress",
    addressCountry: "ML",
    streetAddress: "Lafiabougou, Rue Ramos",
    addressLocality: "Bamako",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Bamako",
    },
    {
      "@type": "Country",
      name: "Mali",
    },
  ],
  telephone: "+223 76 29 97 93",
  email: "contact@exelite.net",
  priceRange: "$$",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.6392,
    longitude: -8.0029,
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=100064075568749",
    "https://www.instagram.com/exelite_digital",
    "https://www.linkedin.com/company/exelite/",
    "https://vm.tiktok.com/ZMHEMNhq1m9bt-Ob0i5/",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services de communication digitale",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Strategie digitale au Mali",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Community management a Bamako",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Creation de site web au Mali",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Branding et identite visuelle au Mali",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="fr">
      <body
        className={`${syne.variable} ${montserrat.variable} antialiased font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
        <SmoothScroll>
          <LoadingProvider>
            <Preloader />
            <ScrollProgress position="top" height={3} />
            <WhatasappCta />
            <ClientLayout>{children}</ClientLayout>
          </LoadingProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
