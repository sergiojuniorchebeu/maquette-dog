import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Compteur, Revele } from '@/components/animations';
import { CarteChiot } from '@/components/carte-chiot';
import { MiseEnPage } from '@/components/mise-en-page';
import {
    Conteneur,
    Etiquette,
    Icone,
    LienBouton,
    TitreSection,
} from '@/components/ui';
import type { NomIcone } from '@/components/ui';
import {
    chiots,
    destinations,
    etapesExport,
    races,
    site,
    teintes,
    temoignages,
} from '@/data/chiots';
import type { Teinte } from '@/data/chiots';
import { cn } from '@/lib/utils';

const garanties: {
    icone: NomIcone;
    titre: string;
    texte: string;
    teinte: Teinte;
}[] = [
    {
        icone: 'bouclier',
        titre: 'Dossier conforme à l’UE',
        texte: 'Vaccin, titrage et certificat officiel, vérifiables par vous.',
        teinte: 'abricot',
    },
    {
        icone: 'puce',
        titre: 'Puce et passeport',
        texte: 'Le numéro de puce figure sur chaque document du dossier.',
        teinte: 'ciel',
    },
    {
        icone: 'carnet',
        titre: 'Suivi en ligne',
        texte: 'Chaque étape, chaque document et le vol dans votre espace.',
        teinte: 'citron',
    },
    {
        icone: 'portefeuille',
        titre: 'Paiement en trois fois',
        texte: 'Chaque versement correspond à une étape franchie.',
        teinte: 'menthe',
    },
];

const chiffres = [
    {
        valeur: destinations.length,
        suffixe: ' pays',
        libelle: 'livrés en Europe',
    },
    { valeur: races.length, suffixe: ' races', libelle: 'élevées à Yaoundé' },
    { valeur: 6, suffixe: ' étapes', libelle: 'suivies en ligne' },
];

const defilant = [
    'Vaccin contre la rage',
    'Titrage en laboratoire agréé',
    'Certificat sanitaire officiel',
    'Caisse aux normes aériennes',
    'Contrôle vétérinaire à l’arrivée',
    'Suivi du dossier en ligne',
];

