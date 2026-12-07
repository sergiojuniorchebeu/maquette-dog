import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Revele } from '@/components/animations';
import { Bouton, Conteneur, Icone, LienBouton } from '@/components/ui';
import { site } from '@/data/chiots';
import { cn } from '@/lib/utils';

const liens = [
    { href: '/', libelle: 'Accueil' },
    { href: '/chiots', libelle: 'Nos chiens' },
    { href: '/fonctionnement', libelle: 'Comment ça marche' },
    { href: '/elevage', libelle: 'À propos' },
    { href: '/elevage#contact', libelle: 'Contact' },
];

export function Logo() {
    return (
        <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-encre"
        >
            <span className="grid size-10 place-items-center rounded-[6px] bg-abricot transition-transform duration-300 group-hover:-rotate-12">
                <Icone nom="patte" className="size-5.5" />
            </span>
            <span className="text-xl font-normal tracking-tight">
                {site.nom}
            </span>
        </Link>
    );
}

function Bandeau() {
    return (
        <div className="bg-encre text-[13px] font-normal text-white/85">
            <Conteneur className="flex h-10 items-center justify-between gap-6">
                <p className="truncate">
                    Du Cameroun vers l’Europe
                    <span className="max-sm:hidden">
                        {' '}
                        : 7 pays livrés, dossier sanitaire complet
                    </span>
                    <span className="sm:hidden"> · 7 pays livrés</span>
                </p>
                <div className="hidden shrink-0 items-center gap-6 sm:flex">
                    <span className="flex items-center gap-2">
                        <Icone nom="horloge" className="size-4" />
                        Réponse sous 24 h
                    </span>
                    <span className="flex items-center gap-2">
                        <Icone nom="telephone" className="size-4" />
                        {site.telephone}
                    </span>
                </div>
            </Conteneur>
        </div>
    );
}

