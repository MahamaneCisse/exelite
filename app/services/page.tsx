import type { Metadata } from "next";
import Link from "next/link";
import { servicesIndexSchema, servicePages } from "@/app/service-pages";
import { siteUrl } from "@/app/seo";

export const metadata: Metadata = {
  title: "Services digitaux au Mali | Exelite",
  description:
    "Découvrez les services Exelite au Mali: community management, creation de contenu, site vitrine, landing page et identite visuelle a Bamako.",
  keywords: [
    "services digitaux mali",
    "community management mali",
    "creation de contenu mali",
    "site vitrine mali",
    "landing page bamako",
    "identite visuelle bamako",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services digitaux au Mali | Exelite",
    description:
      "Des pages de services ciblees pour les entreprises qui veulent structurer leur visibilite digitale a Bamako et au Mali.",
    url: `${siteUrl}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesIndexSchema) }}
      />
      <main className="min-h-screen bg-white pt-28 md:pt-36">
        <section className="relative overflow-hidden bg-cream">
          <div className="absolute inset-0 bg-grid-light opacity-40" />
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary-red/10 blur-[120px]" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-24">
            <div className="max-w-4xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-primary-red">
                Pages services
              </p>
              <h1 className="text-4xl font-bold leading-tight text-primary-black md:text-6xl">
                Un site multi-pages pour mieux se referencer sur des intentions
                precises
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
                Nous sortons de la logique purement one-page pour creer des
                pages capables de se positionner plus vite sur des mots-cles
                secondaires, plus niches et plus accessibles.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {servicePages.map((page) => (
              <article
                key={page.slug}
                className="group rounded-3xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-black/5"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-red">
                  {page.shortTitle}
                </p>
                <h2 className="mt-4 text-2xl font-bold text-primary-black">
                  {page.title}
                </h2>
                <p className="mt-4 leading-relaxed text-gray-600">
                  {page.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {page.keywords.slice(0, 3).map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full bg-gray-50 px-3 py-2 text-sm text-gray-700"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services/${page.slug}`}
                  className="mt-8 inline-flex rounded-full bg-primary-black px-6 py-3 font-semibold text-white transition-all duration-300 group-hover:bg-primary-red"
                >
                  Voir la page
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
