import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import type { Statut } from '@/data/chiots';
import { libelleStatut } from '@/data/chiots';
import { cn } from '@/lib/utils';

/* ---------- Icônes au trait ---------- */

const traces = {
    patte: 'M12 21c-3.2 0-5.5-1.6-5.5-3.9 0-2.6 2.6-5.1 5.5-5.1s5.5 2.5 5.5 5.1c0 2.3-2.3 3.9-5.5 3.9ZM5.2 12.2a1.9 2.4 0 1 0 0-4.8 1.9 2.4 0 0 0 0 4.8ZM18.8 12.2a1.9 2.4 0 1 0 0-4.8 1.9 2.4 0 0 0 0 4.8ZM9.2 7.8a1.9 2.5 0 1 0 0-5 1.9 2.5 0 0 0 0 5ZM14.8 7.8a1.9 2.5 0 1 0 0-5 1.9 2.5 0 0 0 0 5Z',
    fleche: 'M5 12h14M13 6l6 6-6 6',
    bouclier:
        'M12 3 5 6v5.5c0 4.3 2.9 7.6 7 9.5 4.1-1.9 7-5.2 7-9.5V6l-7-3ZM9 12l2.2 2.2L15.2 10',
    puce: 'M8 8h8v8H8zM10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3',
    carnet: 'M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM6 3v18M10 8h5M10 12h5',
    coeur: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
    telephone:
        'M5 4h3.5l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2C10.5 21 3 13.5 3 6a2 2 0 0 1 2-2Z',
    lieu: 'M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
    horloge: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2',
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    coche: 'M5 12.5 10 17l9-10',
    menu: 'M4 7h16M4 12h16M4 17h16',
    fermer: 'M6 6l12 12M18 6 6 18',
    filtre: 'M4 6h16M7 12h10M10 18h4',
    camion: 'M3 6h11v10H3zM14 9h4l3 3.5V16h-7zM7.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM17.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z',
    maison: 'M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6',
    chevron: 'M6 9l6 6 6-6',
    utilisateur:
        'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
    grille: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    calendrier: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
    document: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
    plus: 'M12 5v14M5 12h14',
    portefeuille:
        'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7ZM4 7l11-3v3M16 13.500h1',
    graphique: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
    reglages:
        'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM9 19.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
    groupe: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.6-3.2 3.1-5 6.5-5s5.9 1.8 6.5 5M16 4.300a3.5 3.5 0 0 1 0 6.400M18.5 15.400c1.6.8 2.7 2.3 3 4.6',
    sortie: 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9',
    stethoscope:
        'M6 3v6a4 4 0 0 0 8 0V3M10 13v3a4.5 4.5 0 0 0 9 0v-2M19 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    cloche: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.500h4',
    etoile: 'M12 4l2.4 5 5.4.700-4 3.8 1 5.400L12 16.3 7.2 18.900l1-5.4-4-3.8 5.4-.700z',
} as const;

export type NomIcone = keyof typeof traces;

export function Icone({
    nom,
    className,
}: {
    nom: NomIcone;
    className?: string;
}) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={cn('size-5 shrink-0', className)}
        >
            <path d={traces[nom]} />
        </svg>
    );
}

/* ---------- Boutons ---------- */

const baseBouton =
    'group/bouton inline-flex h-13 items-center justify-center gap-2 rounded-bouton px-6 text-[15px] font-medium transition-[background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(21,21,21,0.5)] active:translate-y-0 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre disabled:cursor-not-allowed disabled:opacity-40';

const variantes = {
    noir: 'bg-encre text-white hover:bg-black/80',
    clair: 'border border-ligne bg-papier text-encre hover:border-encre/30',
    fantome: 'text-encre hover:bg-encre/5',
};

type PropsBouton = {
    children: ReactNode;
    variante?: keyof typeof variantes;
    className?: string;
};

export function LienBouton({
    href,
    children,
    variante = 'noir',
    className,
}: PropsBouton & { href: string }) {
    return (
        <Link
            href={href}
            className={cn(baseBouton, variantes[variante], className)}
        >
            {children}
        </Link>
    );
}

export function Bouton({
    children,
    variante = 'noir',
    className,
    type = 'button',
    onClick,
    disabled,
}: PropsBouton & {
    type?: 'button' | 'submit';
    onClick?: () => void;
    disabled?: boolean;
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={cn(baseBouton, variantes[variante], className)}
        >
            {children}
        </button>
    );
}

/* ---------- Petits éléments ---------- */

export function Etiquette({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full bg-papier px-3 py-1 text-[13px] font-normal text-encre',
                className,
            )}
        >
            {children}
        </span>
    );
}

const pointStatut: Record<Statut, string> = {
    disponible: 'bg-emerald-500',
    reserve: 'bg-encre/40',
    bientot: 'bg-amber-500',
};

export function BadgeStatut({
    statut,
    className,
}: {
    statut: Statut;
    className?: string;
}) {
    return (
        <Etiquette className={className}>
            <span
                className={cn('size-1.5 rounded-full', pointStatut[statut])}
            />
            {libelleStatut[statut]}
        </Etiquette>
    );
}

export function TitreSection({
    surtitre,
    titre,
    texte,
    className,
}: {
    surtitre?: string;
    titre: string;
    texte?: string;
    className?: string;
}) {
    return (
        <div className={cn('max-w-2xl', className)}>
            {surtitre && (
                <p className="mb-3 text-sm font-normal text-gris">{surtitre}</p>
            )}
            <h2 className="text-3xl leading-tight font-light tracking-tight text-balance sm:text-[42px]">
                {titre}
            </h2>
            {texte && (
                <p className="mt-4 text-[17px] leading-relaxed text-gris">
                    {texte}
                </p>
            )}
        </div>
    );
}

export function Conteneur({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>
            {children}
        </div>
    );
}
