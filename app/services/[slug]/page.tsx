import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageTemplate from "@/components/pages/ServicePageTemplate";
import { servicePages, servicePagesBySlug } from "@/app/service-pages";
import { siteUrl } from "@/app/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePagesBySlug[slug];

  if (!page) {
    return {};
  }

  return {
    title: page.metaTitle,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: `/services/${page.slug}`,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.description,
      url: `${siteUrl}/services/${page.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = servicePagesBySlug[slug];

  if (!page) {
    notFound();
  }

  const relatedPages = servicePages
    .filter((entry) => entry.slug !== page.slug)
    .slice(0, 4)
    .map(({ slug: relatedSlug, title, shortTitle }) => ({
      slug: relatedSlug,
      title,
      shortTitle,
    }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteUrl}/services/${page.slug}#service`,
        name: page.title,
        serviceType: page.shortTitle,
        description: page.description,
        areaServed: "Mali",
        provider: {
          "@id": `${siteUrl}/#organization`,
        },
        url: `${siteUrl}/services/${page.slug}`,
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
            name: "Services",
            item: `${siteUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.title,
            item: `${siteUrl}/services/${page.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: entry.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ServicePageTemplate page={page} relatedPages={relatedPages} />
    </>
  );
}
