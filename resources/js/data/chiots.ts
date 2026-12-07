/**
 * Données de démonstration de la maquette.
 * Tout est fictif (noms, prix, coordonnées) et sera remplacé par le contenu du client.
 */

export type Teinte =
    | 'abricot'
    | 'ciel'
    | 'citron'
    | 'menthe'
    | 'lilas'
    | 'rose';
export type Statut = 'disponible' | 'reserve' | 'bientot';
export type Taille = 'Petit' | 'Moyen' | 'Grand';
export type Sexe = 'Mâle' | 'Femelle';

export type Chiot = {
    slug: string;
    nom: string;
    race: string;
    raceSlug: string;
    sexe: Sexe;
    age: string;
    taille: Taille;
    poidsAdulte: string;
    robe: string;
    /** Prix du chien seul, en euros (hors forfait d'export). */
    prix: number;
    statut: Statut;
    teinte: Teinte;
    photos: string[];
    resume: string;
    description: string;
    temperament: { energie: number; sociabilite: number; education: number };
    /** Nombre d'étapes du dossier d'export déjà franchies (0 à 6). */
    dossier: number;
    /** Première date de départ possible, compte tenu des délais sanitaires. */
    depart: string;
    /** Race à museau court : transport aérien soumis à conditions. */
    museauCourt?: boolean;
};

export const site = {
    nom: 'Patte Douce',
    ville: 'Yaoundé',
    pays: 'Cameroun',
    adresse: 'Bastos, Yaoundé, Cameroun',
    telephone: '+237 6 00 00 00 00',
    email: 'bonjour@pattedouce.example',
    horaires: 'Du lundi au samedi, 9 h à 18 h (heure de Yaoundé)',
    acompte: 0.3,
    ageMinimum: '7 mois',
};

/** Pays livrés et forfait d'export correspondant, en euros. */
export const destinations = [
    {
        code: 'FR',
        pays: 'France',
        aeroport: 'Paris-Charles-de-Gaulle',
        forfait: 890,
    },
    {
        code: 'BE',
        pays: 'Belgique',
        aeroport: 'Bruxelles-Zaventem',
        forfait: 890,
    },
    { code: 'DE', pays: 'Allemagne', aeroport: 'Francfort', forfait: 940 },
    {
        code: 'NL',
        pays: 'Pays-Bas',
        aeroport: 'Amsterdam-Schiphol',
        forfait: 920,
    },
    { code: 'ES', pays: 'Espagne', aeroport: 'Madrid-Barajas', forfait: 940 },
    { code: 'IT', pays: 'Italie', aeroport: 'Rome-Fiumicino', forfait: 960 },
    { code: 'PT', pays: 'Portugal', aeroport: 'Lisbonne', forfait: 960 },
];

export const forfaitDepuis = Math.min(...destinations.map((d) => d.forfait));

/** Ce que couvre le forfait d'export. */
export const forfaitComprend = [
    'Puce électronique et passeport',
    'Vaccin contre la rage et titrage des anticorps',
    'Certificat sanitaire officiel',
    'Caisse de transport aux normes aériennes',
    'Billet d’avion et formalités de départ',
    'Contrôle vétérinaire à l’arrivée',
];

/** Les six étapes d'un dossier, de la commande à la remise. */
export const etapesExport = [
    {
        titre: 'Commande',
        duree: 'Jour 1',
        texte: 'Vous choisissez un chien et réglez l’acompte de 30 % en ligne. Votre dossier s’ouvre aussitôt.',
    },
    {
        titre: 'Puce et vaccin',
        duree: 'Dès 12 semaines',
        texte: 'Le chien reçoit sa puce électronique, puis son vaccin contre la rage.',
    },
    {
        titre: 'Titrage des anticorps',
        duree: '30 jours après le vaccin',
        texte: 'Une prise de sang, analysée par un laboratoire agréé par l’Union européenne, prouve que le vaccin a pris.',
    },
    {
        titre: 'Délai réglementaire',
        duree: '3 mois',
        texte: 'L’Union européenne impose trois mois entre la prise de sang et l’arrivée. Des photos arrivent chaque semaine dans votre espace.',
    },
    {
        titre: 'Certificat et vol',
        duree: '10 jours avant le départ',
        texte: 'Les services vétérinaires officiels signent le certificat sanitaire. Nous réservons le vol et la caisse.',
    },
    {
        titre: 'Arrivée et remise',
        duree: 'Jour du vol',
        texte: 'Contrôle vétérinaire à l’aéroport d’arrivée, puis remise en main propre ou livraison à domicile.',
    },
];

