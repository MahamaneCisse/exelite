import Link from "next/link";
import type { ServicePage } from "@/app/service-pages";

type Props = {
  page: ServicePage;
  relatedPages: Array<Pick<ServicePage, "slug" | "title" | "shortTitle">>;
};

export default function ServicePageTemplate({ page, relatedPages }: Props) {
  return (
    <main className="min-h-screen bg-white pt-28 md:pt-36">
      <section className="relative overflow-hidden bg-cream border-b border-gray-100">
        <div className="absolute inset-0 bg-grid-light opacity-40" />
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary-red/10 blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 md:py-24">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-primary-red">
              Service Exelite
            </p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight text-primary-black md:text-6xl">
              {page.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">
              {page.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {page.keywords.slice(0, 5).map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-primary-red/15 bg-white px-4 py-2 text-sm font-medium text-gray-700"
                >
                  {keyword}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-primary-black px-7 py-4 font-semibold text-white transition-all duration-300 hover:shadow-xl hover:shadow-primary-black/15"
              >
                Demarrer un projet
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-7 py-4 font-semibold text-primary-black transition-colors duration-300 hover:border-primary-red hover:text-primary-red"
              >
                Voir tous les services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-3xl font-bold text-primary-black md:text-4xl">
              Pourquoi cette page compte pour votre SEO
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-600">
              {page.intro}
            </p>
          </div>
          <div className="rounded-3xl border border-gray-100 bg-gray-50 p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-red">
              Pour qui
            </p>
            <ul className="mt-5 space-y-4 text-gray-700">
              {page.audience.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary-red" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-primary-black py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ce que nous mettons en place
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              Chaque page cible un besoin clair, mais le travail reste oriente
              business: clarte, confiance et conversion.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {page.deliverables.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <p className="text-lg font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold text-primary-black">
              Ce que vous gagnez
            </h2>
            <ul className="mt-6 space-y-4 text-gray-700">
              {page.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary-red" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-gray-100 bg-gray-50 p-8">
            <h2 className="text-3xl font-bold text-primary-black">
              Notre methode
            </h2>
            <ol className="mt-6 space-y-4 text-gray-700">
              {page.process.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-black text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-primary-black md:text-4xl">
              Questions frequentes
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {page.faq.map((entry) => (
              <article
                key={entry.question}
                className="rounded-3xl border border-gray-100 bg-white p-8"
              >
                <h3 className="text-xl font-bold text-primary-black">
                  {entry.question}
                </h3>
                <p className="mt-4 leading-relaxed text-gray-600">
                  {entry.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 rounded-3xl bg-primary-black p-8 text-white md:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-red">
              Maillage interne
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Continuez avec des services proches de votre besoin
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {relatedPages.map((related) => (
              <Link
                key={related.slug}
                href={`/services/${related.slug}`}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:border-primary-red/40 hover:bg-white/10"
              >
                <p className="text-lg font-semibold">{related.shortTitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">
                  {related.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
