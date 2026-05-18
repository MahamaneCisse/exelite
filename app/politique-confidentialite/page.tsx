import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Politique de Confidentialite",
  description:
    "Politique de confidentialite et protection des donnees personnelles d'Exelite.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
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
          Politique de Confidentialite
        </h1>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            1. Introduction
          </h2>
          <p className="text-gray-300 leading-relaxed">
            La protection de vos donnees personnelles est une priorite pour
            <strong> Exelite</strong>. Cette politique de confidentialite
            explique quelles informations nous collectons, comment nous les
            utilisons et quels sont vos droits, conformement a la legislation en
            vigueur au Mali.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            2. Collecte des Donnees
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Nous pouvons collecter des informations personnelles lorsque vous
            utilisez notre site, notamment lorsque vous remplissez notre
            formulaire de contact. Les donnees collectees peuvent inclure :
          </p>
          <ul className="list-disc list-inside text-gray-300 ml-4 space-y-2">
            <li>Votre nom et prenom</li>
            <li>Votre adresse email</li>
            <li>Votre numero de telephone</li>
            <li>Le nom de votre entreprise</li>
            <li>Toute autre information communiquee dans votre message</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            3. Utilisation des Donnees
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Les donnees collectees sont utilisees pour :
          </p>
          <ul className="list-disc list-inside text-gray-300 ml-4 space-y-2">
            <li>Repondre a vos demandes d&apos;information ou de devis</li>
            <li>Ameliorer nos services et votre experience sur le site</li>
            <li>Vous contacter dans le cadre de nos relations commerciales</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            4. Partage des Donnees
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Exelite s&apos;engage a ne pas vendre, louer ou ceder vos informations
            personnelles a des tiers a des fins de marketing sans votre
            consentement explicite. Vos donnees peuvent etre partagees avec des
            prestataires qui nous aident a exploiter notre site ou a mener nos
            affaires, sous reserve qu&apos;ils gardent ces informations
            confidentielles.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            5. Securite des Donnees
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Nous mettons en oeuvre une variete de mesures de securite pour
            preserver vos informations personnelles. Cependant, aucune methode
            de transmission sur Internet ou de stockage electronique n&apos;est
            totalement securisee.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">6. Cookies</h2>
          <p className="text-gray-300 leading-relaxed">
            Notre site utilise des cookies pour ameliorer l&apos;experience
            utilisateur et realiser des statistiques de visites. Vous pouvez les
            desactiver depuis les parametres de votre navigateur.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            7. Vos Droits
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Vous disposez d&apos;un droit d&apos;acces, de rectification, de
            suppression et d&apos;opposition au traitement de vos donnees
            personnelles. Pour exercer ces droits, veuillez nous contacter via
            l&apos;adresse email de l&apos;agence ou notre formulaire de contact.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-syne text-white">
            8. Modifications
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Exelite se reserve le droit de modifier la presente politique de
            confidentialite a tout moment. Les modifications entrent en vigueur
            des leur publication sur le site.
          </p>
        </section>
      </div>
    </main>
  );
}
