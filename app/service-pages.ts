import { seoKeywords, siteUrl } from "@/app/seo";

export type ServicePage = {
  slug: string;
  shortTitle: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  audience: string[];
  deliverables: string[];
  benefits: string[];
  process: string[];
  faq: Array<{ question: string; answer: string }>;
};

export const servicePages: ServicePage[] = [
  {
    slug: "community-management-mali",
    shortTitle: "Community management",
    title: "Community management au Mali",
    metaTitle: "Community management Mali | Exelite",
    description:
      "Service de community management au Mali pour PME, startups et organisations. Calendrier editorial, creation de contenus, animation de communaute et suivi des performances.",
    keywords: [
      "community management mali",
      "agence social media mali",
      "gestion reseaux sociaux bamako",
      "creation de contenu mali",
      "marketing digital pour PME mali",
      ...seoKeywords,
    ],
    heroTitle: "Community management au Mali pour une presence reguliere et credible",
    heroSubtitle:
      "Nous gerons vos reseaux sociaux avec une ligne editoriale claire, des contenus utiles et un suivi oriente resultats.",
    intro:
      "Cette page cible un mot-cle a concurrence moderee mais tres qualifie. Elle permet a Exelite de se positionner rapidement sur les recherches liees a la gestion des reseaux sociaux au Mali.",
    audience: [
      "PME qui veulent deleguer leur presence sociale",
      "Marques locales qui ont besoin d'une communication coherente",
      "Organisations qui publient sans strategie claire",
    ],
    deliverables: [
      "Audit de presence sociale",
      "Calendrier editorial mensuel",
      "Creation de contenus adaptes aux plateformes",
      "Animation de communaute et moderation",
      "Reporting simple avec recommandations",
    ],
    benefits: [
      "Une prise de parole plus reguliere",
      "Une image de marque plus professionnelle",
      "Des contenus alignes avec vos objectifs",
      "Un gain de temps pour vos equipes",
    ],
    process: [
      "Comprendre votre offre, vos cibles et vos objectifs",
      "Construire une ligne editoriale simple et exploitable",
      "Produire et programmer les contenus",
      "Mesurer les resultats et ajuster chaque mois",
    ],
    faq: [
      {
        question: "A qui s'adresse votre service de community management au Mali ?",
        answer:
          "Notre service s'adresse aux PME, startups, institutions et organisations qui veulent une gestion plus professionnelle de leurs reseaux sociaux.",
      },
      {
        question: "Que comprend votre community management ?",
        answer:
          "Nous prenons en charge la strategie editoriale, la creation de contenu, la publication, l'animation et le suivi des performances.",
      },
    ],
  },
  {
    slug: "creation-contenu-mali",
    shortTitle: "Creation de contenu",
    title: "Creation de contenu au Mali",
    metaTitle: "Creation de contenu Mali | Exelite",
    description:
      "Creation de contenu au Mali pour reseaux sociaux, campagnes, pages de vente et communication de marque. Une production utile, claire et adaptee a vos objectifs.",
    keywords: [
      "creation de contenu mali",
      "contenu reseaux sociaux mali",
      "copywriting mali",
      "agence social media mali",
      "marketing digital pour PME mali",
      ...seoKeywords,
    ],
    heroTitle: "Creation de contenu au Mali pour attirer, rassurer et convertir",
    heroSubtitle:
      "Exelite conçoit des contenus qui donnent de la clarte a votre message et de la coherence a votre communication digitale.",
    intro:
      "La creation de contenu est une expression plus accessible en SEO local que les requetes ultra-generiques. C'est donc une bonne porte d'entree pour generer du trafic qualifie rapidement.",
    audience: [
      "Entreprises qui n'ont pas de contenu regulier",
      "Equipes marketing qui ont besoin d'un appui creatif",
      "Marques qui veulent mieux expliquer leur offre",
    ],
    deliverables: [
      "Angles editoriaux et idees de contenus",
      "Textes pour posts, pages et campagnes",
      "Visuels et formats adaptes aux canaux",
      "Banque de contenus reutilisables",
      "Recommandations de diffusion",
    ],
    benefits: [
      "Un message plus clair pour vos prospects",
      "Plus de regularite dans la communication",
      "Des contenus plus utiles et plus memorables",
      "Une meilleure coherence entre marque et acquisition",
    ],
    process: [
      "Analyser votre offre, votre cible et vos objections",
      "Definir les themes et formats prioritaires",
      "Produire les contenus les plus utiles",
      "Optimiser les contenus selon les retours terrain",
    ],
    faq: [
      {
        question: "Quels types de contenus produisez-vous au Mali ?",
        answer:
          "Nous produisons des contenus pour reseaux sociaux, pages de services, landing pages, campagnes et supports de marque.",
      },
      {
        question: "Pourquoi travailler la creation de contenu ?",
        answer:
          "Parce qu'un bon contenu aide a etre plus visible, plus credible et plus convaincant a chaque etape du parcours client.",
      },
    ],
  },
  {
    slug: "site-vitrine-mali",
    shortTitle: "Site vitrine",
    title: "Creation de site vitrine au Mali",
    metaTitle: "Site vitrine Mali | Exelite",
    description:
      "Creation de site vitrine au Mali pour entreprises, PME et organisations. Site rapide, clair, rassurant et optimise SEO pour etre trouve sur Google.",
    keywords: [
      "site vitrine mali",
      "creation site internet mali",
      "agence web mali",
      "creation site web bamako",
      "site entreprise bamako",
      ...seoKeywords,
    ],
    heroTitle: "Creation de site vitrine au Mali pour inspirer confiance et generer des contacts",
    heroSubtitle:
      "Nous concevons des sites vitrines rapides, lisibles et structures pour mieux presenter votre activite et convertir vos visiteurs.",
    intro:
      "Le mot-cle site vitrine mali est moins encombre que les grandes requetes generalistes. C'est un excellent levier pour se positionner vite sur une intention commerciale tres claire.",
    audience: [
      "PME qui veulent une presence web professionnelle",
      "Cabinets, agences et structures de services",
      "Organisations qui ont besoin d'un site institutionnel clair",
    ],
    deliverables: [
      "Arborescence et messages cles",
      "Design responsive et parcours de conversion",
      "Pages services optimisees SEO",
      "Formulaire de contact et CTA WhatsApp",
      "Mise en ligne et optimisation technique de base",
    ],
    benefits: [
      "Une meilleure credibilite en ligne",
      "Des pages qui expliquent mieux vos services",
      "Un support commercial disponible 24h/24",
      "Une base saine pour le referencement local",
    ],
    process: [
      "Clarifier l'offre et les pages utiles",
      "Designer une structure simple et rassurante",
      "Rediger les contenus en pensant SEO et conversion",
      "Mettre en ligne puis suivre les performances",
    ],
    faq: [
      {
        question: "Pourquoi creer un site vitrine au Mali ?",
        answer:
          "Parce qu'un site vitrine permet de rassurer vos prospects, mieux presenter vos services et capter des demandes qualifiees depuis Google.",
      },
      {
        question: "Votre site vitrine est-il optimise SEO ?",
        answer:
          "Oui, nos sites vitrines sont structures pour le referencement local avec des contenus cibles, une bonne hierarchie et des balises propres.",
      },
    ],
  },
  {
    slug: "landing-page-bamako",
    shortTitle: "Landing page",
    title: "Creation de landing page a Bamako",
    metaTitle: "Landing page Bamako | Exelite",
    description:
      "Creation de landing page a Bamako pour campagnes, offres, lancements et generation de leads. Une page claire, rapide et pensee pour convertir.",
    keywords: [
      "landing page bamako",
      "page de vente bamako",
      "generation de leads mali",
      "creation site web bamako",
      "marketing digital pour PME mali",
      ...seoKeywords,
    ],
    heroTitle: "Creation de landing page a Bamako pour transformer votre trafic en demandes",
    heroSubtitle:
      "Exelite conçoit des pages de conversion dediees a une offre, une campagne ou un lancement avec un message simple et une action claire.",
    intro:
      "Landing page Bamako est un mot-cle de niche avec une forte intention. C'est typiquement le genre de requete plus facile a prendre rapidement qu'un terme ultra-large.",
    audience: [
      "Entreprises qui lancent une offre ou un service",
      "Marques qui font de la publicite digitale",
      "Equipes commerciales qui veulent plus de leads qualifies",
    ],
    deliverables: [
      "Structure de page orientee conversion",
      "Message principal, preuves et objections",
      "Formulaire ou CTA WhatsApp optimise",
      "Version mobile prioritaire",
      "Suivi des actions et recommandations",
    ],
    benefits: [
      "Un meilleur taux de conversion",
      "Une page plus claire pour vos campagnes",
      "Moins de distractions, plus d'action",
      "Des tests plus simples sur une offre donnee",
    ],
    process: [
      "Definir l'offre et l'action attendue",
      "Structurer un message court et convaincant",
      "Designer la page et simplifier le parcours",
      "Suivre les resultats et ajuster les blocs",
    ],
    faq: [
      {
        question: "Quand faut-il utiliser une landing page a Bamako ?",
        answer:
          "Une landing page est ideale pour une campagne publicitaire, un lancement d'offre, un formulaire de demande ou une prise de rendez-vous.",
      },
      {
        question: "Quelle difference avec un site vitrine ?",
        answer:
          "Le site vitrine presente globalement votre activite. La landing page, elle, concentre toute l'attention sur une seule offre et une seule conversion.",
      },
    ],
  },
  {
    slug: "identite-visuelle-bamako",
    shortTitle: "Identite visuelle",
    title: "Identite visuelle a Bamako",
    metaTitle: "Identite visuelle Bamako | Exelite",
    description:
      "Creation d'identite visuelle a Bamako pour entreprises et marques qui veulent une image plus forte, plus coherente et plus memorable.",
    keywords: [
      "identite visuelle bamako",
      "branding mali",
      "charte graphique mali",
      "image de marque bamako",
      "communication commerciale mali",
      ...seoKeywords,
    ],
    heroTitle: "Identite visuelle a Bamako pour construire une marque plus forte",
    heroSubtitle:
      "Nous aidons les entreprises a clarifier leur image, harmoniser leurs supports et renforcer leur impact visuel.",
    intro:
      "Identite visuelle Bamako et branding Mali sont des requetes plus specifiques. Elles peuvent permettre un referencement plus rapide en capitalisant sur une intention plus niche.",
    audience: [
      "Entreprises en lancement ou en repositionnement",
      "Structures qui ont une communication visuelle incoherente",
      "Marques qui veulent paraitre plus solides et memorables",
    ],
    deliverables: [
      "Direction visuelle et positionnement de marque",
      "Logo et systeme graphique",
      "Couleurs, typographies et usages",
      "Supports de communication prioritaires",
      "Guide visuel simple pour l'equipe",
    ],
    benefits: [
      "Une marque plus reconnaissable",
      "Une communication plus coherente",
      "Des supports plus professionnels",
      "Une meilleure memorisation par vos prospects",
    ],
    process: [
      "Comprendre votre activite et votre perception actuelle",
      "Definir les codes visuels les plus pertinents",
      "Construire une identite simple et durable",
      "Appliquer cette identite sur vos supports prioritaires",
    ],
    faq: [
      {
        question: "Pourquoi travailler son identite visuelle a Bamako ?",
        answer:
          "Parce qu'une identite visuelle forte aide a mieux se distinguer, a inspirer confiance et a rendre la communication plus coherente.",
      },
      {
        question: "Quelle difference entre branding et identite visuelle ?",
        answer:
          "Le branding couvre la perception globale de la marque. L'identite visuelle est la traduction graphique concrete de cette marque.",
      },
    ],
  },
];

export const servicePagesBySlug = Object.fromEntries(
  servicePages.map((page) => [page.slug, page]),
) as Record<string, ServicePage>;

export const servicesIndexSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/services#list`,
  itemListElement: servicePages.map((page, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${siteUrl}/services/${page.slug}`,
    name: page.title,
  })),
};
