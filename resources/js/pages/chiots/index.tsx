import { useState } from 'react';
import { Revele } from '@/components/animations';
import { CarteChiot } from '@/components/carte-chiot';
import { MiseEnPage } from '@/components/mise-en-page';
import { Bouton, Conteneur, Icone } from '@/components/ui';
import { chiots, forfaitDepuis, formatPrix, races } from '@/data/chiots';
import type { Sexe, Taille } from '@/data/chiots';
import { cn } from '@/lib/utils';

const tailles: Taille[] = ['Petit', 'Moyen', 'Grand'];
const sexes: Sexe[] = ['Mâle', 'Femelle'];
const prixMax = Math.max(...chiots.map((c) => c.prix));
const prixMin = Math.min(...chiots.map((c) => c.prix));

type Tri = 'recent' | 'prix-asc' | 'prix-desc';

const parPage = 9;

function raceInitiale() {
    if (typeof window === 'undefined') {
        return '';
    }

    const race = new URLSearchParams(window.location.search).get('race') ?? '';

    return races.some((r) => r.slug === race) ? race : '';
}

function Puce({
    actif,
    onClick,
    children,
}: {
    actif: boolean;
    onClick: () => void;
    children: string;
}) {
    return (
        <button
            type="button"
            aria-pressed={actif}
            onClick={onClick}
            className={cn(
                'h-10 rounded-full border px-4 text-[15px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre',
                actif
                    ? 'border-encre bg-encre text-white'
                    : 'border-ligne bg-papier text-encre hover:border-encre/30',
            )}
        >
            {children}
        </button>
    );
}

const champ =
    'h-12 w-full appearance-none rounded-[6px] border border-ligne bg-papier px-4 text-[15px] font-normal text-encre focus-visible:outline-2 focus-visible:outline-encre';