const photo = (nom: string) => `/images/chiens/${nom}.jpg`;

export const teintes: Record<Teinte, string> = {
    abricot: 'bg-abricot',
    ciel: 'bg-ciel',
    citron: 'bg-citron',
    menthe: 'bg-menthe',
    lilas: 'bg-lilas',
    rose: 'bg-rose',
};

export const libelleStatut: Record<Statut, string> = {
    disponible: 'À réserver',
    reserve: 'Réservé',
    bientot: 'Prochaine portée',
};

export const chiots: Chiot[] = [
    {
        slug: 'simba',
        nom: 'Simba',
        race: 'Golden Retriever',
        raceSlug: 'golden-retriever',
        sexe: 'Mâle',
        age: '4 mois',
        taille: 'Grand',
        poidsAdulte: '30 à 34 kg',
        robe: 'Dorée claire',
        prix: 1450,
        statut: 'reserve',
        teinte: 'abricot',
        photos: [
            photo('golden-chiot'),
            photo('golden-chiot-3'),
            photo('golden-adulte'),
        ],
        resume: 'Calme, câlin, déjà très à l’aise avec les enfants.',
        description:
            'Simba est le plus posé de sa portée. Il vient volontiers vers les visiteurs, dort toute la nuit et a déjà commencé l’apprentissage de la propreté. Un compagnon idéal pour une première adoption en famille. Ses deux parents sont inscrits au livre des origines.',
        temperament: { energie: 3, sociabilite: 5, education: 5 },
        dossier: 3,
        depart: 'mars 2027',
    },
    {
        slug: 'naya',
        nom: 'Naya',
        race: 'Golden Retriever',
        raceSlug: 'golden-retriever',
        sexe: 'Femelle',
        age: '4 mois',
        taille: 'Grand',
        poidsAdulte: '27 à 31 kg',
        robe: 'Dorée',
        prix: 1450,
        statut: 'reserve',
        teinte: 'citron',
        photos: [photo('golden-chiot-2'), photo('golden-fleur')],
        resume: 'Curieuse et joueuse, la plus vive de la portée.',
        description:
            'Naya explore tout et apprend vite. Elle sera heureuse dans un foyer actif, avec un jardin ou des sorties quotidiennes.',
        temperament: { energie: 4, sociabilite: 5, education: 4 },
        dossier: 3,
        depart: 'mars 2027',
    },
    {
        slug: 'oslo',
        nom: 'Oslo',
        race: 'Bouledogue français',
        raceSlug: 'bouledogue-francais',
        sexe: 'Mâle',
        age: '5 mois',
        taille: 'Petit',
        poidsAdulte: '10 à 13 kg',
        robe: 'Fauve bleu',
        prix: 1900,
        statut: 'disponible',
        teinte: 'ciel',
        photos: [photo('bouledogue')],
        resume: 'Petit gabarit, grand caractère, parfait en appartement.',
        description:
            'Oslo est affectueux et peu aboyeur. Il se contente de courtes promenades et adore la compagnie. Ses parents sont testés pour les affections respiratoires courantes de la race. Son vol se fait en cabine pressurisée, hors saison chaude.',
        temperament: { energie: 2, sociabilite: 4, education: 3 },
        dossier: 3,
        depart: 'février 2027',
        museauCourt: true,
    },
    {
        slug: 'rex',
        nom: 'Rex',
        race: 'Berger allemand',
        raceSlug: 'berger-allemand',
        sexe: 'Mâle',
        age: '7 mois',
        taille: 'Grand',
        poidsAdulte: '34 à 40 kg',
        robe: 'Noir et feu, poil long',
        prix: 1200,
        statut: 'disponible',
        teinte: 'menthe',
        photos: [photo('berger-allemand')],
        resume: 'Attentif et protecteur, bases d’éducation acquises.',
        description:
            'Rex connaît déjà le rappel, la marche en laisse et le assis. Très attaché à son entourage, il lui faut de l’espace et une activité régulière.',
        temperament: { energie: 5, sociabilite: 3, education: 5 },
        dossier: 5,
        depart: 'décembre 2026',
    },
    {
        slug: 'luna',
        nom: 'Luna',
        race: 'Husky sibérien',
        raceSlug: 'husky-siberien',
        sexe: 'Femelle',
        age: '8 mois',
        taille: 'Moyen',
        poidsAdulte: '18 à 23 kg',
        robe: 'Gris et blanc, yeux bleus',
        prix: 1600,
        statut: 'disponible',
        teinte: 'lilas',
        photos: [photo('husky'), photo('husky-2')],
        resume: 'Regard bleu, énergie débordante, très sociable.',
        description:
            'Luna a terminé son délai réglementaire : elle peut prendre l’avion ce mois-ci. Elle a besoin de longues sorties et d’un climat frais, qu’elle trouvera en Europe.',
        temperament: { energie: 5, sociabilite: 4, education: 3 },
        dossier: 5,
        depart: 'décembre 2026',
    },
    {
        slug: 'tyson',
        nom: 'Tyson',
        race: 'Rottweiler',
        raceSlug: 'rottweiler',
        sexe: 'Mâle',
        age: '9 mois',
        taille: 'Grand',
        poidsAdulte: '45 à 50 kg',
        robe: 'Noir et feu',
        prix: 1300,
        statut: 'disponible',
        teinte: 'abricot',
        photos: [photo('rottweiler')],
        resume: 'Solide, équilibré, bien socialisé depuis tout petit.',
        description:
            'Tyson est calme à la maison et vigilant dehors. Il convient à un maître expérimenté, prêt à poursuivre son éducation.',
        temperament: { energie: 3, sociabilite: 3, education: 4 },
        dossier: 5,
        depart: 'décembre 2026',
    },
    {
        slug: 'caramel',
        nom: 'Caramel',
        race: 'Labrador',
        raceSlug: 'labrador',
        sexe: 'Mâle',
        age: '4 mois',
        taille: 'Grand',
        poidsAdulte: '29 à 36 kg',
        robe: 'Sable',
        prix: 1100,
        statut: 'disponible',
        teinte: 'citron',
        photos: [photo('labrador'), photo('labrador-2')],
        resume: 'Gourmand, doux et toujours prêt à jouer.',
        description:
            'Caramel est un chiot facile, très tourné vers l’humain. Il aime l’eau et rapporte déjà sa balle.',
        temperament: { energie: 4, sociabilite: 5, education: 5 },
        dossier: 2,
        depart: 'avril 2027',
    },
    {
        slug: 'bella',
        nom: 'Bella',
        race: 'Beagle',
        raceSlug: 'beagle',
        sexe: 'Femelle',
        age: '7 mois',
        taille: 'Moyen',
        poidsAdulte: '9 à 11 kg',
        robe: 'Tricolore',
        prix: 950,
        statut: 'disponible',
        teinte: 'menthe',
        photos: [photo('beagle')],
        resume: 'Joyeuse et sociable, s’entend avec tout le monde.',
        description:
            'Bella vit en meute depuis sa naissance et s’entend très bien avec les autres chiens. Son flair la rend un peu têtue en promenade.',
        temperament: { energie: 4, sociabilite: 5, education: 3 },
        dossier: 4,
        depart: 'janvier 2027',
    },
    {
        slug: 'biscuit',
        nom: 'Biscuit',
        race: 'Welsh Corgi',
        raceSlug: 'welsh-corgi',
        sexe: 'Mâle',
        age: '6 semaines',
        taille: 'Petit',
        poidsAdulte: '10 à 12 kg',
        robe: 'Fauve et blanc',
        prix: 1800,
        statut: 'bientot',
        teinte: 'rose',
        photos: [photo('corgi'), photo('corgi-2')],
        resume: 'Petites pattes, grandes oreilles, intelligence vive.',
        description:
            'Biscuit vient de naître. Sa réservation est ouverte : il sera vacciné à douze semaines et pourra voyager au printemps.',
        temperament: { energie: 4, sociabilite: 4, education: 4 },
        dossier: 0,
        depart: 'juin 2027',
    },
    {
        slug: 'onyx',
        nom: 'Onyx',
        race: 'Carlin',
        raceSlug: 'carlin',
        sexe: 'Mâle',
        age: '5 mois',
        taille: 'Petit',
        poidsAdulte: '6 à 8 kg',
        robe: 'Noire',
        prix: 900,
        statut: 'disponible',
        teinte: 'citron',
        photos: [photo('carlin')],
        resume: 'Pot de colle attachant, parfait en appartement.',
        description:
            'Onyx suit son maître partout et s’adapte à tous les rythmes de vie. Il craint la forte chaleur : son vol est programmé de nuit, hors saison chaude.',
        temperament: { energie: 2, sociabilite: 5, education: 3 },
        dossier: 3,
        depart: 'février 2027',
        museauCourt: true,
    },
    {
        slug: 'praline',
        nom: 'Praline',
        race: 'Yorkshire Terrier',
        raceSlug: 'yorkshire-terrier',
        sexe: 'Femelle',
        age: '3 mois',
        taille: 'Petit',
        poidsAdulte: '2 à 3 kg',
        robe: 'Noir et feu',
        prix: 800,
        statut: 'disponible',
        teinte: 'rose',
        photos: [photo('yorkshire')],
        resume: 'Toute petite, très vive, ne perd pas ses poils.',
        description:
            'Praline est une petite chienne pleine d’assurance. Son poil demande un brossage régulier, que nous vous montrons le jour du départ.',
        temperament: { energie: 3, sociabilite: 4, education: 3 },
        dossier: 1,
        depart: 'mai 2027',
    },
    {
        slug: 'indy',
        nom: 'Indy',
        race: 'Berger australien',
        raceSlug: 'berger-australien',
        sexe: 'Femelle',
        age: '5 semaines',
        taille: 'Moyen',
        poidsAdulte: '18 à 25 kg',
        robe: 'Bleu merle',
        prix: 1700,
        statut: 'bientot',
        teinte: 'ciel',
        photos: [photo('berger-australien'), photo('berger-australien-2')],
        resume: 'Yeux vairons, très intelligente, faite pour le sport.',
        description:
            'Indy fait partie de la prochaine portée à partir. Elle conviendra à une famille sportive, prête à l’occuper tous les jours.',
        temperament: { energie: 5, sociabilite: 4, education: 5 },
        dossier: 0,
        depart: 'juin 2027',
    },
    {
        slug: 'pixel',
        nom: 'Pixel',
        race: 'Jack Russell',
        raceSlug: 'jack-russell',
        sexe: 'Mâle',
        age: '4 mois',
        taille: 'Petit',
        poidsAdulte: '6 à 8 kg',
        robe: 'Blanc et fauve',
        prix: 650,
        statut: 'disponible',
        teinte: 'lilas',
        photos: [photo('jack-russell'), photo('jack-russell-2')],
        resume: 'Infatigable, malin et très joueur.',
        description:
            'Pixel est un concentré d’énergie. Il lui faut des jeux, des balades et un maître qui a de l’humour.',
        temperament: { energie: 5, sociabilite: 4, education: 4 },
        dossier: 2,
        depart: 'avril 2027',
    },
    {
        slug: 'nuage',
        nom: 'Nuage',
        race: 'Bichon frisé',
        raceSlug: 'bichon-frise',
        sexe: 'Mâle',
        age: '6 mois',
        taille: 'Petit',
        poidsAdulte: '4 à 6 kg',
        robe: 'Blanche',
        prix: 850,
        statut: 'disponible',
        teinte: 'menthe',
        photos: [photo('bichon')],
        resume: 'Boule de poils joyeuse, idéale avec les enfants.',
        description:
            'Nuage est gai, propre et peu allergisant. Il aime autant courir dans le jardin que dormir sur le canapé.',
        temperament: { energie: 3, sociabilite: 5, education: 4 },
        dossier: 4,
        depart: 'janvier 2027',
    },
];