function Temoignages() {
    const [index, setIndex] = useState(0);
    const [pause, setPause] = useState(false);
    const actuel = temoignages[index];

    useEffect(() => {
        if (pause) {
            return;
        }

        const minuteur = setInterval(
            () => setIndex((i) => (i + 1) % temoignages.length),
            6000,
        );

        return () => clearInterval(minuteur);
    }, [pause]);

    const aller = (pas: number) =>
        setIndex((index + pas + temoignages.length) % temoignages.length);

    return (
        <div
            onMouseEnter={() => setPause(true)}
            onMouseLeave={() => setPause(false)}
            onFocus={() => setPause(true)}
            onBlur={() => setPause(false)}
            className={cn(
                'mt-10 grid overflow-hidden rounded-[14px] transition-colors duration-700 lg:grid-cols-[0.8fr_1.2fr]',
                teintes[actuel.teinte],
            )}
        >
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
                {temoignages.map((t, i) => (
                    <img
                        key={t.nom}
                        src={t.photo}
                        alt=""
                        loading="lazy"
                        className={cn(
                            'absolute inset-0 size-full object-cover transition-opacity duration-700',
                            i === index ? 'opacity-100' : 'opacity-0',
                        )}
                    />
                ))}
            </div>

            <div className="flex flex-col justify-between gap-10 p-7 sm:p-12">
                <figure key={actuel.nom} className="animate-fondu">
                    <blockquote className="text-2xl leading-snug font-light tracking-tight text-balance sm:text-[32px]">
                        {actuel.texte}
                    </blockquote>
                    <figcaption className="mt-7 text-[15px]">
                        <span className="font-medium">{actuel.nom}</span>
                        <span className="text-encre/70">
                            {' '}
                            · {actuel.lieu} · {actuel.chien}
                        </span>
                    </figcaption>
                </figure>

                <div className="flex items-center justify-between gap-6">
                    <div className="flex gap-2">
                        {temoignages.map((t, i) => (
                            <button
                                key={t.nom}
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={`Témoignage ${i + 1} sur ${temoignages.length}`}
                                aria-current={i === index}
                                className={cn(
                                    'h-2 rounded-full bg-encre transition-[width,opacity] duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-encre',
                                    i === index ? 'w-8' : 'w-2 opacity-25',
                                )}
                            />
                        ))}
                    </div>
                    <div className="flex gap-2">
                        {[-1, 1].map((pas) => (
                            <button
                                key={pas}
                                type="button"
                                onClick={() => aller(pas)}
                                aria-label={
                                    pas < 0
                                        ? 'Témoignage précédent'
                                        : 'Témoignage suivant'
                                }
                                className="grid size-12 place-items-center rounded-full bg-papier/70 transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-papier focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre active:scale-95"
                            >
                                <Icone
                                    nom="fleche"
                                    className={cn(
                                        'size-4.5',
                                        pas < 0 && 'rotate-180',
                                    )}
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Accueil() {
    const aReserver = chiots.filter((c) => c.statut === 'disponible');
    // Photo d'accroche : le golden, même s'il est réservé.
    const vedette = chiots[0];
    const selection = aReserver.slice(1, 7);

    return (
        <MiseEnPage titre="Chiens de race, du Cameroun vers l’Europe">
            {/* Héros */}
            <section>
                <Conteneur className="grid items-center gap-12 pt-10 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16 lg:pb-24">
                    <div>
                        <Etiquette className="animate-monte border border-ligne">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            Du {site.pays} vers l’Europe, sur commande
                        </Etiquette>
                        <h1 className="mt-6 animate-monte text-[44px] leading-[1.05] font-light tracking-tight text-balance [animation-delay:90ms] sm:text-6xl lg:text-[68px]">
                            Votre chien, élevé à Yaoundé, livré chez vous en
                            Europe.
                        </h1>
                        <p className="mt-6 max-w-lg animate-monte text-lg leading-relaxed text-gris [animation-delay:180ms]">
                            Vous réservez un chien de race, nous préparons son
                            dossier sanitaire européen et son vol. Vous suivez
                            chaque étape en ligne jusqu’à la remise.
                        </p>
                        <div className="mt-8 flex animate-monte flex-col gap-3 [animation-delay:270ms] sm:flex-row">
                            <LienBouton href="/chiots">
                                Voir les chiens à réserver
                                <Icone nom="fleche" className="size-4.5" />
                            </LienBouton>
                            <LienBouton href="/fonctionnement" variante="clair">
                                Comment ça marche
                            </LienBouton>
                        </div>

                        <dl className="mt-12 grid max-w-lg animate-monte grid-cols-3 gap-6 border-t border-ligne pt-8 [animation-delay:360ms]">
                            {chiffres.map((c) => (
                                <div key={c.libelle}>
                                    <dt className="sr-only">{c.libelle}</dt>
                                    <dd>
                                        <span className="block text-2xl font-light tracking-tight sm:text-3xl">
                                            <Compteur
                                                valeur={c.valeur}
                                                suffixe={c.suffixe}
                                            />
                                        </span>
                                        <span className="mt-1 block text-sm text-gris">
                                            {c.libelle}
                                        </span>
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="relative mx-auto w-full max-w-md animate-monte [animation-delay:200ms] lg:max-w-none">
                        <div className="aspect-[4/4.6] overflow-hidden rounded-[14px] bg-abricot">
                            <img
                                src={vedette.photos[0]}
                                alt={`${vedette.nom}, ${vedette.race}`}
                                className="size-full object-cover"
                            />
                        </div>
                    </div>
                </Conteneur>
            </section>

            {/* Bandeau défilant */}
            <div
                aria-hidden="true"
                className="mb-16 overflow-hidden border-y border-ligne py-5"
            >
                <div className="flex w-max animate-defile hover:[animation-play-state:paused]">
                    {[...defilant, ...defilant, ...defilant, ...defilant].map(
                        (texte, i) => (
                            <span
                                key={i}
                                className="flex items-center gap-8 pr-8 text-lg font-light whitespace-nowrap text-encre/80"
                            >
                                {texte}
                                <Icone
                                    nom="patte"
                                    className="size-4 text-encre/30"
                                />
                            </span>
                        ),
                    )}
                </div>
            </div>

            {/* Garanties */}
            <section>
                <Conteneur className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {garanties.map((g, i) => (
                        <Revele
                            key={g.titre}
                            delai={i * 90}
                            className={cn(
                                'rounded-carte p-4 sm:p-6',
                                teintes[g.teinte],
                            )}
                        >
                            <span className="grid size-11 place-items-center rounded-[6px] bg-papier/70">
                                <Icone nom={g.icone} />
                            </span>
                            <h3 className="mt-5 text-base leading-snug font-normal sm:mt-8 sm:text-lg">
                                {g.titre}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-encre/70 sm:text-[15px]">
                                {g.texte}
                            </p>
                        </Revele>
                    ))}
                </Conteneur>
            </section>

            {/* Races */}
            <section className="pt-24">
                <Conteneur>
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <TitreSection
                            surtitre="Nos races"
                            titre="Trouvez la race qui vous ressemble"
                        />
                        <LienBouton
                            href="/chiots"
                            variante="clair"
                            className="h-11 px-5"
                        >
                            Toutes les races
                        </LienBouton>
                    </div>
                </Conteneur>
                <div className="mt-10 [scrollbar-width:none] overflow-x-auto">
                    <Conteneur>
                        <ul className="flex animate-fondu gap-4 pb-2">
                            {races.map((race) => (
                                <li key={race.slug} className="shrink-0">
                                    <Link
                                        href={`/chiots?race=${race.slug}`}
                                        className="group block w-36 rounded-md p-2 text-center focus-visible:outline-2 focus-visible:outline-encre sm:w-40"
                                    >
                                        <span
                                            className={cn(
                                                'block aspect-square overflow-hidden rounded-full',
                                                teintes[race.teinte],
                                            )}
                                        >
                                            <img
                                                src={race.photo}
                                                alt=""
                                                loading="lazy"
                                                className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </span>
                                        <span className="mt-4 block text-[15px] font-normal">
                                            {race.nom}
                                        </span>
                                        <span className="block text-sm text-gris">
                                            {race.nombre} chien
                                            {race.nombre > 1 ? 's' : ''}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </Conteneur>
                </div>
            </section>

            {/* Sélection */}
            <section className="pt-24">
                <Conteneur>
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <TitreSection
                            surtitre="Ouverts à la réservation"
                            titre="Les chiens en préparation"
                            texte="Chaque fiche indique où en est le dossier sanitaire du chien et sa première date de départ possible."
                        />
                    </div>
                    <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
                        {selection.map((chiot, i) => (
                            <Revele
                                key={chiot.slug}
                                delai={(i % 3) * 90}
                                className="grid"
                            >
                                <CarteChiot chiot={chiot} />
                            </Revele>
                        ))}
                    </div>
                    <div className="mt-10 flex justify-center">
                        <LienBouton href="/chiots">
                            Voir les {chiots.length} chiens
                            <Icone nom="fleche" className="size-4.5" />
                        </LienBouton>
                    </div>
                </Conteneur>
            </section>

            {/* Étapes */}
            <section className="pt-24">
                <Conteneur>
                    <TitreSection
                        surtitre="Comment ça marche"
                        titre="De la commande à l’aéroport, six étapes suivies"
                        texte={`Les règles européennes fixent le calendrier : un chien arrive à ${site.ageMinimum} au plus tôt.`}
                    />
                    <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {etapesExport.map((etape, i) => (
                            <li key={etape.titre} className="grid">
                                <Revele
                                    delai={i * 90}
                                    className="rounded-carte bg-papier p-5 sm:p-6"
                                >
                                    <span className="flex justify-between gap-3 text-sm text-gris">
                                        <span>Étape {i + 1}</span>
                                        <span>{etape.duree}</span>
                                    </span>
                                    <h3 className="mt-4 text-xl font-light tracking-tight sm:mt-10 sm:text-2xl">
                                        {etape.titre}
                                    </h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-gris">
                                        {etape.texte}
                                    </p>
                                </Revele>
                            </li>
                        ))}
                    </ol>
                </Conteneur>
            </section>

            {/* Bandeau visite */}
            <section className="pt-24">
                <Conteneur>
                    <Revele className="relative overflow-hidden rounded-[14px] bg-encre">
                        <img
                            src="/images/chiens/duo-balade.jpg"
                            alt="Deux chiens courant sur un chemin au coucher du soleil"
                            loading="lazy"
                            className="absolute inset-0 size-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-encre/85 via-encre/50 to-transparent" />
                        <div className="relative max-w-xl px-7 py-16 text-white sm:px-12 sm:py-24">
                            <h2 className="text-3xl leading-tight font-light tracking-tight text-balance sm:text-5xl">
                                Suivez votre chien sans rien demander.
                            </h2>
                            <p className="mt-4 text-lg leading-relaxed text-white/80">
                                Chaque semaine, de nouvelles photos et son poids
                                arrivent dans votre espace, avec chaque document
                                du dossier dès qu’il est prêt.
                            </p>
                            <LienBouton
                                href="/fonctionnement"
                                className="mt-8 bg-white text-encre hover:bg-white/85"
                            >
                                Voir comment ça marche
                            </LienBouton>
                        </div>
                    </Revele>
                </Conteneur>
            </section>

            {/* Témoignages */}
            <section className="pt-24">
                <Conteneur>
                    <TitreSection
                        surtitre="Avis de démonstration, à remplacer par de vrais avis"
                        titre="Ce que les clients doivent pouvoir dire"
                    />
                    <Revele>
                        <Temoignages />
                    </Revele>
                </Conteneur>
            </section>
        </MiseEnPage>
    );
}
