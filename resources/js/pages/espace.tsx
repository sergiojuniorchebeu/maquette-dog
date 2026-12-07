import { Head, Link } from '@inertiajs/react';
import { Children, cloneElement, isValidElement, useState } from 'react';
import type { ReactNode } from 'react';
import { Compteur, Revele } from '@/components/animations';
import { Logo } from '@/components/mise-en-page';
import { Bouton, Icone } from '@/components/ui';
import {
    chiots,
    destinations,
    etapesExport,
    formatPrix,
    libelleStatut,
    site,
    trouverChiot,
    teintes,
} from '@/data/chiots';
import { FriseDossier } from '@/pages/chiots/fiche';
import {
    actesSante,
    demandes,
    droits,
    expeditions,
    ordreRoles,
    roles,
    utilisateurs,
    ventesMensuelles,
    nouvelles,
} from '@/data/roles';
import type { Etat, Role } from '@/data/roles';
import { ecrans } from '@/data/ecrans';
import type { Ecran } from '@/data/ecrans';
import { cn } from '@/lib/utils';

/* ---------- Briques communes ---------- */

function Carte({
    titre,
    action,
    children,
    className,
}: {
    titre?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    return (
        <Revele
            className={cn('min-w-0 rounded-carte bg-papier p-6', className)}
        >
            {titre && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-normal">{titre}</h2>
                    {action}
                </div>
            )}
            {children}
        </Revele>
    );
}

function Indicateurs({
    items,
}: {
    items: {
        libelle: string;
        valeur: number;
        suffixe?: string;
        note: string;
    }[];
}) {
    return (
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {items.map((item, i) => (
                <Revele
                    key={item.libelle}
                    delai={i * 80}
                    className="rounded-carte bg-papier p-4 sm:p-6"
                >
                    <p className="text-sm text-gris">{item.libelle}</p>
                    <p className="mt-2 text-[26px] leading-tight font-light tracking-tight whitespace-nowrap sm:mt-3 sm:text-[32px]">
                        <Compteur valeur={item.valeur} duree={1000} />
                        {item.suffixe && (
                            <span className="ml-1 text-sm font-normal text-gris sm:ml-1.5 sm:text-base">
                                {item.suffixe.trim()}
                            </span>
                        )}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-snug text-gris sm:mt-2 sm:text-sm">
                        {item.note}
                    </p>
                </Revele>
            ))}
        </div>
    );
}

const etats: Record<Etat, { libelle: string; point: string }> = {
    attente: { libelle: 'En attente', point: 'bg-amber-500' },
    valide: { libelle: 'Validé', point: 'bg-emerald-500' },
    refuse: { libelle: 'Refusé', point: 'bg-red-500' },
};

function Pastille({ etat }: { etat: Etat }) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-creme px-3 py-1 text-[13px] font-normal whitespace-nowrap">
            <span className={cn('size-1.5 rounded-full', etats[etat].point)} />
            {etats[etat].libelle}
        </span>
    );
}

const cellule = 'px-3 py-3.5 text-left align-middle';
const entete = cn(cellule, 'text-sm font-normal text-gris');