export const races = [
    ...new Map(
        chiots.map((c) => [
            c.raceSlug,
            {
                slug: c.raceSlug,
                nom: c.race,
                photo: c.photos[0],
                teinte: c.teinte,
            },
        ]),
    ).values(),
].map((race) => ({
    ...race,
    nombre: chiots.filter((c) => c.raceSlug === race.slug).length,
}));

/** Avis de démonstration : à remplacer par de vrais avis clients avant toute mise en ligne. */
export const temoignages = [
    {
        nom: 'Camille R.',
        photo: '/images/chiens/golden-adulte.jpg',
        lieu: 'Lyon, France',
        chien: 'Golden Retriever',
        teinte: 'abricot' as Teinte,
        texte: 'Je voyais chaque étape dans mon espace : la puce, le vaccin, le résultat du laboratoire. Le jour du vol, tout correspondait aux documents reçus.',
    },
    {
        nom: 'Thomas V.',
        photo: '/images/chiens/berger-allemand.jpg',
        lieu: 'Bruxelles, Belgique',
        chien: 'Berger allemand',
        teinte: 'ciel' as Teinte,
        texte: 'Les photos chaque semaine pendant les trois mois d’attente ont fait la différence. Nous connaissions déjà notre chien à son arrivée.',
    },
    {
        nom: 'Sofia M.',
        photo: '/images/chiens/bichon.jpg',
        lieu: 'Munich, Allemagne',
        chien: 'Bichon frisé',
        teinte: 'menthe' as Teinte,
        texte: 'Le contrôle vétérinaire à l’aéroport s’est fait en vingt minutes, le dossier était complet. Le paiement en trois fois nous a aidés.',
    },
];

