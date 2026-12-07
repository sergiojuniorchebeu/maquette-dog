import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { Revele } from '@/components/animations';
import { CarteChiot } from '@/components/carte-chiot';
import { MiseEnPage } from '@/components/mise-en-page';
import {
    BadgeStatut,
    Conteneur,
    Icone,
    LienBouton,
    TitreSection,
} from '@/components/ui';
import {
    chiots,
    destinations,
    etapesExport,
    forfaitComprend,
    formatPrix,
    site,
    teintes,
    trouverChiot,
} from '@/data/chiots';
import { cn } from '@/lib/utils';

function Jauge({ libelle, valeur }: { libelle: string; valeur: number }) {
    return (
        <div>
            <div className="flex justify-between text-[15px]">
                <span className="text-gris">{libelle}</span>
                <span className="font-normal">{valeur}/5</span>
            </div>
            <div
                className="mt-2 flex gap-1.5"
                role="img"
                aria-label={`${libelle} : ${valeur} sur 5`}
            >
                {[1, 2, 3, 4, 5].map((n) => (
                    <span
                        key={n}
                        className={cn(
                            'h-2 flex-1 rounded-full',
                            n <= valeur ? 'bg-encre' : 'bg-ligne',
                        )}
                    />
                ))}
            </div>
        </div>
    );
}

export function Introuvable() {
    return (
        <MiseEnPage titre="Chien introuvable">
            <Conteneur className="py-24 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-[8px] bg-abricot">
                    <Icone nom="patte" />
                </span>
                <h1 className="mt-6 text-4xl font-light tracking-tight">
                    Ce chien n’est plus en ligne
                </h1>
                <p className="mx-auto mt-3 max-w-sm text-[17px] leading-relaxed text-gris">
                    Il est sans doute déjà réservé. D’autres sont en
                    préparation.
                </p>
                <LienBouton href="/chiots" className="mt-8">
                    Voir les chiens à réserver
                </LienBouton>
            </Conteneur>
        </MiseEnPage>
    );
}

