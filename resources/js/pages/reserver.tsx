import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { MiseEnPage } from '@/components/mise-en-page';
import { Bouton, Conteneur, Icone, LienBouton } from '@/components/ui';
import type { NomIcone } from '@/components/ui';
import {
    destinations,
    formatPrix,
    site,
    teintes,
    trouverChiot,
} from '@/data/chiots';
import { cn } from '@/lib/utils';
import { Introuvable } from '@/pages/chiots/fiche';

type Remise = 'aeroport' | 'domicile';
type Champs = { nom: string; telephone: string; email: string; ville: string };
type Erreurs = Partial<Record<keyof Champs | 'conditions', string>>;

const fraisDomicile = 180;

const champ =
    'h-13 w-full rounded-[6px] border bg-papier px-4 text-[15px] font-normal text-encre placeholder:text-gris/60 focus-visible:outline-2 focus-visible:outline-encre';

function paysInitial() {
    if (typeof window === 'undefined') {
        return destinations[0].code;
    }

    const code = new URLSearchParams(window.location.search).get('pays');

    return destinations.some((d) => d.code === code)
        ? (code as string)
        : destinations[0].code;
}

function Champ({
    id,
    libelle,
    erreur,
    children,
}: {
    id: string;
    libelle: string;
    erreur?: string;
    children: ReactNode;
}) {
    return (
        <div>
            <label htmlFor={id} className="mb-2 block text-sm text-gris">
                {libelle}
            </label>
            {children}
            {erreur && (
                <p
                    id={`${id}-erreur`}
                    className="mt-2 text-sm font-normal text-red-700"
                >
                    {erreur}
                </p>
            )}
        </div>
    );
}

const modes: {
    valeur: Remise;
    icone: NomIcone;
    titre: string;
    texte: string;
}[] = [
    {
        valeur: 'aeroport',
        icone: 'lieu',
        titre: 'Remise à l’aéroport',
        texte: 'Après le contrôle vétérinaire, sans frais',
    },
    {
        valeur: 'domicile',
        icone: 'camion',
        titre: 'Livraison à domicile',
        texte: `Transport agréé, ${formatPrix(fraisDomicile)}`,
    },
];