export const faq = [
    {
        question: 'Pourquoi mon chien ne peut-il pas partir tout de suite ?',
        reponse:
            'L’Union européenne exige un vaccin contre la rage, une prise de sang de contrôle au moins 30 jours plus tard, puis trois mois d’attente. Un chien arrive donc en Europe à 7 mois au plus tôt.',
    },
    {
        question: 'Comment être sûr que le chien existe et m’attend ?',
        reponse:
            'Vous recevez des photos datées chaque semaine dans votre espace. Son numéro de puce figure sur tous les documents, que vous pouvez vérifier vous-même.',
    },
    {
        question: 'Que comprend le prix ?',
        reponse:
            'Le prix du chien, plus un forfait d’export selon votre pays : puce, passeport, vaccin, titrage, certificat officiel, caisse, billet d’avion et contrôle à l’arrivée.',
    },
    {
        question: 'Comment se passe le paiement ?',
        reponse:
            'En trois fois : 30 % à la commande, 40 % à la réception du résultat du titrage, 30 % avant l’embarquement. Par virement ou par carte.',
    },
    {
        question: 'Que se passe-t-il si le chien ne peut pas voyager ?',
        reponse:
            'Si le titrage est insuffisant, le vaccin est refait à nos frais et le départ décalé. Si le chien est déclaré inapte au voyage, vous êtes remboursé intégralement.',
    },
    {
        question: 'Livrez-vous toutes les races dans tous les pays ?',
        reponse:
            'Non. Certaines races sont interdites ou réglementées selon le pays, et les chiens à museau court voyagent sous conditions. Nous vous le disons avant toute commande.',
    },
];

export const formatPrix = (montant: number) =>
    `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
        .format(montant)
        .replace(/\u202f|\u00a0/g, ' ')} €`;

export const trouverChiot = (slug: string) =>
    chiots.find((c) => c.slug === slug);
