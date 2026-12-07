import { useState } from 'react';
import type { FormEvent } from 'react';
import { Revele } from '@/components/animations';
import { MiseEnPage } from '@/components/mise-en-page';
import {
    Bouton,
    Conteneur,
    Icone,
    LienBouton,
    TitreSection,
} from '@/components/ui';
import type { NomIcone } from '@/components/ui';
import { faq, site, teintes } from '@/data/chiots';
import type { Teinte } from '@/data/chiots';
import { cn } from '@/lib/utils';

const engagements: { titre: string; texte: string; teinte: Teinte }[] = [
    {
        titre: 'Des chiens que vous voyez',
        texte: 'De nouvelles photos chaque semaine dans votre espace. Le numéro de puce vous est communiqué dès sa pose.',
        teinte: 'abricot',
    },
    {
        titre: 'Des documents vérifiables',
        texte: 'Résultat du laboratoire, certificat officiel, billet d’avion : chaque pièce est déposée dans votre espace.',
        teinte: 'ciel',
    },
    {
        titre: 'Aucun départ avant l’heure',
        texte: 'Nous ne faisons pas voyager un chien qui ne remplit pas les conditions européennes, quel que soit son âge.',
        teinte: 'citron',
    },
];

const coordonnees: { icone: NomIcone; libelle: string; valeur: string }[] = [
    { icone: 'lieu', libelle: 'Adresse', valeur: site.adresse },
    { icone: 'telephone', libelle: 'Téléphone', valeur: site.telephone },
    { icone: 'mail', libelle: 'E-mail', valeur: site.email },
    { icone: 'horloge', libelle: 'Horaires', valeur: site.horaires },
];

const champ =
    'h-13 w-full rounded-[6px] border border-ligne bg-papier px-4 text-[15px] font-normal text-encre placeholder:text-gris/60 focus-visible:outline-2 focus-visible:outline-encre';

function Question({
    question,
    reponse,
    ouvertAuDepart,
}: {
    question: string;
    reponse: string;
    ouvertAuDepart: boolean;
}) {
    const [ouvert, setOuvert] = useState(ouvertAuDepart);

    return (
        <div className="rounded-[8px] bg-papier px-6">
            <h3>
                <button
                    type="button"
                    onClick={() => setOuvert(!ouvert)}
                    aria-expanded={ouvert}
                    className="flex w-full items-center justify-between gap-4 rounded-md py-5 text-left text-lg font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre"
                >
                    {question}
                    <span
                        className={cn(
                            'grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300',
                            ouvert
                                ? 'rotate-180 bg-encre text-white'
                                : 'bg-creme',
                        )}
                    >
                        <Icone nom="chevron" className="size-4.5" />
                    </span>
                </button>
            </h3>
            <div
                inert={!ouvert}
                className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                    ouvert
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0',
                )}
            >
                <p className="max-w-xl overflow-hidden text-[15px] leading-relaxed text-gris">
                    <span className="block pb-6">{reponse}</span>
                </p>
            </div>
        </div>
    );
}