/** Frise des six étapes du dossier, avec l'avancement d'un chien. */
export function FriseDossier({ franchies }: { franchies: number }) {
    return (
        <ol className="grid sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {etapesExport.map((etape, i) => {
                const fait = i < franchies;
                const enCours = i === franchies;
                const dernier = i === etapesExport.length - 1;

                return (
                    <li
                        key={etape.titre}
                        className="flex gap-4 sm:block"
                        aria-current={enCours ? 'step' : undefined}
                    >
                        <div className="flex flex-col items-center gap-2 sm:flex-row">
                            <span
                                className={cn(
                                    'grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-medium',
                                    fait && 'bg-encre text-white',
                                    enCours && 'border-2 border-encre',
                                    !fait &&
                                        !enCours &&
                                        'border border-ligne text-gris',
                                )}
                            >
                                {fait ? (
                                    <Icone
                                        nom="coche"
                                        className="size-3.5 stroke-2"
                                    />
                                ) : (
                                    i + 1
                                )}
                            </span>
                            <span
                                className={cn(
                                    'w-px flex-1 sm:h-px sm:w-auto',
                                    dernier && 'max-sm:hidden',
                                    fait ? 'bg-encre' : 'bg-ligne',
                                )}
                            />
                        </div>
                        <div
                            className={cn('sm:mt-3', !dernier && 'max-sm:pb-5')}
                        >
                            <p className="text-[15px] leading-7 font-normal sm:leading-normal">
                                {etape.titre}
                            </p>
                            <p className="text-sm text-gris">
                                {fait
                                    ? 'Fait'
                                    : enCours
                                      ? 'En cours'
                                      : etape.duree}
                            </p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}

export default function Fiche({ slug }: { slug: string }) {
    const chiot = trouverChiot(slug);
    const [index, setIndex] = useState(0);
    const [pays, setPays] = useState(destinations[0].code);

    if (!chiot) {
        return <Introuvable />;
    }

    const destination =
        destinations.find((d) => d.code === pays) ?? destinations[0];
    const total = chiot.prix + destination.forfait;
    const reserve = chiot.statut === 'reserve';
    const similaires = chiots
        .filter((c) => c.slug !== chiot.slug && c.taille === chiot.taille)
        .slice(0, 3);

    const reperes = [
        { libelle: 'Âge aujourd’hui', valeur: chiot.age },
        { libelle: 'Sexe', valeur: chiot.sexe },
        { libelle: 'Gabarit adulte', valeur: chiot.taille },
        { libelle: 'Poids adulte', valeur: chiot.poidsAdulte },
        { libelle: 'Robe', valeur: chiot.robe },
        { libelle: 'Né et élevé à', valeur: `${site.ville}, ${site.pays}` },
    ];

    return (
        <MiseEnPage titre={`${chiot.nom}, ${chiot.race}`}>
            <Conteneur className="pt-8 lg:pt-10">
                <nav
                    aria-label="Fil d’Ariane"
                    className="text-sm font-normal text-gris"
                >
                    <Link href="/" className="hover:text-encre">
                        Accueil
                    </Link>
                    <span className="mx-2">/</span>
                    <Link href="/chiots" className="hover:text-encre">
                        Nos chiens
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-encre">{chiot.nom}</span>
                </nav>

                <div className="mt-6 grid gap-7 sm:mt-8 sm:gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                    {/* Galerie */}
                    <div>
                        <div
                            className={cn(
                                'relative aspect-[4/3.6] overflow-hidden rounded-[14px]',
                                teintes[chiot.teinte],
                            )}
                        >
                            <img
                                src={chiot.photos[index]}
                                alt={`${chiot.nom}, ${chiot.race}, photo ${index + 1}`}
                                className="size-full object-cover"
                            />
                            <BadgeStatut
                                statut={chiot.statut}
                                className="absolute top-4 left-4"
                            />
                        </div>
                        {chiot.photos.length > 1 && (
                            <div className="mt-3 flex gap-3">
                                {chiot.photos.map((src, i) => (
                                    <button
                                        key={src}
                                        type="button"
                                        onClick={() => setIndex(i)}
                                        aria-label={`Afficher la photo ${i + 1}`}
                                        aria-pressed={i === index}
                                        className={cn(
                                            'size-20 overflow-hidden rounded-[8px] border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre sm:size-24',
                                            i === index
                                                ? 'border-encre'
                                                : 'border-transparent opacity-70 hover:opacity-100',
                                        )}
                                    >
                                        <img
                                            src={src}
                                            alt=""
                                            className="size-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        <dl className="mt-6 hidden grid-cols-2 gap-3 sm:grid-cols-3 lg:grid">
                            {reperes.map((r) => (
                                <div
                                    key={r.libelle}
                                    className="rounded-[8px] bg-papier p-4"
                                >
                                    <dt className="text-sm text-gris">
                                        {r.libelle}
                                    </dt>
                                    <dd className="mt-1 text-[15px] font-normal">
                                        {r.valeur}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* Informations et prix */}
                    <div>
                        <p className="text-[15px] font-normal text-gris">
                            {chiot.race}
                        </p>
                        <h1 className="mt-1 text-5xl font-light tracking-tight sm:text-6xl">
                            {chiot.nom}
                        </h1>
                        <p className="mt-4 text-lg leading-relaxed text-gris">
                            {chiot.resume}
                        </p>

                        <p className="mt-5 flex items-center gap-2.5 rounded-[8px] bg-menthe px-4 py-3 text-[15px] font-normal">
                            <Icone nom="calendrier" className="size-4.5" />
                            Départ possible dès {chiot.depart}
                        </p>

                        {chiot.museauCourt && (
                            <p className="mt-3 rounded-[8px] bg-citron px-4 py-3 text-[15px] leading-relaxed">
                                Race à museau court : le transport aérien est
                                soumis à conditions (saison, compagnie, type de
                                vol). Nous confirmons la faisabilité avant tout
                                versement.
                            </p>
                        )}

                        {/* Simulateur de prix */}
                        <div className="mt-6 rounded-carte bg-papier p-5">
                            <label
                                htmlFor="pays"
                                className="mb-2 block text-sm text-gris"
                            >
                                Pays de livraison
                            </label>
                            <span className="relative block">
                                <select
                                    id="pays"
                                    value={pays}
                                    onChange={(e) => setPays(e.target.value)}
                                    className="h-12 w-full appearance-none rounded-[6px] border border-ligne bg-papier px-4 pr-10 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-encre"
                                >
                                    {destinations.map((d) => (
                                        <option key={d.code} value={d.code}>
                                            {d.pays} ({d.aeroport})
                                        </option>
                                    ))}
                                </select>
                                <Icone
                                    nom="chevron"
                                    className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-gris"
                                />
                            </span>

                            <dl className="mt-5 space-y-3 text-[15px]">
                                <div className="flex justify-between gap-4">
                                    <dt className="text-gris">Prix du chien</dt>
                                    <dd className="font-normal">
                                        {formatPrix(chiot.prix)}
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <dt className="text-gris">
                                        Forfait d’export vers {destination.pays}
                                    </dt>
                                    <dd className="font-normal">
                                        {formatPrix(destination.forfait)}
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-t border-ligne pt-4">
                                    <dt className="font-normal">
                                        Total, remis à {destination.aeroport}
                                    </dt>
                                    <dd
                                        key={pays}
                                        className="animate-fondu text-3xl font-light tracking-tight whitespace-nowrap"
                                    >
                                        {formatPrix(total)}
                                    </dd>
                                </div>
                            </dl>
                            <p className="mt-3 text-sm text-gris">
                                Acompte à la commande :{' '}
                                {formatPrix(total * site.acompte)}. Livraison à
                                domicile en option.
                            </p>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                            {reserve ? (
                                <LienBouton
                                    href="/elevage#contact"
                                    className="sm:flex-1"
                                >
                                    Commander un chien de cette race
                                </LienBouton>
                            ) : (
                                <LienBouton
                                    href={`/reserver/${chiot.slug}?pays=${pays}`}
                                    className="sm:flex-1"
                                >
                                    Réserver {chiot.nom}
                                </LienBouton>
                            )}
                        </div>

                        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
                            {reperes.map((r) => (
                                <div
                                    key={r.libelle}
                                    className="rounded-[8px] bg-papier p-4"
                                >
                                    <dt className="text-sm text-gris">
                                        {r.libelle}
                                    </dt>
                                    <dd className="mt-1 text-[15px] font-normal">
                                        {r.valeur}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                {/* Dossier d'export */}
                <Revele className="mt-14 rounded-carte bg-papier p-7">
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-light tracking-tight">
                                Où en est le dossier de {chiot.nom}
                            </h2>
                            <p className="mt-2 text-[15px] text-gris">
                                {chiot.dossier} étape
                                {chiot.dossier > 1 ? 's' : ''} sur{' '}
                                {etapesExport.length} franchie
                                {chiot.dossier > 1 ? 's' : ''}.
                            </p>
                        </div>
                        <Link
                            href="/fonctionnement"
                            className="text-[15px] font-normal underline underline-offset-4"
                        >
                            Comprendre les étapes
                        </Link>
                    </div>
                    <FriseDossier franchies={chiot.dossier} />
                </Revele>

                {/* Détails */}
                <div className="mt-5 grid gap-5 lg:grid-cols-3">
                    <section className="rounded-carte bg-papier p-7 lg:col-span-2">
                        <h2 className="text-2xl font-light tracking-tight">
                            À propos de {chiot.nom}
                        </h2>
                        <p className="mt-4 text-[17px] leading-relaxed text-gris">
                            {chiot.description}
                        </p>

                        <h3 className="mt-8 text-lg font-normal">
                            Tempérament
                        </h3>
                        <div className="mt-4 grid gap-5 sm:grid-cols-3">
                            <Jauge
                                libelle="Énergie"
                                valeur={chiot.temperament.energie}
                            />
                            <Jauge
                                libelle="Sociabilité"
                                valeur={chiot.temperament.sociabilite}
                            />
                            <Jauge
                                libelle="Facilité d’éducation"
                                valeur={chiot.temperament.education}
                            />
                        </div>
                    </section>

                    <section
                        className={cn(
                            'rounded-carte p-7',
                            teintes[chiot.teinte],
                        )}
                    >
                        <h2 className="text-2xl font-light tracking-tight">
                            Compris dans le forfait
                        </h2>
                        <ul className="mt-5 space-y-3 text-[15px]">
                            {forfaitComprend.map((ligne) => (
                                <li key={ligne} className="flex gap-3">
                                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-encre text-white">
                                        <Icone
                                            nom="coche"
                                            className="size-3 stroke-2"
                                        />
                                    </span>
                                    {ligne}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                {similaires.length > 0 && (
                    <section className="pt-20">
                        <TitreSection titre="Ils pourraient aussi vous plaire" />
                        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {similaires.map((c) => (
                                <CarteChiot key={c.slug} chiot={c} />
                            ))}
                        </div>
                    </section>
                )}
            </Conteneur>
        </MiseEnPage>
    );
}