export default function Catalogue() {
    const [race, setRace] = useState(raceInitiale);
    const [taille, setTaille] = useState<Taille | null>(null);
    const [sexe, setSexe] = useState<Sexe | null>(null);
    const [budget, setBudget] = useState(prixMax);
    const [disponibles, setDisponibles] = useState(false);
    const [filtresOuverts, setFiltresOuverts] = useState(false);
    const [tri, setTri] = useState<Tri>('recent');
    const [page, setPage] = useState(1);

    const filtreActif =
        race !== '' ||
        taille !== null ||
        sexe !== null ||
        budget < prixMax ||
        disponibles;

    const reinitialiser = () => {
        setRace('');
        setTaille(null);
        setSexe(null);
        setBudget(prixMax);
        setDisponibles(false);
    };

    const resultats = chiots
        .filter(
            (c) =>
                (race === '' || c.raceSlug === race) &&
                (taille === null || c.taille === taille) &&
                (sexe === null || c.sexe === sexe) &&
                c.prix <= budget &&
                (!disponibles || c.statut === 'disponible'),
        )
        .toSorted((a, b) =>
            tri === 'prix-asc'
                ? a.prix - b.prix
                : tri === 'prix-desc'
                  ? b.prix - a.prix
                  : 0,
        );

    const pages = Math.max(1, Math.ceil(resultats.length / parPage));
    const courante = Math.min(page, pages);
    const visibles = resultats.slice(
        (courante - 1) * parPage,
        courante * parPage,
    );

    const changerPage = (n: number) => {
        setPage(n);
        document
            .getElementById('resultats')
            ?.scrollIntoView({ block: 'start' });
    };

    return (
        <MiseEnPage titre="Nos chiens">
            <Conteneur className="pt-12 lg:pt-16">
                <p className="text-sm font-normal text-gris">Nos chiens</p>
                <h1 className="mt-3 max-w-2xl text-4xl leading-tight font-light tracking-tight text-balance sm:text-6xl">
                    Les chiens ouverts à la réservation
                </h1>
                <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-gris">
                    Filtrez par race, gabarit ou budget. Le prix affiché est
                    celui du chien ; le forfait d’export s’ajoute selon votre
                    pays, à partir de {formatPrix(forfaitDepuis)}.
                </p>

                {/* Filtres */}
                <section
                    aria-label="Filtres"
                    className="mt-8 rounded-carte bg-papier p-4 sm:mt-10 sm:p-6"
                >
                    <button
                        type="button"
                        onClick={() => setFiltresOuverts(!filtresOuverts)}
                        aria-expanded={filtresOuverts}
                        aria-controls="champs-filtres"
                        className="flex h-11 w-full items-center justify-between rounded-[6px] px-1 text-[15px] font-normal focus-visible:outline-2 focus-visible:outline-encre md:hidden"
                    >
                        <span className="flex items-center gap-3">
                            <Icone nom="filtre" className="size-4.5" />
                            Filtrer les chiens
                        </span>
                        <Icone
                            nom="chevron"
                            className={cn(
                                'size-4.5 transition-transform duration-300',
                                filtresOuverts && 'rotate-180',
                            )}
                        />
                    </button>
                    <div
                        id="champs-filtres"
                        className={cn(
                            'gap-5 md:grid md:grid-cols-2 lg:grid-cols-[1.1fr_auto_auto_1.2fr] lg:items-end',
                            filtresOuverts
                                ? 'mt-4 grid animate-fondu'
                                : 'hidden',
                        )}
                    >
                        <label className="block">
                            <span className="mb-2 block text-sm text-gris">
                                Race
                            </span>
                            <span className="relative block">
                                <select
                                    value={race}
                                    onChange={(e) => setRace(e.target.value)}
                                    className={cn(champ, 'pr-10')}
                                >
                                    <option value="">Toutes les races</option>
                                    {races.map((r) => (
                                        <option key={r.slug} value={r.slug}>
                                            {r.nom}
                                        </option>
                                    ))}
                                </select>
                                <Icone
                                    nom="chevron"
                                    className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-gris"
                                />
                            </span>
                        </label>

                        <fieldset>
                            <legend className="mb-2 text-sm text-gris">
                                Gabarit
                            </legend>
                            <div className="flex flex-wrap gap-2">
                                {tailles.map((t) => (
                                    <Puce
                                        key={t}
                                        actif={taille === t}
                                        onClick={() =>
                                            setTaille(taille === t ? null : t)
                                        }
                                    >
                                        {t}
                                    </Puce>
                                ))}
                            </div>
                        </fieldset>

                        <fieldset>
                            <legend className="mb-2 text-sm text-gris">
                                Sexe
                            </legend>
                            <div className="flex flex-wrap gap-2">
                                {sexes.map((s) => (
                                    <Puce
                                        key={s}
                                        actif={sexe === s}
                                        onClick={() =>
                                            setSexe(sexe === s ? null : s)
                                        }
                                    >
                                        {s}
                                    </Puce>
                                ))}
                            </div>
                        </fieldset>

                        <label className="block">
                            <span className="mb-2 flex justify-between text-sm text-gris">
                                <span>Budget maximum</span>
                                <span className="font-normal text-encre">
                                    {formatPrix(budget)}
                                </span>
                            </span>
                            <input
                                type="range"
                                min={prixMin}
                                max={prixMax}
                                step={50}
                                value={budget}
                                onChange={(e) =>
                                    setBudget(Number(e.target.value))
                                }
                                className="h-10 w-full accent-encre"
                            />
                        </label>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ligne pt-5">
                        <label className="flex cursor-pointer items-center gap-3 text-[15px] font-normal">
                            <input
                                type="checkbox"
                                checked={disponibles}
                                onChange={(e) =>
                                    setDisponibles(e.target.checked)
                                }
                                className="size-5 rounded accent-encre"
                            />
                            À réserver uniquement
                        </label>

                        {filtreActif && (
                            <button
                                type="button"
                                onClick={reinitialiser}
                                className="text-[15px] font-normal text-gris underline underline-offset-4 hover:text-encre"
                            >
                                Effacer les filtres
                            </button>
                        )}
                    </div>
                </section>

                {/* Résultats */}
                <div
                    id="resultats"
                    className="mt-10 flex scroll-mt-28 flex-wrap items-center justify-between gap-4"
                >
                    <p className="text-[15px] text-gris" aria-live="polite">
                        <span className="font-normal text-encre">
                            {resultats.length}
                        </span>{' '}
                        chien
                        {resultats.length > 1 ? 's' : ''}
                    </p>
                    <label className="flex items-center gap-3 text-[15px] text-gris">
                        Trier par
                        <span className="relative block">
                            <select
                                value={tri}
                                onChange={(e) => setTri(e.target.value as Tri)}
                                className={cn(champ, 'h-11 w-auto pr-10')}
                            >
                                <option value="recent">Nouveautés</option>
                                <option value="prix-asc">Prix croissant</option>
                                <option value="prix-desc">
                                    Prix décroissant
                                </option>
                            </select>
                            <Icone
                                nom="chevron"
                                className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-gris"
                            />
                        </span>
                    </label>
                </div>

                {resultats.length > 0 ? (
                    <>
                        <div
                            key={courante}
                            className="mt-6 grid animate-fondu grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
                        >
                            {visibles.map((chiot, i) => (
                                <Revele
                                    key={chiot.slug}
                                    delai={(i % 3) * 80}
                                    className="grid"
                                >
                                    <CarteChiot chiot={chiot} />
                                </Revele>
                            ))}
                        </div>

                        {pages > 1 && (
                            <nav
                                aria-label="Pagination"
                                className="mt-10 flex items-center justify-center gap-2"
                            >
                                <button
                                    type="button"
                                    onClick={() => changerPage(courante - 1)}
                                    disabled={courante === 1}
                                    aria-label="Page précédente"
                                    className="grid size-12 place-items-center rounded-full border border-ligne bg-papier transition-colors hover:border-encre/30 disabled:opacity-40"
                                >
                                    <Icone
                                        nom="fleche"
                                        className="size-4.5 rotate-180"
                                    />
                                </button>
                                {Array.from(
                                    { length: pages },
                                    (_, i) => i + 1,
                                ).map((n) => (
                                    <button
                                        key={n}
                                        type="button"
                                        onClick={() => changerPage(n)}
                                        aria-current={
                                            n === courante ? 'page' : undefined
                                        }
                                        className={cn(
                                            'size-12 rounded-full text-[15px] font-normal transition-colors',
                                            n === courante
                                                ? 'bg-encre text-white'
                                                : 'hover:bg-encre/5',
                                        )}
                                    >
                                        {n}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => changerPage(courante + 1)}
                                    disabled={courante === pages}
                                    aria-label="Page suivante"
                                    className="grid size-12 place-items-center rounded-full border border-ligne bg-papier transition-colors hover:border-encre/30 disabled:opacity-40"
                                >
                                    <Icone nom="fleche" className="size-4.5" />
                                </button>
                            </nav>
                        )}
                    </>
                ) : (
                    <div className="mt-6 rounded-carte bg-papier px-6 py-16 text-center">
                        <span className="mx-auto grid size-14 place-items-center rounded-[8px] bg-ciel">
                            <Icone nom="filtre" />
                        </span>
                        <h2 className="mt-6 text-2xl font-light tracking-tight">
                            Aucun chien ne correspond à ces critères
                        </h2>
                        <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-gris">
                            Élargissez votre budget ou retirez un filtre. De
                            nouvelles portées arrivent chaque mois.
                        </p>
                        <Bouton onClick={reinitialiser} className="mt-8">
                            Effacer les filtres
                        </Bouton>
                    </div>
                )}
            </Conteneur>
        </MiseEnPage>
    );
}
