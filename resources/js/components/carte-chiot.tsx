import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { BadgeStatut, Icone } from '@/components/ui';
import type { Chiot } from '@/data/chiots';
import { formatPrix, teintes } from '@/data/chiots';
import { cn } from '@/lib/utils';

export function CarteChiot({ chiot }: { chiot: Chiot }) {
    const [favori, setFavori] = useState(false);

    return (
        <article className="group relative flex flex-col rounded-carte bg-papier p-3 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(21,21,21,0.4)]">
            <div
                className={cn(
                    'relative aspect-[4/3.4] overflow-hidden rounded-[8px]',
                    teintes[chiot.teinte],
                )}
            >
                <img
                    src={chiot.photos[0]}
                    alt={`${chiot.nom}, ${chiot.race}`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <BadgeStatut
                    statut={chiot.statut}
                    className="absolute top-3 left-3"
                />
            </div>

            <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-xl font-normal">
                        <Link
                            href={`/chiots/${chiot.slug}`}
                            className="after:absolute after:inset-0 after:rounded-carte focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-encre"
                        >
                            {chiot.nom}
                        </Link>
                    </h3>
                    <p className="text-sm text-gris">{chiot.age}</p>
                </div>
                <p className="mt-0.5 text-[15px] text-gris">
                    {chiot.race} · {chiot.sexe}
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-gris">
                    <Icone nom="calendrier" className="size-4" />
                    Départ possible dès {chiot.depart}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-ligne pt-4">
                    <p className="text-lg font-normal">
                        {formatPrix(chiot.prix)}
                    </p>
                    <span className="flex items-center gap-2 text-sm font-normal">
                        <span className="translate-x-2 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                            Voir la fiche
                        </span>
                        <span className="grid size-10 place-items-center rounded-full bg-creme transition-colors duration-300 group-hover:bg-encre group-hover:text-white">
                            <Icone nom="fleche" className="size-4.5" />
                        </span>
                    </span>
                </div>
            </div>

            <button
                type="button"
                onClick={() => setFavori(!favori)}
                aria-pressed={favori}
                aria-label={
                    favori
                        ? `Retirer ${chiot.nom} des favoris`
                        : `Ajouter ${chiot.nom} aux favoris`
                }
                className="absolute top-6 right-6 z-10 grid size-10 place-items-center rounded-full bg-papier/90 backdrop-blur-sm transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre active:scale-90"
            >
                <Icone
                    nom="coeur"
                    className={cn(
                        'size-4.5 transition-colors',
                        favori && 'fill-encre',
                    )}
                />
            </button>
        </article>
    );
}
