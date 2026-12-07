import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { BadgeStatut, Icone } from '@/components/ui';
import type { Chiot } from '@/data/chiots';
import { formatPrix, teintes } from '@/data/chiots';
import { cn } from '@/lib/utils';

export function CarteChiot({ chiot }: { chiot: Chiot }) {
    const [favori, setFavori] = useState(false);

    return (
        <article className="group relative flex flex-col rounded-carte bg-papier p-2 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(21,21,21,0.4)] sm:p-3">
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
                    className="absolute top-2 left-2 sm:top-3 sm:left-3"
                />
            </div>

            <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1.5 sm:px-2 sm:pt-4 sm:pb-2">
                <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[17px] font-normal sm:text-xl">
                        <Link
                            href={`/chiots/${chiot.slug}`}
                            className="after:absolute after:inset-0 after:rounded-carte focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-encre"
                        >
                            {chiot.nom}
                        </Link>
                    </h3>
                    <p className="text-[13px] whitespace-nowrap text-gris sm:text-sm">
                        {chiot.age}
                    </p>
                </div>
                <p className="mt-0.5 text-[13px] text-gris sm:text-[15px]">
                    {chiot.race} · {chiot.sexe}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-gris sm:mt-3 sm:gap-2 sm:text-sm">
                    <Icone nom="calendrier" className="size-4 shrink-0" />
                    <span>
                        <span className="max-sm:hidden">
                            Départ possible dès{' '}
                        </span>
                        <span className="sm:hidden">Dès </span>
                        {chiot.depart}
                    </span>
                </p>

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-ligne pt-3 sm:mt-4 sm:pt-4">
                    <p className="text-base font-normal whitespace-nowrap sm:text-lg">
                        {formatPrix(chiot.prix)}
                    </p>
                    <span className="flex items-center gap-2 text-sm font-normal max-sm:hidden">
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
                className="absolute right-3 bottom-3 z-10 grid size-9 place-items-center rounded-full bg-papier/90 backdrop-blur-sm transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre active:scale-90 max-sm:bg-creme sm:top-6 sm:right-6 sm:bottom-auto sm:size-10"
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
