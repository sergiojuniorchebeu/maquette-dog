import { Link, router } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Revele } from '@/components/animations';
import { MiseEnPage } from '@/components/mise-en-page';
import { Bouton, Conteneur, Icone } from '@/components/ui';
import { teintes } from '@/data/chiots';
import { ordreRoles, roles } from '@/data/roles';
import { cn } from '@/lib/utils';

const champ =
    'h-13 w-full rounded-[6px] border border-ligne bg-papier px-4 text-[15px] font-normal text-encre placeholder:text-gris/60 focus-visible:outline-2 focus-visible:outline-encre';

export default function Connexion() {
    const envoyer = (e: FormEvent) => {
        e.preventDefault();
        router.visit('/espace/client');
    };

    return (
        <MiseEnPage titre="Connexion" infolettre={false}>
            <Conteneur className="grid gap-10 pt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pt-16">
                {/* Formulaire */}
                <div className="animate-monte">
                    <p className="text-sm font-normal text-gris">Mon compte</p>
                    <h1 className="mt-3 text-4xl leading-tight font-light tracking-tight sm:text-5xl">
                        Connexion
                    </h1>
                    <p className="mt-4 max-w-md text-[17px] leading-relaxed text-gris">
                        Suivez le dossier de votre chien, vos documents et vos
                        versements.
                    </p>

                    <form
                        onSubmit={envoyer}
                        className="mt-8 space-y-5 rounded-carte bg-papier p-6 sm:p-8"
                    >
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm text-gris"
                            >
                                Adresse e-mail
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="vous@exemple.com"
                                className={champ}
                            />
                        </div>
                        <div>
                            <div className="mb-2 flex justify-between text-sm">
                                <label htmlFor="mdp" className="text-gris">
                                    Mot de passe
                                </label>
                                <span className="font-normal underline underline-offset-4">
                                    Mot de passe oublié
                                </span>
                            </div>
                            <input
                                id="mdp"
                                type="password"
                                autoComplete="current-password"
                                className={champ}
                            />
                        </div>
                        <Bouton type="submit" className="w-full">
                            Se connecter
                        </Bouton>
                        <p className="text-center text-[15px] text-gris">
                            Pas encore de compte ?{' '}
                            <span className="font-normal text-encre underline underline-offset-4">
                                Créer un compte client
                            </span>
                        </p>
                    </form>
                </div>

                {/* Rôles */}
                <div>
                    <p className="text-sm font-normal text-gris">
                        Accès de démonstration
                    </p>
                    <h2 className="mt-3 text-3xl leading-tight font-light tracking-tight">
                        Trois rôles, trois espaces
                    </h2>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-gris">
                        Chaque compte ouvre sur un espace adapté à son métier.
                        Cliquez sur un rôle pour le parcourir.
                    </p>

                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                        {ordreRoles.map((cle, i) => {
                            const role = roles[cle];

                            return (
                                <li key={cle} className="grid">
                                    <Revele delai={i * 90} className="grid">
                                        <Link
                                            href={`/espace/${cle}`}
                                            className={cn(
                                                'group flex flex-col rounded-carte p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-encre',
                                                teintes[role.teinte],
                                            )}
                                        >
                                            <span className="flex items-center justify-between">
                                                <span className="grid size-11 place-items-center rounded-[6px] bg-papier/70">
                                                    <Icone nom={role.icone} />
                                                </span>
                                                <span className="grid size-10 place-items-center rounded-full bg-papier/70 transition-colors duration-300 group-hover:bg-encre group-hover:text-white">
                                                    <Icone
                                                        nom="fleche"
                                                        className="size-4.5"
                                                    />
                                                </span>
                                            </span>
                                            <span className="mt-8 text-2xl font-light tracking-tight">
                                                {role.libelle}
                                            </span>
                                            <span className="mt-2 text-[15px] leading-relaxed text-encre/75">
                                                {role.description}
                                            </span>
                                        </Link>
                                    </Revele>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </Conteneur>
        </MiseEnPage>
    );
}
