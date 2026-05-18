import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Conditions Generales d'Utilisation",
  description: "Conditions Generales d'Utilisation du site web Exelite.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CguPage() {
  return (
    <main className="bg-primary-black text-white min-h-screen pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors group hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Retour a l&apos;accueil
          </Link>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold font-syne mb-12 text-primary-red">
          Conditions Generales d&apos;Utilisation
        </h1>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            1. Introduction
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Bienvenue sur le site web d&apos;Exelite (ci-apres denomme
            &quot;le Site&quot;). En accedant a ce Site, vous acceptez d&apos;etre
            lie par les presentes Conditions Generales d&apos;Utilisation (CGU).
            Si vous n&apos;acceptez pas ces conditions, veuillez ne pas utiliser
            notre Site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            2. Informations Legales
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Le Site est edite par l&apos;agence <strong>Exelite</strong>, une
            agence de communication digitale et commerciale basee a Bamako,
            Mali.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            3. Acces au Site
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Nous nous efforcons de maintenir le Site accessible 24h/24 et 7j/7,
            mais nous ne sommes tenus a aucune obligation de resultat. L&apos;acces
            peut etre interrompu pour des raisons de maintenance ou techniques.
            Exelite ne saurait etre tenu responsable des consequences de ces
            interruptions.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            4. Propriete Intellectuelle
          </h2>
          <p className="text-gray-300 leading-relaxed">
            L&apos;ensemble des elements figurant sur ce Site (textes, images,
            logos, graphismes, videos, etc.) est la propriete exclusive
            d&apos;Exelite ou de ses partenaires et est protege par les lois en
            vigueur sur la propriete intellectuelle au Mali et a
            l&apos;international. Toute reproduction, representation, modification
            ou distribution, totale ou partielle, du contenu de ce Site, sans
            l&apos;autorisation expresse et prealable d&apos;Exelite, est strictement
            interdite.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            5. Responsabilite
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Les informations fournies sur le Site le sont a titre informatif.
            Exelite ne saurait garantir l&apos;exactitude, la completude ou
            l&apos;actualite des informations diffusees sur le Site. L&apos;utilisateur
            reconnait utiliser ces informations sous sa responsabilite
            exclusive. Exelite ne pourra etre tenu responsable des dommages
            directs ou indirects resultant de l&apos;acces ou de l&apos;utilisation du
            Site.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            6. Liens Hypertextes
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Le Site peut contenir des liens vers des sites tiers. Exelite
            n&apos;exerce aucun controle sur ces sites et decline toute
            responsabilite quant a leur contenu ou leurs pratiques en matiere de
            protection des donnees.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            7. Droit Applicable et Juridiction
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Les presentes CGU sont regies par le droit malien. En cas de litige
            relatif a l&apos;interpretation ou a l&apos;execution des presentes
            conditions, et a defaut d&apos;accord amiable, les tribunaux competents
            de Bamako seront seuls competents.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">8. Contact</h2>
          <p className="text-gray-300 leading-relaxed">
            Pour toute question relative aux presentes CGU, vous pouvez nous
            contacter via notre formulaire de contact ou a l&apos;adresse email de
            l&apos;agence.
          </p>
        </section>
      </div>
    </main>
  );
}
