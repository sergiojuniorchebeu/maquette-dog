import { Revele } from '@/components/animations';
import { MiseEnPage } from '@/components/mise-en-page';
import { Conteneur, Icone, LienBouton, TitreSection } from '@/components/ui';
import {
    destinations,
    etapesExport,
    forfaitComprend,
    formatPrix,
    site,
    teintes,
} from '@/data/chiots';
import type { Teinte } from '@/data/chiots';
import { cn } from '@/lib/utils';

const garanties: { titre: string; texte: string; teinte: Teinte }[] = [
    {
        titre: 'Titrage insuffisant',
        texte: 'Le vaccin est refait à nos frais et le départ est décalé. Vous êtes prévenu le jour même du résultat.',
        teinte: 'abricot',
    },
    {
        titre: 'Chien inapte au voyage',
        texte: 'Si un vétérinaire déclare le chien inapte avant le vol, tous vos versements sont remboursés.',
        teinte: 'ciel',
    },
    {
        titre: 'Refus à l’arrivée',
        texte: 'Si le dossier est refusé au contrôle par notre faute, nous prenons en charge les frais et le remboursement.',
        teinte: 'citron',
    },
];

const regles = [
    'Puce électronique posée avant le vaccin contre la rage',
    'Vaccin contre la rage à 12 semaines au plus tôt',
    'Prise de sang de titrage au moins 30 jours après le vaccin',
    'Analyse par un laboratoire agréé par l’Union européenne',
    'Trois mois entre la prise de sang et l’arrivée',
    'Certificat sanitaire signé par les services vétérinaires officiels',
    'Contrôle vétérinaire à l’aéroport d’arrivée',
];

export default function Fonctionnement() {
    return (
        <MiseEnPage titre="Comment ça marche">
            <Conteneur className="pt-12 lg:pt-16">
                <p className="animate-monte text-sm font-normal text-gris">
                    Comment ça marche
                </p>
                <h1 className="mt-3 max-w-3xl animate-monte text-4xl leading-[1.08] font-light tracking-tight text-balance [animation-delay:90ms] sm:text-6xl">
                    Du Cameroun à votre porte, étape par étape.
                </h1>
                <p className="mt-6 max-w-2xl animate-monte text-[17px] leading-relaxed text-gris [animation-delay:180ms]">
                    Faire entrer un chien dans l’Union européenne prend du
                    temps, et c’est normal : les règles sanitaires fixent le
                    calendrier. Un chien né au {site.pays} arrive en Europe à{' '}
                    {site.ageMinimum} au plus tôt. Voici ce qui se passe
                    entre-temps, et ce que vous voyez dans votre espace.
                </p>

                {/* Frise */}
                <ol className="mt-14 border-l border-ligne pl-8 sm:pl-10">
                    {etapesExport.map((etape, i) => (
                        <li
                            key={etape.titre}
                            className="relative pb-10 last:pb-0"
                        >
                            <span className="absolute top-0 -left-8 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-encre text-sm font-medium text-white sm:-left-10">
                                {i + 1}
                            </span>
                            <Revele className="rounded-carte bg-papier p-6 sm:p-7">
                                <div className="flex flex-wrap items-baseline justify-between gap-3">
                                    <h2 className="text-2xl font-light tracking-tight">
                                        {etape.titre}
                                    </h2>
                                    <span className="rounded-full bg-creme px-3 py-1 text-[13px] font-normal">
                                        {etape.duree}
                                    </span>
                                </div>
                                <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-gris">
                                    {etape.texte}
                                </p>
                            </Revele>
                        </li>
                    ))}
                </ol>
            </Conteneur>

            {/* Tarifs */}
            <section className="pt-24">
                <Conteneur className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
                    <div>
                        <TitreSection
                            surtitre="Pays livrés et tarifs"
                            titre="Un prix en deux lignes"
                            texte="Le prix du chien figure sur sa fiche. Le forfait d’export dépend de votre pays et couvre tout le dossier, du premier vaccin à l’aéroport d’arrivée."
                        />
                        <ul className="mt-8 space-y-3 text-[15px]">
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
                    </div>

                    <Revele className="h-fit rounded-carte bg-papier p-6">
                        <table className="w-full border-collapse text-[15px]">
                            <thead>
                                <tr className="border-b border-ligne text-left text-sm text-gris">
                                    <th
                                        scope="col"
                                        className="px-2 py-3 font-normal"
                                    >
                                        Pays
                                    </th>
                                    <th
                                        scope="col"
                                        className="hidden px-2 py-3 font-normal sm:table-cell"
                                    >
                                        Aéroport d’arrivée
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-2 py-3 text-right font-normal"
                                    >
                                        Forfait d’export
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {destinations.map((d) => (
                                    <tr
                                        key={d.code}
                                        className="border-b border-ligne transition-colors last:border-0 hover:bg-creme/60"
                                    >
                                        <th
                                            scope="row"
                                            className="px-2 py-3.5 text-left font-normal"
                                        >
                                            {d.pays}
                                        </th>
                                        <td className="hidden px-2 py-3.5 text-gris sm:table-cell">
                                            {d.aeroport}
                                        </td>
                                        <td className="px-2 py-3.5 text-right font-normal whitespace-nowrap tabular-nums">
                                            {formatPrix(d.forfait)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Revele>
                </Conteneur>
            </section>

            {/* Règles */}
            <section className="pt-24">
                <Conteneur>
                    <div className="grid gap-8 rounded-[14px] bg-lilas px-7 py-10 sm:px-12 lg:grid-cols-[1fr_1.3fr]">
                        <div>
                            <h2 className="text-3xl leading-tight font-light tracking-tight sm:text-[42px]">
                                Ce que l’Europe exige
                            </h2>
                            <p className="mt-4 text-[17px] leading-relaxed text-encre/75">
                                Nous appliquons ces règles pour chaque chien.
                                Certaines races sont interdites ou réglementées
                                selon le pays : nous le vérifions avant toute
                                commande.
                            </p>
                        </div>
                        <ul className="space-y-3 text-[15px]">
                            {regles.map((regle) => (
                                <li
                                    key={regle}
                                    className="flex gap-3 rounded-[8px] bg-papier/70 px-4 py-3"
                                >
                                    <Icone
                                        nom="bouclier"
                                        className="mt-0.5 size-4.5"
                                    />
                                    {regle}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Conteneur>
            </section>

            {/* Garanties */}
            <section className="pt-24">
                <Conteneur>
                    <TitreSection
                        surtitre="Si quelque chose ne se passe pas comme prévu"
                        titre="Trois cas, trois engagements écrits"
                    />
                    <div className="mt-10 grid gap-3 lg:grid-cols-3">
                        {garanties.map((g, i) => (
                            <Revele
                                key={g.titre}
                                delai={i * 90}
                                className={cn(
                                    'rounded-carte p-7',
                                    teintes[g.teinte],
                                )}
                            >
                                <h3 className="text-2xl font-light tracking-tight">
                                    {g.titre}
                                </h3>
                                <p className="mt-3 text-[15px] leading-relaxed text-encre/75">
                                    {g.texte}
                                </p>
                            </Revele>
                        ))}
                    </div>
                    <div className="mt-10 flex justify-center">
                        <LienBouton href="/chiots">
                            Voir les chiens à réserver
                            <Icone nom="fleche" className="size-4.5" />
                        </LienBouton>
                    </div>
                </Conteneur>
            </section>
        </MiseEnPage>
    );
}