export default function Reserver({ slug }: { slug: string }) {
    const chiot = trouverChiot(slug);
    const [champs, setChamps] = useState<Champs>({
        nom: '',
        telephone: '',
        email: '',
        ville: '',
    });
    const [pays, setPays] = useState(paysInitial);
    const [remise, setRemise] = useState<Remise>('aeroport');
    const [conditions, setConditions] = useState(false);
    const [erreurs, setErreurs] = useState<Erreurs>({});
    const [envoye, setEnvoye] = useState(false);

    if (!chiot || chiot.statut === 'reserve') {
        return <Introuvable />;
    }

    const destination =
        destinations.find((d) => d.code === pays) ?? destinations[0];
    const total =
        chiot.prix +
        destination.forfait +
        (remise === 'domicile' ? fraisDomicile : 0);
    const acompte = Math.round(total * site.acompte);
    const deuxieme = Math.round(total * 0.4);
    const versements = [
        { quand: 'À la commande', montant: acompte },
        { quand: 'Au résultat du titrage', montant: deuxieme },
        {
            quand: 'Avant l’embarquement',
            montant: total - acompte - deuxieme,
        },
    ];

    const saisir = (cle: keyof Champs) => (valeur: string) => {
        setChamps({ ...champs, [cle]: valeur });
        setErreurs({ ...erreurs, [cle]: undefined });
    };

    const envoyer = (e: FormEvent) => {
        e.preventDefault();
        const trouvees: Erreurs = {};

        if (champs.nom.trim().length < 2) {
            trouvees.nom = 'Indiquez votre nom complet.';
        }

        if (champs.telephone.replace(/\D/g, '').length < 8) {
            trouvees.telephone = 'Indiquez un numéro de téléphone valide.';
        }

        if (!/^\S+@\S+\.\S+$/.test(champs.email)) {
            trouvees.email = 'Indiquez une adresse e-mail valide.';
        }

        if (champs.ville.trim().length < 2) {
            trouvees.ville = 'Indiquez votre ville.';
        }

        if (!conditions) {
            trouvees.conditions =
                'Acceptez les conditions de vente pour continuer.';
        }

        setErreurs(trouvees);

        if (Object.keys(trouvees).length === 0) {
            setEnvoye(true);
            window.scrollTo({ top: 0 });
        }
    };

    const entree = (cle: keyof Champs) => ({
        id: cle,
        value: champs[cle],
        onChange: (e: { target: { value: string } }) =>
            saisir(cle)(e.target.value),
        'aria-invalid': Boolean(erreurs[cle]),
        'aria-describedby': `${cle}-erreur`,
        className: cn(champ, erreurs[cle] ? 'border-red-600' : 'border-ligne'),
    });

    const recapitulatif = (
        <aside className="h-fit rounded-carte bg-papier p-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-4">
                <div
                    className={cn(
                        'size-20 shrink-0 overflow-hidden rounded-[8px]',
                        teintes[chiot.teinte],
                    )}
                >
                    <img
                        src={chiot.photos[0]}
                        alt=""
                        className="size-full object-cover"
                    />
                </div>
                <div>
                    <p className="text-xl font-normal">{chiot.nom}</p>
                    <p className="text-[15px] text-gris">
                        {chiot.race} · {chiot.sexe} · {chiot.age}
                    </p>
                </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-ligne pt-5 text-[15px]">
                <div className="flex justify-between gap-4">
                    <dt className="text-gris">Prix du chien</dt>
                    <dd className="font-normal">{formatPrix(chiot.prix)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                    <dt className="text-gris">
                        Forfait d’export, {destination.pays}
                    </dt>
                    <dd className="font-normal">
                        {formatPrix(destination.forfait)}
                    </dd>
                </div>
                {remise === 'domicile' && (
                    <div className="flex justify-between gap-4">
                        <dt className="text-gris">Livraison à domicile</dt>
                        <dd className="font-normal">
                            {formatPrix(fraisDomicile)}
                        </dd>
                    </div>
                )}
                <div className="flex items-baseline justify-between gap-4 border-t border-ligne pt-4">
                    <dt className="font-normal">Total</dt>
                    <dd className="text-2xl font-light tracking-tight">
                        {formatPrix(total)}
                    </dd>
                </div>
            </dl>

            <h3 className="mt-6 text-sm text-gris">Paiement en trois fois</h3>
            <ol className="mt-3 space-y-2 text-[15px]">
                {versements.map((v, i) => (
                    <li
                        key={v.quand}
                        className="flex items-center justify-between gap-4 rounded-[6px] bg-creme px-4 py-3"
                    >
                        <span className="flex items-center gap-3">
                            <span className="grid size-6 place-items-center rounded-full bg-encre text-xs font-medium text-white">
                                {i + 1}
                            </span>
                            {v.quand}
                        </span>
                        <span className="font-normal whitespace-nowrap">
                            {formatPrix(v.montant)}
                        </span>
                    </li>
                ))}
            </ol>

            <p className="mt-5 rounded-[8px] bg-menthe p-4 text-sm leading-relaxed">
                Départ possible dès {chiot.depart}. Si le chien est déclaré
                inapte au voyage, vous êtes remboursé intégralement.
            </p>
        </aside>
    );

    if (envoye) {
        return (
            <MiseEnPage titre="Commande confirmée" infolettre={false}>
                <Conteneur className="grid gap-10 pt-12 lg:grid-cols-[1.3fr_1fr] lg:pt-16">
                    <div className="animate-monte">
                        <p className="text-sm font-normal text-gris">
                            Dossier n° PD-2026-0148
                        </p>
                        <h1 className="mt-3 text-4xl leading-tight font-light tracking-tight text-balance sm:text-5xl">
                            {chiot.nom} est réservé pour vous.
                        </h1>
                        <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-gris">
                            Votre acompte de {formatPrix(acompte)} est reçu et
                            votre dossier est ouvert. La confirmation part à{' '}
                            {champs.email}. Tout se suit depuis votre espace :
                            les étapes, les documents, les photos et les
                            prochains versements.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <LienBouton href="/espace/client">
                                Suivre mon dossier
                            </LienBouton>
                            <LienBouton href="/chiots" variante="clair">
                                Retour aux chiens
                            </LienBouton>
                        </div>
                    </div>
                    {recapitulatif}
                </Conteneur>
            </MiseEnPage>
        );
    }

    return (
        <MiseEnPage titre={`Réserver ${chiot.nom}`} infolettre={false}>
            <Conteneur className="pt-12 lg:pt-16">
                <p className="text-sm font-normal text-gris">Réservation</p>
                <h1 className="mt-3 text-4xl leading-tight font-light tracking-tight sm:text-5xl">
                    Réserver {chiot.nom}
                </h1>

                <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
                    <form
                        onSubmit={envoyer}
                        noValidate
                        className="rounded-carte bg-papier p-6 sm:p-8"
                    >
                        <h2 className="text-xl font-normal">Vos coordonnées</h2>
                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            <Champ
                                id="nom"
                                libelle="Nom complet"
                                erreur={erreurs.nom}
                            >
                                <input autoComplete="name" {...entree('nom')} />
                            </Champ>
                            <Champ
                                id="email"
                                libelle="Adresse e-mail"
                                erreur={erreurs.email}
                            >
                                <input
                                    type="email"
                                    autoComplete="email"
                                    {...entree('email')}
                                />
                            </Champ>
                            <Champ
                                id="telephone"
                                libelle="Téléphone ou WhatsApp"
                                erreur={erreurs.telephone}
                            >
                                <input
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="+33 6 00 00 00 00"
                                    {...entree('telephone')}
                                />
                            </Champ>
                        </div>

                        <h2 className="mt-9 text-xl font-normal">
                            Destination
                        </h2>
                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            <div>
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
                                        onChange={(e) =>
                                            setPays(e.target.value)
                                        }
                                        className={cn(
                                            champ,
                                            'appearance-none border-ligne pr-10',
                                        )}
                                    >
                                        {destinations.map((d) => (
                                            <option key={d.code} value={d.code}>
                                                {d.pays}
                                            </option>
                                        ))}
                                    </select>
                                    <Icone
                                        nom="chevron"
                                        className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-gris"
                                    />
                                </span>
                                <p className="mt-2 text-sm text-gris">
                                    Arrivée à {destination.aeroport}
                                </p>
                            </div>
                            <Champ
                                id="ville"
                                libelle="Votre ville"
                                erreur={erreurs.ville}
                            >
                                <input
                                    autoComplete="address-level2"
                                    {...entree('ville')}
                                />
                            </Champ>
                        </div>

                        <fieldset className="mt-9">
                            <legend className="text-xl font-normal">
                                Remise du chien
                            </legend>
                            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                {modes.map((mode) => (
                                    <label
                                        key={mode.valeur}
                                        className={cn(
                                            'flex cursor-pointer items-start gap-4 rounded-[8px] border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-encre',
                                            remise === mode.valeur
                                                ? 'border-encre bg-creme'
                                                : 'border-ligne hover:border-encre/30',
                                        )}
                                    >
                                        <input
                                            type="radio"
                                            name="remise"
                                            value={mode.valeur}
                                            checked={remise === mode.valeur}
                                            onChange={() =>
                                                setRemise(mode.valeur)
                                            }
                                            className="sr-only"
                                        />
                                        <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-ciel">
                                            <Icone nom={mode.icone} />
                                        </span>
                                        <span>
                                            <span className="block text-[15px] font-normal">
                                                {mode.titre}
                                            </span>
                                            <span className="block text-sm text-gris">
                                                {mode.texte}
                                            </span>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <div className="mt-9">
                            <label
                                htmlFor="message"
                                className="mb-2 block text-sm text-gris"
                            >
                                Un mot sur votre foyer (facultatif)
                            </label>
                            <textarea
                                id="message"
                                rows={4}
                                placeholder="Maison ou appartement, enfants, autres animaux"
                                className={cn(
                                    champ,
                                    'h-auto border-ligne py-3 leading-relaxed',
                                )}
                            />
                        </div>

                        <label className="mt-7 flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
                            <input
                                type="checkbox"
                                checked={conditions}
                                onChange={(e) => {
                                    setConditions(e.target.checked);
                                    setErreurs({
                                        ...erreurs,
                                        conditions: undefined,
                                    });
                                }}
                                className="mt-0.5 size-5 shrink-0 accent-encre"
                            />
                            J’accepte les conditions de vente et j’ai compris
                            que le départ dépend des délais sanitaires
                            européens.
                        </label>
                        {erreurs.conditions && (
                            <p className="mt-2 text-sm font-normal text-red-700">
                                {erreurs.conditions}
                            </p>
                        )}

                        <Bouton type="submit" className="mt-8 w-full">
                            Payer l’acompte de {formatPrix(acompte)} et réserver
                        </Bouton>
                        <p className="mt-3 text-center text-sm text-gris">
                            Paiement sécurisé par carte ou virement. Votre
                            dossier s’ouvre aussitôt, sans autre démarche.
                        </p>
                    </form>

                    {recapitulatif}
                </div>
            </Conteneur>
        </MiseEnPage>
    );
}