/** En mobile, chaque ligne devient une fiche : le libellé de colonne précède la valeur. */
function Tableau({
    colonnes,
    children,
}: {
    colonnes: string[];
    children: ReactNode;
}) {
    const lignes = Children.map(children, (ligne) => {
        if (!isValidElement<{ children?: ReactNode }>(ligne)) {
            return ligne;
        }

        return cloneElement(
            ligne,
            undefined,
            Children.map(ligne.props.children, (cell, i) =>
                isValidElement<{ 'data-libelle'?: string }>(cell)
                    ? cloneElement(cell, { 'data-libelle': colonnes[i] ?? '' })
                    : cell,
            ),
        );
    });

    return (
        <div className="relative sm:-mx-3 sm:overflow-x-auto">
            <table className="tableau w-full border-collapse text-[15px] sm:min-w-[560px]">
                <thead>
                    <tr className="border-b border-ligne">
                        {colonnes.map((c, i) => (
                            <th key={c || i} scope="col" className={entete}>
                                {c}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="[&>tr]:border-b [&>tr]:border-ligne [&>tr]:transition-colors sm:[&>tr:hover]:bg-creme/60 [&>tr:last-child]:border-0">
                    {lignes}
                </tbody>
            </table>
        </div>
    );
}

const petitBouton =
    'h-9 rounded-[6px] px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre';

/* ---------- Client ---------- */

const documents = [
    { nom: 'Contrat de réservation', pret: true },
    { nom: 'Certificat de vaccination contre la rage', pret: true },
    { nom: 'Résultat du titrage (laboratoire agréé)', pret: true },
    { nom: 'Certificat sanitaire officiel', pret: false },
    { nom: 'Billet d’avion et lettre de transport', pret: false },
];

function VueClient() {
    const simba = trouverChiot('simba') ?? chiots[0];
    const destination = destinations[0];
    const total = simba.prix + destination.forfait;
    const acompte = Math.round(total * 0.3);
    const deuxieme = Math.round(total * 0.4);
    const versements = [
        { quand: 'À la commande', montant: acompte, regle: true },
        { quand: 'Au résultat du titrage', montant: deuxieme, regle: true },
        {
            quand: 'Avant l’embarquement',
            montant: total - acompte - deuxieme,
            regle: false,
        },
    ];

    return (
        <>
            <Indicateurs
                items={[
                    {
                        libelle: 'Étape en cours',
                        valeur: simba.dossier + 1,
                        suffixe: ` sur ${etapesExport.length}`,
                        note: etapesExport[simba.dossier].titre,
                    },
                    {
                        libelle: 'Déjà versé',
                        valeur: acompte + deuxieme,
                        suffixe: ' €',
                        note: `Reste ${formatPrix(total - acompte - deuxieme)}`,
                    },
                    {
                        libelle: 'Documents disponibles',
                        valeur: documents.filter((d) => d.pret).length,
                        suffixe: ` sur ${documents.length}`,
                        note: 'Les autres arrivent avant le vol',
                    },
                    {
                        libelle: 'Jours avant le départ possible',
                        valeur: 86,
                        note: `Dès ${simba.depart}`,
                    },
                ]}
            />

            <Carte titre={`Le dossier de ${simba.nom}`}>
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <img
                            src={simba.photos[0]}
                            alt=""
                            className="size-20 rounded-[8px] object-cover"
                        />
                        <div>
                            <p className="text-xl font-normal">{simba.nom}</p>
                            <p className="text-[15px] text-gris">
                                {simba.race} · {simba.sexe} · {simba.age}
                            </p>
                            <p className="text-sm text-gris">
                                Puce n° 250 268 500 123 456
                            </p>
                        </div>
                    </div>
                    <p className="rounded-[8px] bg-menthe px-4 py-3 text-[15px] font-normal">
                        {site.ville} vers {destination.aeroport}
                    </p>
                </div>
                <FriseDossier franchies={simba.dossier} />
            </Carte>

            <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.2fr_1fr]">
                <Carte titre="Mes documents">
                    <ul className="space-y-2">
                        {documents.map((doc) => (
                            <li
                                key={doc.nom}
                                className={cn(
                                    'flex items-center justify-between gap-3 rounded-[6px] px-4 py-3 text-[15px]',
                                    doc.pret
                                        ? 'bg-creme font-normal'
                                        : 'border border-dashed border-ligne text-gris',
                                )}
                            >
                                <span className="flex items-center gap-3">
                                    <Icone
                                        nom="document"
                                        className="size-4.5"
                                    />
                                    {doc.nom}
                                </span>
                                <span className="text-sm whitespace-nowrap text-gris">
                                    {doc.pret ? 'Télécharger' : 'À venir'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </Carte>

                <Carte titre="Mes versements">
                    <ol className="space-y-2">
                        {versements.map((v, i) => (
                            <li
                                key={v.quand}
                                className="flex items-center justify-between gap-3 rounded-[6px] bg-creme px-4 py-3 text-[15px]"
                            >
                                <span className="flex items-center gap-3">
                                    <span
                                        className={cn(
                                            'grid size-6 shrink-0 place-items-center rounded-full text-xs font-medium',
                                            v.regle
                                                ? 'bg-encre text-white'
                                                : 'border border-encre/30',
                                        )}
                                    >
                                        {v.regle ? (
                                            <Icone
                                                nom="coche"
                                                className="size-3 stroke-2"
                                            />
                                        ) : (
                                            i + 1
                                        )}
                                    </span>
                                    <span>
                                        {v.quand}
                                        <span className="block text-sm text-gris">
                                            {v.regle ? 'Réglé' : 'À régler'}
                                        </span>
                                    </span>
                                </span>
                                <span className="font-normal whitespace-nowrap">
                                    {formatPrix(v.montant)}
                                </span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-sm text-gris">
                        Dernières nouvelles de {simba.nom} : 3 photos et son
                        poids, publiés le 5 décembre.
                    </p>
                </Carte>
            </div>
        </>
    );
}

/* ---------- Équipe ---------- */

function BlocChiens() {
    return (
        <Carte
            titre="Chiens en ligne"
            action={
                <Bouton className="h-11 px-4">
                    <Icone nom="plus" className="size-4.5" />
                    Ajouter un chien
                </Bouton>
            }
        >
            <Tableau
                colonnes={[
                    'Chien',
                    'Race',
                    'Âge',
                    'Prix',
                    'Départ dès',
                    'Statut',
                ]}
            >
                {chiots.slice(0, 6).map((c) => (
                    <tr key={c.slug}>
                        <td className={cellule}>
                            <span className="flex items-center gap-3 font-normal">
                                <img
                                    src={c.photos[0]}
                                    alt=""
                                    className="size-10 rounded-[6px] object-cover"
                                />
                                {c.nom}
                            </span>
                        </td>
                        <td className={cn(cellule, 'text-gris')}>{c.race}</td>
                        <td className={cn(cellule, 'text-gris')}>{c.age}</td>
                        <td className={cn(cellule, 'whitespace-nowrap')}>
                            {formatPrix(c.prix)}
                        </td>
                        <td
                            className={cn(
                                cellule,
                                'whitespace-nowrap text-gris',
                            )}
                        >
                            {c.depart}
                        </td>
                        <td className={cn(cellule, 'text-gris')}>
                            {libelleStatut[c.statut]}
                        </td>
                    </tr>
                ))}
            </Tableau>
        </Carte>
    );
}

function VueEquipe() {
    return (
        <>
            <Indicateurs
                items={[
                    {
                        libelle: 'Commandes ce mois-ci',
                        valeur: 3,
                        note: 'Confirmées au paiement de l’acompte',
                    },
                    {
                        libelle: 'Dossiers en cours',
                        valeur: expeditions.length,
                        note: 'Vers 4 pays',
                    },
                    {
                        libelle: 'Actes sanitaires à faire',
                        valeur: 3,
                        note: 'Cette semaine',
                    },
                    {
                        libelle: 'Départs ce mois-ci',
                        valeur: 2,
                        note: 'Les 18 et 20 décembre',
                    },
                ]}
            />
            <VueCommercial />
            <VueLogistique />
        </>
    );
}

/* ---------- Commandes et nouvelles ---------- */

function VueCommercial() {
    return (
        <>
            <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1.6fr_1fr]">
                <Carte titre="Dernières commandes">
                    <Tableau
                        colonnes={[
                            'Client',
                            'Chien',
                            'Reçue',
                            'Destination',
                            'État',
                        ]}
                    >
                        {demandes.map((d) => (
                            <tr key={d.id}>
                                <td className={cn(cellule, 'font-normal')}>
                                    {d.client}
                                </td>
                                <td className={cellule}>{d.chiot}</td>
                                <td
                                    className={cn(
                                        cellule,
                                        'whitespace-nowrap text-gris',
                                    )}
                                >
                                    {d.date}
                                </td>
                                <td className={cn(cellule, 'text-gris')}>
                                    {d.destination}
                                </td>
                                <td className={cellule}>
                                    <Pastille etat={d.etat} />
                                </td>
                            </tr>
                        ))}
                    </Tableau>
                </Carte>

                <Carte titre="Nouvelles publiées">
                    <ul className="space-y-2">
                        {nouvelles.map((n) => (
                            <li
                                key={n.chien}
                                className="flex items-center gap-4 rounded-[6px] bg-creme px-4 py-3"
                            >
                                <span className="w-16 shrink-0 text-[15px] font-normal">
                                    {n.jour}
                                </span>
                                <span className="flex-1 text-[15px]">
                                    {n.chien}
                                    <span className="block text-sm text-gris">
                                        {n.contenu}
                                    </span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </Carte>
            </div>
        </>
    );
}

/* ---------- Logistique ---------- */

function VueLogistique() {
    return (
        <>
            <Carte titre="Expéditions">
                <Tableau
                    colonnes={[
                        'Chien',
                        'Client',
                        'Arrivée',
                        'Avancement',
                        'Vol',
                        'À faire',
                    ]}
                >
                    {expeditions.map((e) => (
                        <tr key={e.chien}>
                            <td className={cn(cellule, 'font-normal')}>
                                {e.chien}
                            </td>
                            <td className={cellule}>{e.client}</td>
                            <td className={cn(cellule, 'text-gris')}>
                                {e.destination}
                            </td>
                            <td className={cellule}>
                                <span
                                    className="flex items-center gap-1"
                                    role="img"
                                    aria-label={`${e.etape} étapes sur ${etapesExport.length}`}
                                >
                                    {etapesExport.map((etape, i) => (
                                        <span
                                            key={etape.titre}
                                            className={cn(
                                                'h-2 w-5 rounded-full',
                                                i < e.etape
                                                    ? 'bg-encre'
                                                    : 'bg-ligne',
                                            )}
                                        />
                                    ))}
                                </span>
                                <span className="mt-1 block text-sm whitespace-nowrap text-gris">
                                    {
                                        etapesExport[
                                            Math.min(
                                                e.etape,
                                                etapesExport.length - 1,
                                            )
                                        ].titre
                                    }
                                </span>
                            </td>
                            <td
                                className={cn(
                                    cellule,
                                    'whitespace-nowrap text-gris',
                                )}
                            >
                                {e.vol}
                            </td>
                            <td className={cn(cellule, 'whitespace-nowrap')}>
                                {e.action}
                            </td>
                        </tr>
                    ))}
                </Tableau>
            </Carte>
        </>
    );
}

/* ---------- Vétérinaire ---------- */

function VueVeterinaire() {
    const [actes, setActes] = useState(actesSante);

    const valider = (chiot: string) =>
        setActes(
            actes.map((a) =>
                a.chiot === chiot ? { ...a, etat: 'valide' as Etat } : a,
            ),
        );

    return (
        <>
            <Carte titre="Suivi sanitaire">
                <Tableau colonnes={['Chien', 'Acte', 'Date', 'État', '']}>
                    {actes.map((a) => (
                        <tr key={a.chiot}>
                            <td className={cellule}>
                                <span className="font-normal">{a.chiot}</span>
                                <span className="block text-sm text-gris">
                                    {a.race}
                                </span>
                            </td>
                            <td className={cellule}>{a.acte}</td>
                            <td className={cn(cellule, 'text-gris')}>
                                {a.date}
                            </td>
                            <td className={cellule}>
                                <Pastille etat={a.etat} />
                            </td>
                            <td className={cn(cellule, 'text-right')}>
                                {a.etat === 'attente' && (
                                    <button
                                        type="button"
                                        onClick={() => valider(a.chiot)}
                                        className={cn(
                                            petitBouton,
                                            'bg-encre text-white hover:bg-black/80',
                                        )}
                                    >
                                        Marquer comme fait
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </Tableau>
            </Carte>
        </>
    );
}

/* ---------- Administrateur ---------- */

function Ventes() {
    const [survol, setSurvol] = useState<number | null>(null);
    const plafond = 20000;
    const graduations = [20000, 10000, 0];

    return (
        <figure>
            <div className="flex gap-3">
                <div
                    aria-hidden="true"
                    className="flex h-52 flex-col justify-between text-right text-xs text-gris tabular-nums"
                >
                    {graduations.map((g) => (
                        <span
                            key={g}
                            className="-translate-y-1/2 last:translate-y-1/2"
                        >
                            {g === 0 ? '0' : `${g / 1000} k`}
                        </span>
                    ))}
                </div>

                <div className="relative h-52 flex-1">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 flex flex-col justify-between"
                    >
                        {graduations.map((g) => (
                            <span
                                key={g}
                                className={cn(
                                    'h-px w-full',
                                    g === 0 ? 'bg-encre/25' : 'bg-ligne',
                                )}
                            />
                        ))}
                    </div>

                    <div className="absolute inset-0 flex items-end justify-around gap-2">
                        {ventesMensuelles.map((v, i) => (
                            <div
                                key={v.mois}
                                onMouseEnter={() => setSurvol(i)}
                                onMouseLeave={() => setSurvol(null)}
                                className="relative flex h-full flex-1 items-end justify-center"
                            >
                                {survol === i && (
                                    <span
                                        role="tooltip"
                                        className="absolute z-10 -translate-y-2 animate-fondu rounded-[6px] bg-encre px-2.5 py-1.5 text-xs font-normal whitespace-nowrap text-white"
                                        style={{
                                            bottom: `${(v.montant / plafond) * 100}%`,
                                        }}
                                    >
                                        {v.mois} : {formatPrix(v.montant)}
                                    </span>
                                )}
                                <span
                                    className={cn(
                                        'w-full max-w-9 origin-bottom animate-pousse rounded-t-[4px] transition-colors',
                                        survol === null || survol === i
                                            ? 'bg-encre'
                                            : 'bg-encre/35',
                                    )}
                                    style={{
                                        height: `${(v.montant / plafond) * 100}%`,
                                        animationDelay: `${i * 70}ms`,
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div
                aria-hidden="true"
                className="mt-2 flex justify-around gap-2 pl-10 text-xs text-gris"
            >
                {ventesMensuelles.map((v) => (
                    <span key={v.mois} className="flex-1 text-center">
                        {v.mois}
                    </span>
                ))}
            </div>
            <figcaption className="sr-only">
                Encaissements mensuels de juillet à décembre 2026.
                <table>
                    <tbody>
                        {ventesMensuelles.map((v) => (
                            <tr key={v.mois}>
                                <th scope="row">{v.mois}</th>
                                <td>{formatPrix(v.montant)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </figcaption>
        </figure>
    );
}

function VueAdmin() {
    return (
        <>
            <Indicateurs
                items={[
                    {
                        libelle: 'Encaissé en décembre',
                        valeur: 11300,
                        suffixe: ' €',
                        note: 'Mois en cours',
                    },
                    {
                        libelle: 'Réservations',
                        valeur: 6,
                        note: '3 en attente de réponse',
                    },
                    {
                        libelle: 'Comptes',
                        valeur: 214,
                        note: '209 clients, 4 dans l’équipe, 1 administrateur',
                    },
                    {
                        libelle: 'Chiens en ligne',
                        valeur: chiots.length,
                        note: '2 à valider',
                    },
                ]}
            />

            <div className="grid grid-cols-1 gap-3 xl:grid-cols-[1fr_1.3fr]">
                <Carte titre="Encaissements par mois, en euros">
                    <Ventes />
                </Carte>

                <Carte
                    titre="Utilisateurs"
                    action={
                        <Bouton className="h-11 px-4">
                            <Icone nom="plus" className="size-4.5" />
                            Inviter
                        </Bouton>
                    }
                >
                    <Tableau colonnes={['Nom', 'Rôle', 'Depuis', 'Compte']}>
                        {utilisateurs.map((u) => (
                            <tr key={u.email}>
                                <td className={cellule}>
                                    <span className="font-normal">{u.nom}</span>
                                    <span className="block text-sm text-gris">
                                        {u.email}
                                    </span>
                                </td>
                                <td className={cellule}>
                                    <span
                                        className={cn(
                                            'rounded-full px-3 py-1 text-[13px] font-normal whitespace-nowrap',
                                            teintes[roles[u.role].teinte],
                                        )}
                                    >
                                        {roles[u.role].libelle}
                                    </span>
                                </td>
                                <td
                                    className={cn(
                                        cellule,
                                        'whitespace-nowrap text-gris',
                                    )}
                                >
                                    {u.depuis}
                                </td>
                                <td className={cn(cellule, 'text-gris')}>
                                    {u.actif ? 'Actif' : 'Suspendu'}
                                </td>
                            </tr>
                        ))}
                    </Tableau>
                </Carte>
            </div>

            <Carte titre="Rôles et droits">
                <Tableau
                    colonnes={[
                        'Action',
                        ...ordreRoles.map((r) => roles[r].libelle),
                    ]}
                >
                    {droits.map((d) => (
                        <tr key={d.action}>
                            <th
                                scope="row"
                                className={cn(cellule, 'font-normal')}
                            >
                                {d.action}
                            </th>
                            {ordreRoles.map((r) => (
                                <td key={r} className={cellule}>
                                    {d.roles.includes(r) ? (
                                        <span className="grid size-6 place-items-center rounded-full bg-encre text-white">
                                            <Icone
                                                nom="coche"
                                                className="size-3.5 stroke-2"
                                            />
                                            <span className="sr-only">Oui</span>
                                        </span>
                                    ) : (
                                        <span className="text-gris">
                                            <span aria-hidden="true">–</span>
                                            <span className="sr-only">Non</span>
                                        </span>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </Tableau>
            </Carte>
        </>
    );
}

/* ---------- Correspondant Europe ---------- */

const arrivees = [
    {
        chien: 'Luna',
        client: 'Sofia Müller',
        aeroport: 'Francfort',
        date: '19 déc., 6 h 40',
        remise: 'À l’aéroport',
        etat: 'attente' as Etat,
    },
    {
        chien: 'Rex',
        client: 'Thomas Vermeulen',
        aeroport: 'Bruxelles',
        date: '20 déc., 7 h 15',
        remise: 'À domicile',
        etat: 'attente' as Etat,
    },
    {
        chien: 'Tyson',
        client: 'Élodie Marchand',
        aeroport: 'Paris',
        date: '28 nov., 6 h 10',
        remise: 'À l’aéroport',
        etat: 'valide' as Etat,
    },
];

function VueCorrespondant() {
    const [liste, setListe] = useState(arrivees);

    const remettre = (chien: string) =>
        setListe(
            liste.map((a) =>
                a.chien === chien ? { ...a, etat: 'valide' as Etat } : a,
            ),
        );

    return (
        <>
            <Carte titre="Arrivées">
                <Tableau
                    colonnes={[
                        'Chien',
                        'Client',
                        'Aéroport',
                        'Atterrissage',
                        'Remise',
                        'État',
                        '',
                    ]}
                >
                    {liste.map((a) => (
                        <tr key={a.chien}>
                            <td className={cn(cellule, 'font-normal')}>
                                {a.chien}
                            </td>
                            <td className={cellule}>{a.client}</td>
                            <td className={cn(cellule, 'text-gris')}>
                                {a.aeroport}
                            </td>
                            <td
                                className={cn(
                                    cellule,
                                    'whitespace-nowrap text-gris',
                                )}
                            >
                                {a.date}
                            </td>
                            <td className={cn(cellule, 'text-gris')}>
                                {a.remise}
                            </td>
                            <td className={cellule}>
                                <Pastille etat={a.etat} />
                            </td>
                            <td className={cn(cellule, 'text-right')}>
                                {a.etat === 'attente' && (
                                    <button
                                        type="button"
                                        onClick={() => remettre(a.chien)}
                                        className={cn(
                                            petitBouton,
                                            'bg-encre whitespace-nowrap text-white hover:bg-black/80',
                                        )}
                                    >
                                        Confirmer la remise
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </Tableau>
            </Carte>
        </>
    );
}

/* ---------- Écrans secondaires (une entrée de menu = un tableau) ---------- */

const faits = [
    'Validé',
    'Réglé',
    'Fait',
    'Conforme',
    'Prêt',
    'Remis',
    'Signé',
    'Actif',
    'Confirmé',
    'Reçus',
];
const enAttente = [
    'En attente',
    'À régler',
    'À faire',
    'À venir',
    'À réserver',
    'À demander',
    'À planifier',
    'À désigner',
    'À fixer',
    'Au laboratoire',
];

function Cellule({ texte, premiere }: { texte: string; premiere: boolean }) {
    const fait = faits.includes(texte);

    if (fait || enAttente.includes(texte)) {
        return (
            <td className={cellule}>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-creme px-3 py-1 text-[13px] font-normal whitespace-nowrap">
                    <span
                        className={cn(
                            'size-1.5 rounded-full',
                            fait ? 'bg-emerald-500' : 'bg-amber-500',
                        )}
                    />
                    {texte}
                </span>
            </td>
        );
    }

    return (
        <td className={cn(cellule, premiere ? 'font-normal' : 'text-gris')}>
            {texte}
        </td>
    );
}

function EcranSecondaire({ titre, ecran }: { titre: string; ecran: Ecran }) {
    return (
        <Carte titre={titre}>
            <p className="-mt-2 mb-5 max-w-2xl text-[15px] leading-relaxed text-gris">
                {ecran.intro}
            </p>
            <Tableau colonnes={ecran.colonnes}>
                {ecran.lignes.map((ligne) => (
                    <tr key={ligne.join('|')}>
                        {ligne.map((texte, i) => (
                            <Cellule
                                key={`${i}-${texte}`}
                                texte={texte}
                                premiere={i === 0}
                            />
                        ))}
                    </tr>
                ))}
            </Tableau>
        </Carte>
    );
}

/* ---------- Page ---------- */

const vues: Record<Role, () => ReactNode> = {
    client: VueClient,
    equipe: VueEquipe,
    admin: VueAdmin,
};

/** Entrées de menu qui ouvrent un écran interactif plutôt qu'un tableau. */
const vuesMenu: Partial<Record<Role, Record<string, () => ReactNode>>> = {
    equipe: {
        'Chiens en ligne': BlocChiens,
        'Suivi sanitaire': VueVeterinaire,
        Arrivées: VueCorrespondant,
    },
};

export default function Espace({ role }: { role: Role }) {
    return <EspaceRole key={role} role={role} />;
}

function EspaceRole({ role }: { role: Role }) {
    const fiche = roles[role];
    const Vue = vues[role];
    const [ecran, setEcran] = useState(0);
    const entree = fiche.menu[ecran];
    const secondaire = ecrans[role][entree.libelle];
    const VueMenu = vuesMenu[role]?.[entree.libelle];
    const prenom = fiche.personne.split(' ').slice(-2, -1)[0] ?? fiche.personne;

    return (
        <>
            <Head title={`Espace ${fiche.libelle.toLowerCase()}`} />
            <div className="mx-auto grid min-h-screen w-full max-w-[1400px] grid-cols-1 content-start gap-5 p-4 sm:p-6 lg:grid-cols-[260px_1fr]">
                {/* Barre latérale */}
                <aside className="flex min-w-0 flex-col rounded-carte bg-papier p-4 sm:p-5 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
                    <div className="flex items-center justify-between gap-3">
                        <Logo />
                        <Link
                            href="/connexion"
                            aria-label="Se déconnecter"
                            className="grid size-11 place-items-center rounded-[6px] border border-ligne text-gris transition-colors hover:text-encre focus-visible:outline-2 focus-visible:outline-encre lg:hidden"
                        >
                            <Icone nom="sortie" className="size-4.5" />
                        </Link>
                    </div>

                    <div
                        className={cn(
                            'mt-6 flex items-center gap-3 rounded-[8px] p-3 max-lg:hidden',
                            teintes[fiche.teinte],
                        )}
                    >
                        <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-papier/70">
                            <Icone nom={fiche.icone} />
                        </span>
                        <span>
                            <span className="block text-[15px] font-normal">
                                {fiche.personne}
                            </span>
                            <span className="block text-sm text-encre/70">
                                {fiche.libelle}
                            </span>
                        </span>
                    </div>

                    <nav
                        aria-label="Menu de l’espace"
                        className="-mx-4 mt-4 flex [scrollbar-width:none] gap-1 overflow-x-auto px-4 sm:-mx-5 sm:px-5 lg:mx-0 lg:mt-5 lg:flex-col lg:overflow-visible lg:px-0"
                    >
                        {fiche.menu.map((item, i) => (
                            <button
                                key={item.libelle}
                                type="button"
                                onClick={() => setEcran(i)}
                                aria-current={i === ecran ? 'page' : undefined}
                                className={cn(
                                    'flex shrink-0 items-center gap-3 rounded-[6px] px-3.5 py-3 text-left text-[15px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre',
                                    i === ecran
                                        ? 'bg-encre text-white'
                                        : 'text-gris hover:bg-creme hover:text-encre',
                                )}
                            >
                                <Icone nom={item.icone} className="size-4.5" />
                                {item.libelle}
                            </button>
                        ))}
                    </nav>

                    <Link
                        href="/connexion"
                        className="mt-auto flex items-center gap-3 rounded-[6px] px-3.5 py-3 text-[15px] font-normal text-gris transition-colors hover:bg-creme hover:text-encre max-lg:hidden"
                    >
                        <Icone nom="sortie" className="size-4.5" />
                        Se déconnecter
                    </Link>
                </aside>

                {/* Contenu */}
                <main key={role} className="min-w-0 animate-fondu space-y-3">
                    <header className="flex flex-wrap items-end justify-between gap-5 pb-3">
                        <div>
                            <p className="text-sm font-normal text-gris">
                                Espace{' '}
                                {fiche.libelle.charAt(0).toLowerCase() +
                                    fiche.libelle.slice(1)}
                            </p>
                            <h1 className="mt-2 text-4xl font-light tracking-tight sm:text-5xl">
                                {ecran === 0
                                    ? `Bonjour ${prenom}`
                                    : entree.libelle}
                            </h1>
                        </div>

                        {/* Sélecteur de rôle : propre à la maquette */}
                        <nav
                            aria-label="Changer de rôle (démonstration)"
                            className="flex max-w-full gap-1 overflow-x-auto rounded-bouton bg-papier p-1"
                        >
                            {ordreRoles.map((r) => (
                                <Link
                                    key={r}
                                    href={`/espace/${r}`}
                                    aria-current={
                                        r === role ? 'page' : undefined
                                    }
                                    className={cn(
                                        'shrink-0 rounded-[6px] px-4 py-2.5 text-[15px] font-normal transition-colors',
                                        r === role
                                            ? 'bg-encre text-white'
                                            : 'text-gris hover:text-encre',
                                    )}
                                >
                                    {roles[r].libelle}
                                </Link>
                            ))}
                        </nav>
                    </header>

                    <div key={ecran} className="animate-fondu space-y-3">
                        {VueMenu ? (
                            <VueMenu />
                        ) : ecran === 0 || !secondaire ? (
                            <Vue />
                        ) : (
                            <EcranSecondaire
                                titre={entree.libelle}
                                ecran={secondaire}
                            />
                        )}
                    </div>
                </main>
            </div>
        </>
    );
}
