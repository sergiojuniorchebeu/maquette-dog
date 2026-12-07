/**
 * Rôles de la plateforme et données de démonstration des espaces.
 * Tout est fictif : sert à montrer qui fait quoi.
 */
import type { NomIcone } from '@/components/ui';
import type { Teinte } from '@/data/chiots';

export type Role = 'client' | 'equipe' | 'admin';

export const ordreRoles: Role[] = ['client', 'equipe', 'admin'];

export const roles: Record<
    Role,
    {
        libelle: string;
        personne: string;
        teinte: Teinte;
        icone: NomIcone;
        description: string;
        menu: { libelle: string; icone: NomIcone }[];
    }
> = {
    client: {
        libelle: 'Client',
        personne: 'Camille Roux',
        teinte: 'abricot',
        icone: 'utilisateur',
        description:
            'En Europe. Réserve un chien, paie en ligne, suit son dossier et retrouve ses documents et ses photos.',
        menu: [
            { libelle: 'Mon dossier', icone: 'grille' },
            { libelle: 'Documents', icone: 'document' },
            { libelle: 'Paiements', icone: 'portefeuille' },
            { libelle: 'Photos et nouvelles', icone: 'etoile' },
            { libelle: 'Favoris', icone: 'coeur' },
        ],
    },
    equipe: {
        libelle: 'Équipe',
        personne: 'Marc Fotso',
        teinte: 'menthe',
        icone: 'patte',
        description:
            'À Yaoundé et en Europe. Publie les chiens, tient le suivi sanitaire, prépare les vols et remet le chien à l’arrivée.',
        menu: [
            { libelle: 'Tableau de bord', icone: 'grille' },
            { libelle: 'Commandes', icone: 'cloche' },
            { libelle: 'Chiens en ligne', icone: 'patte' },
            { libelle: 'Suivi sanitaire', icone: 'stethoscope' },
            { libelle: 'Vols', icone: 'camion' },
            { libelle: 'Arrivées', icone: 'lieu' },
        ],
    },
    admin: {
        libelle: 'Administrateur',
        personne: 'Nadia Kamga',
        teinte: 'lilas',
        icone: 'reglages',
        description:
            'Gère les comptes, les tarifs par pays, les paiements et le contenu du site.',
        menu: [
            { libelle: 'Vue d’ensemble', icone: 'grille' },
            { libelle: 'Utilisateurs', icone: 'groupe' },
            { libelle: 'Rôles et droits', icone: 'bouclier' },
            { libelle: 'Tarifs par pays', icone: 'lieu' },
            { libelle: 'Paiements', icone: 'portefeuille' },
        ],
    },
};

export const droits: { action: string; roles: Role[] }[] = [
    { action: 'Réserver un chien et payer', roles: ['client'] },
    {
        action: 'Suivre un dossier et ses documents',
        roles: ['client', 'equipe', 'admin'],
    },
    { action: 'Publier ou modifier un chien', roles: ['equipe', 'admin'] },
    { action: 'Enregistrer un acte sanitaire', roles: ['equipe'] },
    { action: 'Déposer un document ou des photos', roles: ['equipe'] },
    { action: 'Réserver un vol et confirmer une remise', roles: ['equipe'] },
    { action: 'Voir les paiements', roles: ['admin'] },
    { action: 'Gérer les comptes et les tarifs', roles: ['admin'] },
];

export type Etat = 'attente' | 'valide' | 'refuse';

export const demandes: {
    id: string;
    client: string;
    chiot: string;
    date: string;
    destination: string;
    etat: Etat;
}[] = [
    {
        id: 'PD-0151',
        client: 'Lucas Bernard',
        chiot: 'Caramel',
        date: '5 déc.',
        destination: 'France',
        etat: 'valide',
    },
    {
        id: 'PD-0150',
        client: 'Anke de Vries',
        chiot: 'Oslo',
        date: '4 déc.',
        destination: 'Pays-Bas',
        etat: 'valide',
    },
    {
        id: 'PD-0149',
        client: 'Giulia Conti',
        chiot: 'Pixel',
        date: '3 déc.',
        destination: 'Italie',
        etat: 'valide',
    },
    {
        id: 'PD-0148',
        client: 'Camille Roux',
        chiot: 'Simba',
        date: '12 sept.',
        destination: 'France',
        etat: 'valide',
    },
];

