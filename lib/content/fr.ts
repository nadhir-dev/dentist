import { imagePaths } from "./shared";
import type { Dictionary } from "./types";

/**
 * French dictionary.
 *
 * DRAFT TRANSLATION — TODO(needsReview): every string in this file, in
 * particular the medical and marketing copy below, must be reviewed by a
 * native French speaker at the clinic before launch.
 */
export const fr: Dictionary = {
  locale: "fr",
  dir: "ltr",
  meta: {
    title: "Cabinet dentaire Sidra — Hydra, Alger",
    description:
      "Cabinet dentaire Sidra à Hydra, Alger : orthodontie invisible, dentisterie esthétique, implants dentaires et soins haut de gamme pensés pour votre sourire.",
  },
  brand: {
    name: "Sidra",
    tagline: "Dentaire",
    homeLabel: "Cabinet dentaire Sidra — Accueil",
  },
  nav: {
    label: "Navigation principale",
    items: [
      { href: "#about", label: "À propos" },
      { href: "#services", label: "Services" },
      { href: "#specialists", label: "Praticiens" },
      { href: "#calculator", label: "Estimateur de soins" },
      { href: "#testimonials", label: "Témoignages" },
    ],
    contactCta: "Nous contacter",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    skipToContent: "Aller au contenu",
  },
  localeSwitch: {
    label: "Passer en arabe",
    short: "AR",
  },
  hero: {
    lines: [
      "Tous les sourires",
      "n'ont pas besoin",
      "d'être réparés,",
      "certains ont besoin",
      "d'une vision",
    ],
    subtext:
      "Un cabinet spécialisé en orthodontie et en dentisterie esthétique qui façonne des sourires assurés pour celles et ceux qui n'acceptent rien de moins que l'excellence.",
    sideTitle: ["Des soins d'exception", "pensés pour vous"],
    cta: "Prendre rendez-vous",
    toothAlt: "Modèle 3D d'une dent en verre bleu translucide",
    watermark: "Cabinet dentaire Sidra — Douceur. Précision.",
  },
  about: {
    eyebrow: "À propos",
    title: "Révélez l'excellence. Découvrez la différence Sidra.",
    body: "Au cabinet Sidra, nous croyons que votre sourire mérite plus que des soins : il mérite d'être célébré. Nos experts vous accueillent dans une atmosphère sereine, digne d'un spa, avec les traitements esthétiques et orthodontiques les plus récents, au cœur d'Hydra.",
    imageAlt: "Salle de soins moderne du cabinet Sidra",
    stats: [
      { id: "years", value: "+15", label: "années d'excellence" },
      { id: "satisfaction", value: "98 %", label: "de patients satisfaits" },
      { id: "smiles", value: "+5000", label: "sourires transformés" },
      { id: "specialists", value: "17", label: "praticiens certifiés" },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Des soins experts pour chaque sourire",
    body: "Une gamme complète de traitements conçus pour renforcer votre santé, votre confiance et votre beauté naturelle.",
    cta: "Prendre rendez-vous",
    items: [
      {
        id: "cosmetic",
        title: "Dentisterie esthétique",
        description:
          "Facettes en céramique et restaurations esthétiques délicates pour un sourire naturel et harmonieux.",
        image: imagePaths.heroTooth,
        imageAlt: "Dentisterie esthétique",
        blend: true,
      },
      {
        id: "orthodontics",
        title: "Orthodontie",
        description:
          "Aligneurs transparents et appareils modernes pour corriger l'occlusion grâce à un plan numérique précis, adapté à votre quotidien.",
        image: imagePaths.serviceOrthodontics,
        imageAlt: "Orthodontie",
      },
      {
        id: "implants",
        title: "Implants dentaires",
        description:
          "Implants en titane de dernière génération pour retrouver confort de mastication et esthétique, en toute sécurité.",
        image: imagePaths.serviceImplants,
        imageAlt: "Implants dentaires",
      },
      {
        id: "whitening",
        title: "Blanchiment dentaire",
        description:
          "Blanchiment professionnel au cabinet pour effacer les taches et révéler l'éclat de vos dents en une séance.",
        image: imagePaths.serviceWhitening,
        imageAlt: "Blanchiment dentaire",
      },
      {
        id: "surgery",
        title: "Chirurgie dentaire",
        description:
          "Chirurgie buccale et dentaire de précision, de l'extraction des dents de sagesse à la greffe osseuse, selon les protocoles les plus stricts.",
        image: imagePaths.serviceSurgery,
        imageAlt: "Chirurgie dentaire",
      },
    ],
  },
  specialists: {
    eyebrow: "Praticiens",
    title: "Découvrez les esprits derrière votre sourire",
    body: "Notre équipe de praticiens passionnés allie précision, bienveillance et sens artistique dans chaque traitement, pour des soins personnalisés et complets.",
    cta: "Voir tous les praticiens",
    moreCount: "+14",
    prevLabel: "Praticien précédent",
    nextLabel: "Praticien suivant",
    avatarsAlt: ["", "", ""],
    doctors: {
      karim: {
        id: "karim",
        name: "Dr Karim Mansouri",
        specialty: "Orthodontie",
        bio: "Spécialiste de l'orthodontie invisible et de l'harmonisation du sourire, fort de 12 ans d'expérience.",
        image: imagePaths.doctorKarim,
        imageAlt: "Dr Karim Mansouri",
      },
      lina: {
        id: "lina",
        name: "Dr Lina Benali",
        specialty: "Dentisterie esthétique",
        bio: "Elle conçoit des transformations esthétiques naturelles grâce à des facettes en porcelaine d'une grande finesse.",
        image: imagePaths.doctorLina,
        imageAlt: "Dr Lina Benali",
      },
      sara: {
        id: "sara",
        name: "Dr Sara Kasmi",
        specialty: "Endodontie",
        bio: "Spécialiste de l'endodontie microscopique, alliant une précision extrême au confort total du patient.",
        image: imagePaths.doctorSara,
        imageAlt: "Dr Sara Kasmi",
      },
    },
  },
  calculator: {
    eyebrow: "Estimateur de soins",
    title: "Planifiez le parcours de votre sourire",
    body: "Estimez le coût et la durée prévisionnelle de votre traitement selon vos objectifs. Interactif. Gratuit. Personnalisé.",
    goalStep: "01. Choisissez votre objectif",
    methodStep: "02. Approche privilégiée",
    loyaltyStep: "03. Programme de fidélité",
    teethStep: "04. Sélectionnez les dents",
    goals: {
      straighten: "Des dents plus alignées",
      replace: "Remplacer une dent manquante",
      whiten: "Blanchir le sourire",
      makeover: "Rajeunissement complet du sourire",
    },
    methods: {
      aligners: { tab: "Aligneurs", name: "Gouttières transparentes" },
      veneers: { tab: "Facettes", name: "Facettes en porcelaine" },
      implant: { tab: "Implants", name: "Implants dentaires" },
    },
    loyalty: {
      member: "Patient(e) du cabinet Sidra",
      new: "Nouveau patient",
    },
    allTeeth: "Toutes",
    selectHint: "Touchez une dent pour la sélectionner ou la désélectionner",
    selectionCount: "Sélection : {count} / 28",
    archAria: "Schéma dentaire interactif",
    toothAria: "Dent n° {n}",
    resultTitle: "Estimation",
    complexityLabel: "Complexité du traitement",
    complexityNote: "Estimation préliminaire",
    durationLabel: "Durée prévisionnelle",
    durationNote: "À confirmer lors du bilan",
    doctorsTitle: "Praticiens recommandés",
    planTitle: "Plan recommandé",
    costLabel: "Coût estimé",
    discountNote: "Remise fidélité : {percent} %",
    costTemplate: "{min} – {max} {currency}",
    currency: "DA",
    disclaimer:
      "Estimations indicatives fournies à titre d'information uniquement ; elles peuvent varier après l'examen clinique.",
    plans: {
      aligners: [
        "Scan numérique 3D des arcades",
        "Plan de traitement par gouttières sur mesure",
        "Contention pour stabiliser le résultat",
      ],
      veneers: [
        "Conception numérique du sourire",
        "Préparation douce et respectueuse de l'émail",
        "Facettes en porcelaine sur mesure",
      ],
      implant: [
        "Planification tridimensionnelle",
        "Pose d'implant guidée par ordinateur",
        "Couronne céramique sur mesure",
      ],
    },
    durationForms: {
      days: {
        zero: "moins d'un jour",
        one: "un jour",
        two: "deux jours",
        few: "{n} jours",
        many: "{n} jours",
        other: "{n} jours",
      },
      weeks: {
        zero: "moins d'une semaine",
        one: "une semaine",
        two: "deux semaines",
        few: "{n} semaines",
        many: "{n} semaines",
        other: "{n} semaines",
      },
      months: {
        zero: "moins d'un mois",
        one: "un mois",
        two: "deux mois",
        few: "{n} mois",
        many: "{n} mois",
        other: "{n} mois",
      },
    },
  },
  testimonials: {
    eyebrow: "Témoignages",
    title: "De vraies histoires. De vrais sourires.",
    body: "Rien n'est plus parlant que les mots de celles et ceux qui ont vécu la transformation naturelle de leur sourire à nos côtés.",
    illustrativeBadge: "Illustration",
    illustrativeNote:
      "Les images présentées sont illustratives et ne correspondent pas à l'état réel de la patiente avant et après le traitement.",
    beforeLabel: "Avant",
    afterLabel: "Après",
    dragLabel: "Glisser",
    sliderAria: "Comparaison avant / après traitement",
    whatWeDid: "Ce que nous avons fait",
    beforeAlt: "Image d'illustration avant le traitement",
    afterAlt: "Image d'illustration après le traitement",
    portraitAlt: "Portrait d'illustration d'une patiente après le traitement",
    stories: [
      {
        id: "cosmetic",
        tab: "Dentisterie esthétique",
        title: "La transformation du sourire de Yasmine",
        body: "Yasmine complexait à cause des espaces et de l'irrégularité de ses dents. Elle rêvait d'un sourire plus lumineux, naturel et fidèle à elle-même, sans excès.",
        bullets: [
          "Conception du sourire par simulation numérique",
          "Préparation ultra-douce pour préserver l'émail",
        ],
      },
      {
        id: "orthodontics",
        tab: "Orthodontie",
        title: "Le parcours d'Amin en orthodontie invisible",
        body: "Amin souhaitait corriger l'encombrement de ses dents de devant sans porter de bagues métalliques visibles au travail.",
        bullets: [
          "Empreinte numérique 3D sans pâte d'empreinte",
          "Gouttières transparentes confortables portées 7 mois",
        ],
      },
      {
        id: "implants",
        tab: "Implants dentaires",
        title: "Karim retrouve son sourire grâce à l'implant",
        body: "Après la perte de deux molaires, Karim a retrouvé le plaisir de mâcher et de sourire en toute confiance, sans douleur.",
        bullets: [
          "Planification chirurgicale guidée par laser",
          "Couronne céramique assortie à la teinte naturelle",
        ],
      },
      {
        id: "whitening",
        tab: "Blanchiment dentaire",
        title: "L'éclat de Salma en une seule séance",
        body: "À l'approche de son mariage, Salma a obtenu un éclaircissement naturel de trois teintes sans sensibilité dentaire.",
        bullets: [
          "Protection complète des gencives avant la séance",
          "Blanchiment au laser froid en 45 minutes",
        ],
      },
    ],
  },
  booking: {
    eyebrow: "Consultation",
    title: "Faites le premier pas",
    body: "Choisissez la date et le type de soin souhaité, nous nous occupons du reste avec le plus grand soin.",
    nameLabel: "Nom complet",
    namePlaceholder: "Saisissez votre nom complet",
    phoneLabel: "Téléphone",
    phonePlaceholder: "+213 550 00 00 00",
    serviceLabel: "Soin souhaité",
    servicePlaceholder: "Choisissez un soin",
    serviceOptions: [
      "Dentisterie esthétique",
      "Orthodontie invisible",
      "Implants dentaires",
      "Blanchiment dentaire",
      "Chirurgie dentaire",
    ],
    dateLabel: "Date souhaitée",
    submit: "Envoyer la demande",
    privacy: "En cliquant, vous acceptez notre politique de confidentialité",
    errors: {
      name: "Veuillez saisir votre nom complet.",
      phone: "Veuillez saisir un numéro de téléphone valide.",
      service: "Veuillez choisir un soin.",
      date: "Veuillez choisir une date valide.",
    },
    notActiveTitle: "La réservation en ligne n'est pas encore active.",
    notActiveBody:
      "Le service de rendez-vous en ligne est en cours de mise en place. Pour prendre rendez-vous dès maintenant, contactez le cabinet par téléphone au {phone}.",
    callCta: "Appeler le cabinet",
  },
  footer: {
    navTitle: "Liens rapides",
    about: "À propos",
    contactTitle: "Contact",
    hoursTitle: "Horaires",
    hoursWeek: "Samedi – Jeudi : 09h00 – 19h00",
    hoursFriday: "Vendredi : fermé",
    address: "14 rue Sidi Yahia, Hydra, Alger",
    followTitle: "Suivez-nous",
    socialsSoon: "Bientôt",
    copyright: "© 2026 Cabinet dentaire Sidra — Alger",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
  },
  notFound: {
    title: "Page introuvable",
    body: "Impossible de trouver la page que vous recherchez.",
    back: "Retour à l'accueil",
  },
};

/** Strings the clinic should confirm before the French page goes live. */
export const FR_NEEDS_REVIEW = [
  "Toutes les traductions (relecture par un francophone natif du cabinet).",
  "Terminologie médicale : « endodontie », « gouttières transparentes », « facettes en porcelaine ».",
  "Coordonnées, horaires et adresse (valeurs de démonstration).",
  "Mentions « Illustration » des photos avant/après.",
] as const;