export default function Elevage() {
    const [envoye, setEnvoye] = useState(false);

    const envoyer = (e: FormEvent) => {
        e.preventDefault();
        setEnvoye(true);
    };

    return (
        <MiseEnPage titre="À propos">
            {/* Présentation */}
            <Conteneur className="grid items-center gap-12 pt-12 lg:grid-cols-2 lg:gap-16 lg:pt-16">
                <div>
                    <p className="text-sm font-normal text-gris">
                        Notre élevage
                    </p>
                    <h1 className="mt-3 text-4xl leading-[1.08] font-light tracking-tight text-balance sm:text-6xl">
                        Un chenil à Yaoundé, des familles en Europe.
                    </h1>
                    <p className="mt-6 text-[17px] leading-relaxed text-gris">
                        {site.nom} élève des chiens de race à {site.ville}, au{' '}
                        {site.pays}, et les fait voyager vers l’Europe sur
                        commande. Notre métier tient en deux moitiés : bien
                        élever un chien, puis monter un dossier sanitaire sans
                        faille.
                    </p>
                    <p className="mt-4 text-[17px] leading-relaxed text-gris">
                        Un vétérinaire suit chaque chien de la naissance au
                        départ, et une équipe dédiée prépare les documents, le
                        vol et le contrôle à l’arrivée.
                    </p>
                    <LienBouton href="/chiots" className="mt-8">
                        Voir les chiens à réserver
                        <Icone nom="fleche" className="size-4.5" />
                    </LienBouton>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-[3/4] animate-monte overflow-hidden rounded-[14px] bg-ciel [animation-delay:120ms]">
                        <img
                            src="/images/chiens/plage.jpg"
                            alt="Un chien courant sur la plage"
                            className="size-full object-cover"
                        />
                    </div>
                    <div className="mt-10 aspect-[3/4] animate-monte overflow-hidden rounded-[14px] bg-citron [animation-delay:240ms]">
                        <img
                            src="/images/chiens/golden-fleur.jpg"
                            alt="Un Golden Retriever tenant une fleur dans la gueule"
                            className="size-full object-cover"
                        />
                    </div>
                </div>
            </Conteneur>

            {/* Engagements */}
            <section className="pt-24">
                <Conteneur>
                    <TitreSection
                        surtitre="Nos engagements"
                        titre="Acheter un chien à distance demande des preuves"
                    />
                    <div className="mt-10 grid gap-3 lg:grid-cols-3">
                        {engagements.map((e, i) => (
                            <Revele
                                key={e.titre}
                                delai={i * 90}
                                className={cn(
                                    'rounded-carte p-7',
                                    teintes[e.teinte],
                                )}
                            >
                                <h3 className="text-2xl font-light tracking-tight">
                                    {e.titre}
                                </h3>
                                <p className="mt-3 text-[15px] leading-relaxed text-encre/75">
                                    {e.texte}
                                </p>
                            </Revele>
                        ))}
                    </div>
                </Conteneur>
            </section>

            {/* Questions */}
            <section className="pt-24">
                <Conteneur className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
                    <TitreSection
                        surtitre="Questions fréquentes"
                        titre="Avant de réserver"
                        texte="Une question qui n’est pas dans la liste ? Écrivez-nous, nous répondons sous 24 heures."
                    />
                    <div className="space-y-3">
                        {faq.map((item, i) => (
                            <Question
                                key={item.question}
                                question={item.question}
                                reponse={item.reponse}
                                ouvertAuDepart={i === 0}
                            />
                        ))}
                    </div>
                </Conteneur>
            </section>

            {/* Contact */}
            <section id="contact" className="scroll-mt-24 pt-24">
                <Conteneur>
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        <div className="min-w-0 rounded-carte bg-lilas p-5 sm:p-10">
                            <h2 className="text-3xl leading-tight font-light tracking-tight sm:text-[42px]">
                                Parlons de votre projet
                            </h2>
                            <p className="mt-4 text-[17px] leading-relaxed text-encre/75">
                                Dites-nous la race que vous cherchez et votre
                                pays. Nous vous répondons avec les chiens en
                                préparation et un calendrier réaliste.
                            </p>
                            <ul className="mt-8 space-y-4">
                                {coordonnees.map((c) => (
                                    <li
                                        key={c.libelle}
                                        className="flex items-center gap-4"
                                    >
                                        <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-papier/70">
                                            <Icone nom={c.icone} />
                                        </span>
                                        <span>
                                            <span className="block text-sm text-encre/60">
                                                {c.libelle}
                                            </span>
                                            <span className="block text-[15px] font-normal">
                                                {c.valeur}
                                            </span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="min-w-0 rounded-carte bg-papier p-5 sm:p-10">
                            {envoye ? (
                                <div
                                    role="status"
                                    className="flex h-full flex-col justify-center"
                                >
                                    <h3 className="text-3xl font-light tracking-tight">
                                        Message envoyé
                                    </h3>
                                    <p className="mt-3 text-[17px] leading-relaxed text-gris">
                                        Nous vous répondons par e-mail sous 24
                                        heures.
                                    </p>
                                    <Bouton
                                        variante="clair"
                                        onClick={() => setEnvoye(false)}
                                        className="mt-8 self-start"
                                    >
                                        Écrire un autre message
                                    </Bouton>
                                </div>
                            ) : (
                                <form onSubmit={envoyer} className="space-y-5">
                                    <h3 className="text-xl font-normal">
                                        Nous écrire
                                    </h3>
                                    <div>
                                        <label
                                            htmlFor="contact-nom"
                                            className="mb-2 block text-sm text-gris"
                                        >
                                            Nom complet
                                        </label>
                                        <input
                                            id="contact-nom"
                                            required
                                            autoComplete="name"
                                            className={champ}
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="contact-telephone"
                                            className="mb-2 block text-sm text-gris"
                                        >
                                            Téléphone
                                        </label>
                                        <input
                                            id="contact-telephone"
                                            type="tel"
                                            required
                                            autoComplete="tel"
                                            placeholder="+33 6 00 00 00 00"
                                            className={champ}
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="contact-message"
                                            className="mb-2 block text-sm text-gris"
                                        >
                                            Votre message
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            rows={4}
                                            placeholder="Race recherchée, pays de livraison, période souhaitée"
                                            className={cn(
                                                champ,
                                                'h-auto py-3 leading-relaxed',
                                            )}
                                        />
                                    </div>
                                    <Bouton type="submit" className="w-full">
                                        Envoyer
                                    </Bouton>
                                </form>
                            )}
                        </div>
                    </div>
                </Conteneur>
            </section>
        </MiseEnPage>
    );
}