function EnTete() {
    const { url } = usePage();
    const [ouvert, setOuvert] = useState(false);
    const [defile, setDefile] = useState(false);
    const chemin = url.split(/[?#]/)[0];

    useEffect(() => {
        const suivre = () => setDefile(window.scrollY > 24);

        suivre();
        window.addEventListener('scroll', suivre, { passive: true });

        return () => window.removeEventListener('scroll', suivre);
    }, []);

    const actif = (href: string) =>
        href === '/'
            ? chemin === '/'
            : !href.includes('#') && chemin.startsWith(href);

    return (
        <header
            className={cn(
                'sticky top-0 z-40 bg-creme/85 backdrop-blur-md transition-shadow duration-300',
                defile
                    ? 'shadow-[0_10px_30px_-22px_rgba(21,21,21,0.45)]'
                    : 'shadow-none',
            )}
        >
            <Conteneur
                className={cn(
                    'flex items-center justify-between gap-6 transition-[height] duration-300',
                    defile ? 'h-16' : 'h-20',
                )}
            >
                <Logo />

                <nav
                    aria-label="Navigation principale"
                    className="hidden items-center gap-6 lg:flex"
                >
                    {liens.map((lien) => (
                        <Link
                            key={lien.href}
                            href={lien.href}
                            aria-current={actif(lien.href) ? 'page' : undefined}
                            className={cn(
                                'relative py-2 text-[15px] font-normal transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-encre after:transition-transform after:duration-300 hover:text-encre hover:after:scale-x-100',
                                actif(lien.href)
                                    ? 'text-encre after:scale-x-100'
                                    : 'text-gris after:scale-x-0',
                            )}
                        >
                            {lien.libelle}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Link
                        href="/connexion"
                        className="hidden h-11 items-center gap-2 rounded-bouton px-4 text-[15px] font-normal transition-colors hover:bg-encre/5 sm:inline-flex"
                    >
                        <Icone nom="utilisateur" className="size-4.5" />
                        Connexion
                    </Link>
                    <LienBouton
                        href="/chiots"
                        className="hidden h-11 px-5 sm:inline-flex"
                    >
                        Voir les chiens
                    </LienBouton>
                    <button
                        type="button"
                        onClick={() => setOuvert(!ouvert)}
                        aria-expanded={ouvert}
                        aria-controls="menu-mobile"
                        aria-label={
                            ouvert ? 'Fermer le menu' : 'Ouvrir le menu'
                        }
                        className="grid size-11 place-items-center rounded-[6px] border border-ligne bg-papier lg:hidden"
                    >
                        <Icone nom={ouvert ? 'fermer' : 'menu'} />
                    </button>
                </div>
            </Conteneur>

            {/* Menu mobile : s'ouvre en glissant */}
            <nav
                id="menu-mobile"
                aria-label="Navigation mobile"
                inert={!ouvert}
                className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out lg:hidden',
                    ouvert ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
            >
                <div className="overflow-hidden">
                    <Conteneur className="flex flex-col gap-1 border-t border-ligne py-4">
                        {liens.map((lien) => (
                            <Link
                                key={lien.href}
                                href={lien.href}
                                onClick={() => setOuvert(false)}
                                className="rounded-md px-4 py-3 text-lg font-normal hover:bg-encre/5"
                            >
                                {lien.libelle}
                            </Link>
                        ))}
                        <div className="mt-3 grid gap-2 sm:hidden">
                            <LienBouton href="/connexion" variante="clair">
                                Connexion
                            </LienBouton>
                            <LienBouton href="/chiots">
                                Voir les chiens
                            </LienBouton>
                        </div>
                    </Conteneur>
                </div>
            </nav>
        </header>
    );
}

function Infolettre() {
    const [inscrit, setInscrit] = useState(false);

    const envoyer = (e: FormEvent) => {
        e.preventDefault();
        setInscrit(true);
    };

    return (
        <Conteneur className="pt-24">
            <Revele>
                <div className="grid items-center gap-8 rounded-[14px] bg-abricot px-7 py-12 sm:px-12 lg:grid-cols-2">
                    <div>
                        <h2 className="text-3xl leading-tight font-light tracking-tight text-balance sm:text-[42px]">
                            Soyez prévenu des prochains départs
                        </h2>
                        <p className="mt-3 max-w-md text-[17px] leading-relaxed text-encre/75">
                            Un message par portée ouverte à la réservation, pas
                            plus. Vous pouvez vous désinscrire à tout moment.
                        </p>
                    </div>
                    {inscrit ? (
                        <p
                            role="status"
                            className="animate-fondu rounded-[8px] bg-papier/70 px-6 py-5 text-[17px] font-normal"
                        >
                            C’est noté. Vous recevrez l’annonce de la prochaine
                            portée.
                        </p>
                    ) : (
                        <form
                            onSubmit={envoyer}
                            className="flex flex-col gap-3 sm:flex-row"
                        >
                            <label className="sr-only" htmlFor="infolettre">
                                Votre adresse e-mail
                            </label>
                            <input
                                id="infolettre"
                                type="email"
                                required
                                placeholder="Votre adresse e-mail"
                                className="h-13 flex-1 rounded-bouton border border-transparent bg-papier px-5 text-[15px] font-normal placeholder:text-gris/70 focus-visible:outline-2 focus-visible:outline-encre"
                            />
                            <Bouton type="submit">M’inscrire</Bouton>
                        </form>
                    )}
                </div>
            </Revele>
        </Conteneur>
    );
}

const colonnes = [
    {
        titre: 'Le site',
        liens: liens.map((l) => ({ libelle: l.libelle, href: l.href })),
    },
    {
        titre: 'Informations',
        liens: [
            { libelle: 'Conditions de vente', href: '/fonctionnement' },
            { libelle: 'Règles d’entrée en Europe', href: '/fonctionnement' },
            { libelle: 'Pays livrés et tarifs', href: '/fonctionnement' },
            { libelle: 'Mentions légales', href: '/elevage' },
        ],
    },
    {
        titre: 'Mon compte',
        liens: [
            { libelle: 'Connexion', href: '/connexion' },
            { libelle: 'Espace client', href: '/espace/client' },
            { libelle: 'Espace équipe', href: '/espace/equipe' },
            { libelle: 'Administration', href: '/espace/admin' },
        ],
    },
];

function PiedDePage() {
    return (
        <footer className="mt-24 bg-encre text-white">
            <Conteneur className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
                <div>
                    <span className="flex items-center gap-2.5">
                        <span className="grid size-10 place-items-center rounded-[6px] bg-abricot text-encre">
                            <Icone nom="patte" className="size-5.5" />
                        </span>
                        <span className="text-xl font-normal tracking-tight">
                            {site.nom}
                        </span>
                    </span>
                    <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/65">
                        Chiens de race élevés à {site.ville}, au {site.pays}, et
                        livrés en Europe avec un dossier sanitaire complet.
                    </p>
                    <ul className="mt-6 space-y-3 text-[15px] text-white/80">
                        <li className="flex gap-2.5">
                            <Icone nom="lieu" className="mt-0.5 size-4.5" />
                            {site.adresse}
                        </li>
                        <li className="flex gap-2.5">
                            <Icone
                                nom="telephone"
                                className="mt-0.5 size-4.5"
                            />
                            {site.telephone}
                        </li>
                        <li className="flex gap-2.5">
                            <Icone nom="mail" className="mt-0.5 size-4.5" />
                            {site.email}
                        </li>
                    </ul>
                </div>

                {colonnes.map((colonne) => (
                    <div key={colonne.titre}>
                        <p className="text-sm font-medium">{colonne.titre}</p>
                        <ul className="mt-4 space-y-1 text-[15px] text-white/65 sm:mt-5 sm:space-y-3">
                            {colonne.liens.map((lien) => (
                                <li key={lien.libelle}>
                                    <Link
                                        href={lien.href}
                                        className="inline-block py-1.5 transition-colors hover:text-white sm:py-0"
                                    >
                                        {lien.libelle}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </Conteneur>
            <div className="border-t border-white/10">
                <Conteneur className="flex flex-col gap-2 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
                    <p>
                        © 2026 {site.nom}. Maquette de présentation, contenu
                        fictif.
                    </p>
                    <p>Photos de démonstration : Unsplash.</p>
                </Conteneur>
            </div>
        </footer>
    );
}

export function MiseEnPage({
    titre,
    children,
    infolettre = true,
}: {
    titre: string;
    children: ReactNode;
    infolettre?: boolean;
}) {
    return (
        <>
            <Head title={titre} />
            <a
                href="#contenu"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-bouton focus:bg-encre focus:px-4 focus:py-3 focus:text-white"
            >
                Aller au contenu
            </a>
            <div className="flex min-h-screen flex-col">
                <Bandeau />
                <EnTete />
                <main id="contenu" className="flex-1 animate-fondu">
                    {children}
                    {infolettre && <Infolettre />}
                </main>
                <PiedDePage />
            </div>
        </>
    );
}
