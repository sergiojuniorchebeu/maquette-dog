/**
 * Contenu de démonstration des écrans secondaires de chaque espace :
 * une entrée de menu = un tableau. Tout est fictif.
 */
import type { Role } from '@/data/roles';

export type Ecran = {
    intro: string;
    colonnes: string[];
    lignes: string[][];
};

export const ecrans: Record<Role, Record<string, Ecran>> = {
    client: {
        Documents: {
            intro: 'Chaque pièce du dossier de Simba, déposée par l’équipe au fur et à mesure.',
            colonnes: ['Document', 'Déposé par', 'Date', 'État'],
            lignes: [
                ['Contrat de réservation', 'Équipe', '12 sept.', 'Prêt'],
                [
                    'Certificat de vaccination contre la rage',
                    'Équipe',
                    '2 oct.',
                    'Prêt',
                ],
                [
                    'Résultat du titrage (laboratoire agréé)',
                    'Équipe',
                    '2 déc.',
                    'Prêt',
                ],
                [
                    'Certificat sanitaire officiel',
                    'Équipe',
                    'Mars 2027',
                    'À venir',
                ],
                [
                    'Billet d’avion et lettre de transport',
                    'Équipe',
                    'Mars 2027',
                    'À venir',
                ],
            ],
        },
        Paiements: {
            intro: 'Trois versements, chacun lié à une étape franchie.',
            colonnes: ['Versement', 'Déclencheur', 'Montant', 'État'],
            lignes: [
                ['1 sur 3', 'À la commande', '702 €', 'Réglé'],
                ['2 sur 3', 'Au résultat du titrage', '936 €', 'Réglé'],
                ['3 sur 3', 'Avant l’embarquement', '702 €', 'À régler'],
            ],
        },
        'Photos et nouvelles': {
            intro: 'Publiées chaque semaine par l’équipe, sans que vous ayez à demander.',
            colonnes: ['Date', 'Contenu', 'Publié par'],
            lignes: [
                ['5 déc.', '3 photos, poids 14 kg', 'Marc, équipe'],
                [
                    '2 déc.',
                    'Résultat du titrage : conforme',
                    'Dr Mbarga, équipe',
                ],
                ['28 nov.', '2 photos, poids 13 kg', 'Marc, équipe'],
            ],
        },
        Favoris: {
            intro: 'Les chiens que vous avez mis de côté.',
            colonnes: ['Chien', 'Race', 'Prix du chien', 'Départ possible dès'],
            lignes: [
                ['Caramel', 'Labrador', '1 100 €', 'Avril 2027'],
                ['Nuage', 'Bichon frisé', '850 €', 'Janvier 2027'],
            ],
        },
    },
    equipe: {
        Commandes: {
            intro: 'Une commande est confirmée dès que l’acompte est payé en ligne.',
            colonnes: ['Dossier', 'Client', 'Chien', 'Pays', 'Reçue', 'État'],
            lignes: [
                [
                    'PD-0151',
                    'Lucas Bernard',
                    'Caramel',
                    'France',
                    '5 déc.',
                    'Validé',
                ],
                [
                    'PD-0150',
                    'Anke de Vries',
                    'Oslo',
                    'Pays-Bas',
                    '4 déc.',
                    'Validé',
                ],
                [
                    'PD-0149',
                    'Giulia Conti',
                    'Pixel',
                    'Italie',
                    '3 déc.',
                    'Validé',
                ],
                [
                    'PD-0148',
                    'Camille Roux',
                    'Simba',
                    'France',
                    '12 sept.',
                    'Validé',
                ],
                [
                    'PD-0147',
                    'Thomas Vermeulen',
                    'Rex',
                    'Belgique',
                    '2 juin',
                    'Validé',
                ],
            ],
        },
        Vols: {
            intro: 'Le certificat sanitaire ne vaut que dix jours : le vol se réserve en fonction.',
            colonnes: ['Chien', 'Trajet', 'Date', 'Type de vol', 'État'],
            lignes: [
                [
                    'Luna',
                    'Yaoundé vers Francfort',
                    '18 déc.',
                    'Une escale, en soute',
                    'Confirmé',
                ],
                [
                    'Rex',
                    'Yaoundé vers Bruxelles',
                    '20 déc.',
                    'Direct, en soute',
                    'Confirmé',
                ],
                [
                    'Bella',
                    'Yaoundé vers Lisbonne',
                    'Janvier 2027',
                    'Une escale, en soute',
                    'À réserver',
                ],
            ],
        },
    },
    admin: {
        Utilisateurs: {
            intro: 'Les comptes de l’équipe et des clients.',
            colonnes: ['Nom', 'Rôle', 'Basé à', 'Depuis', 'Compte'],
            lignes: [
                [
                    'Nadia Kamga',
                    'Administrateur',
                    'Yaoundé',
                    'Janv. 2024',
                    'Actif',
                ],
                ['Marc Fotso', 'Équipe', 'Yaoundé', 'Mars 2024', 'Actif'],
                ['Estelle Ngo', 'Équipe', 'Yaoundé', 'Mai 2024', 'Actif'],
                [
                    'Dr Solange Mbarga',
                    'Équipe',
                    'Yaoundé',
                    'Juin 2024',
                    'Actif',
                ],
                ['Julien Petit', 'Équipe', 'Paris', 'Sept. 2024', 'Actif'],
                ['Camille Roux', 'Client', 'Lyon', 'Sept. 2026', 'Actif'],
            ],
        },
        'Rôles et droits': {
            intro: 'Trois rôles seulement. Le détail des droits figure sur la vue d’ensemble.',
            colonnes: ['Rôle', 'Comptes', 'Accès principal'],
            lignes: [
                ['Client', '209', 'Son dossier, ses documents, ses paiements'],
                ['Équipe', '4', 'Chiens, suivi sanitaire, vols, arrivées'],
                ['Administrateur', '1', 'Comptes, tarifs, paiements'],
            ],
        },
        'Tarifs par pays': {
            intro: 'Le forfait d’export affiché sur le site, modifiable ici.',
            colonnes: [
                'Pays',
                'Aéroport d’arrivée',
                'Forfait d’export',
                'Livraison à domicile',
            ],
            lignes: [
                ['France', 'Paris-Charles-de-Gaulle', '890 €', '180 €'],
                ['Belgique', 'Bruxelles-Zaventem', '890 €', '180 €'],
                ['Allemagne', 'Francfort', '940 €', '180 €'],
                ['Pays-Bas', 'Amsterdam-Schiphol', '920 €', '180 €'],
                ['Espagne', 'Madrid-Barajas', '940 €', '180 €'],
                ['Italie', 'Rome-Fiumicino', '960 €', '180 €'],
                ['Portugal', 'Lisbonne', '960 €', '180 €'],
            ],
        },
        Paiements: {
            intro: 'Les versements reçus et attendus.',
            colonnes: ['Dossier', 'Client', 'Versement', 'Montant', 'État'],
            lignes: [
                ['PD-0148', 'Camille Roux', '2 sur 3', '936 €', 'Réglé'],
                ['PD-0147', 'Thomas Vermeulen', '3 sur 3', '627 €', 'Réglé'],
                ['PD-0146', 'Sofia Müller', '3 sur 3', '762 €', 'Réglé'],
                ['PD-0148', 'Camille Roux', '3 sur 3', '702 €', 'En attente'],
            ],
        },
    },
};
