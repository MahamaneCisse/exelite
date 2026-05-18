import type { Metadata } from "next";
import HomePageClient from "@/app/HomePageClient";
import {
  defaultDescription,
  defaultTitle,
  seoKeywords,
  siteUrl,
} from "@/app/seo";

export const metadata: Metadata = {
  title: defaultTitle,
  description:
    "Agence de communication digitale a Bamako. Exelite aide les entreprises a developper leur visibilite, leurs reseaux sociaux et leur site web avec une strategie mesurable.",
  keywords: seoKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    type: "website",
    locale: "fr_FR",
    siteName: "Exelite",
    images: [
      {
        url: "/logo/logo_icon_red_white.png",
        width: 1200,
        height: 630,
        alt: "Exelite au Mali",
      },
    ],
  },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Exelite",
      inLanguage: "fr",
      description: defaultDescription,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#services`,
      serviceType: "Communication digitale",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      areaServed: "Mali",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services Exelite",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Strategie digitale",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Community management",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Creation de site web",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Branding et identite visuelle",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Quels services propose Exelite au Mali ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Exelite propose la strategie digitale, le community management, la creation de contenu, le branding et la creation de site web pour les entreprises a Bamako et au Mali.",
          },
        },
        {
          "@type": "Question",
          name: "Exelite accompagne-t-elle les PME et startups ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui, Exelite accompagne les PME, startups et organisations qui veulent structurer leur communication digitale et obtenir des resultats mesurables.",
          },
        },
        {
          "@type": "Question",
          name: "Comment contacter Exelite pour un devis ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Vous pouvez contacter Exelite depuis la page contact, par email a contact@exelite.net ou par telephone au +223 76 29 97 93.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <HomePageClient />
    </>
  );
}
