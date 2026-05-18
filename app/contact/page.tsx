import { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";
import { siteUrl } from "@/app/seo";

export const metadata: Metadata = {
  title: "Contact Exelite | Agence de communication digitale a Bamako",
  description:
    "Contactez Exelite a Bamako pour un devis en strategie digitale, community management, branding ou creation de site web au Mali.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Exelite | Parlons de votre projet",
    description:
      "Reservez un appel decouverte avec Exelite pour votre projet digital a Bamako et au Mali.",
    url: `${siteUrl}/contact`,
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact#webpage`,
      url: `${siteUrl}/contact`,
      name: "Contact Exelite",
      description:
        "Page de contact de l'agence Exelite pour les demandes de devis et d'accompagnement digital au Mali.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: `${siteUrl}/contact`,
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactContent />
    </>
  );
}