/** Nouvelles publiées dans les espaces clients. */
export const nouvelles = [
    { jour: 'Sam. 5', chien: 'Simba', contenu: '3 photos, poids 14 kg' },
    { jour: 'Sam. 5', chien: 'Rex', contenu: '2 photos, caisse essayée' },
    { jour: 'Ven. 4', chien: 'Luna', contenu: '4 photos, poids 9 kg' },
];

/** Expéditions suivies par la logistique. `etape` = étapes franchies sur 6. */
export const expeditions = [
    {
        chien: 'Luna',
        client: 'Sofia Müller',
        destination: 'Francfort',
        etape: 5,
        vol: 'Vol réservé, 18 déc.',
        action: 'Remise à préparer',
    },
    {
        chien: 'Rex',
        client: 'Thomas Vermeulen',
        destination: 'Bruxelles',
        etape: 5,
        vol: 'Vol réservé, 20 déc.',
        action: 'Caisse à contrôler',
    },
    {
        chien: 'Bella',
        client: 'Inês Carvalho',
        destination: 'Lisbonne',
        etape: 4,
        vol: 'À réserver',
        action: 'Certificat à demander',
    },
    {
        chien: 'Simba',
        client: 'Camille Roux',
        destination: 'Paris',
        etape: 3,
        vol: 'Dès mars 2027',
        action: 'Délai réglementaire en cours',
    },
];

export const actesSante: {
    chiot: string;
    race: string;
    acte: string;
    date: string;
    etat: Etat;
}[] = [
    {
        chiot: 'Caramel',
        race: 'Labrador',
        acte: 'Prise de sang pour titrage',
        date: '9 déc.',
        etat: 'attente',
    },
    {
        chiot: 'Praline',
        race: 'Yorkshire Terrier',
        acte: 'Vaccin contre la rage',
        date: '10 déc.',
        etat: 'attente',
    },
    {
        chiot: 'Bella',
        race: 'Beagle',
        acte: 'Examen pour certificat sanitaire',
        date: '11 déc.',
        etat: 'attente',
    },
    {
        chiot: 'Simba',
        race: 'Golden Retriever',
        acte: 'Résultat du titrage reçu',
        date: '2 déc.',
        etat: 'valide',
    },
];

export const utilisateurs: {
    nom: string;
    email: string;
    role: Role;
    depuis: string;
    actif: boolean;
}[] = [
    {
        nom: 'Nadia Kamga',
        email: 'nadia@pattedouce.example',
        role: 'admin',
        depuis: 'janv. 2024',
        actif: true,
    },
    {
        nom: 'Marc Fotso',
        email: 'marc@pattedouce.example',
        role: 'equipe',
        depuis: 'mars 2024',
        actif: true,
    },
    {
        nom: 'Estelle Ngo',
        email: 'estelle@pattedouce.example',
        role: 'equipe',
        depuis: 'mai 2024',
        actif: true,
    },
    {
        nom: 'Dr Solange Mbarga',
        email: 's.mbarga@clinique.example',
        role: 'equipe',
        depuis: 'juin 2024',
        actif: true,
    },
    {
        nom: 'Julien Petit',
        email: 'julien@pattedouce.example',
        role: 'equipe',
        depuis: 'sept. 2024',
        actif: true,
    },
    {
        nom: 'Camille Roux',
        email: 'camille.r@courriel.example',
        role: 'client',
        depuis: 'sept. 2026',
        actif: true,
    },
];

/** Encaissements par mois, en euros. */
export const ventesMensuelles = [
    { mois: 'Juil.', montant: 9800 },
    { mois: 'Août', montant: 12400 },
    { mois: 'Sept.', montant: 8600 },
    { mois: 'Oct.', montant: 15200 },
    { mois: 'Nov.', montant: 17100 },
    { mois: 'Déc.', montant: 11300 },
];
