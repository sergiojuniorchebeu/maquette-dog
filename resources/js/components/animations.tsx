import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const mouvementReduit = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Vrai dès que l'élément entre dans la fenêtre (une seule fois). */
function useVisible<T extends Element>() {
    const ref = useRef<T>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observateur = new IntersectionObserver(
            ([entree]) => {
                if (entree.isIntersecting) {
                    setVisible(true);
                    observateur.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
        );

        observateur.observe(element);

        return () => observateur.disconnect();
    }, []);

    return [ref, visible] as const;
}

/** Fait apparaître son contenu en fondu montant au défilement. */
export function Revele({
    children,
    delai = 0,
    className,
}: {
    children: ReactNode;
    delai?: number;
    className?: string;
}) {
    const [ref, visible] = useVisible<HTMLDivElement>();

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delai}ms` }}
            className={cn('revele', visible && 'visible', className)}
        >
            {children}
        </div>
    );
}

/** Compte de zéro jusqu'à la valeur quand le chiffre devient visible. */
export function Compteur({
    valeur,
    suffixe = '',
    duree = 1400,
}: {
    valeur: number;
    suffixe?: string;
    duree?: number;
}) {
    const [ref, visible] = useVisible<HTMLSpanElement>();
    const [affiche, setAffiche] = useState(0);

    useEffect(() => {
        if (!visible) {
            return;
        }

        if (mouvementReduit()) {
            setAffiche(valeur);

            return;
        }

        let image = 0;
        const debut = performance.now();

        const avancer = (maintenant: number) => {
            const progres = Math.min((maintenant - debut) / duree, 1);
            const adouci = 1 - Math.pow(1 - progres, 3);

            setAffiche(Math.round(valeur * adouci));

            if (progres < 1) {
                image = requestAnimationFrame(avancer);
            }
        };

        image = requestAnimationFrame(avancer);

        return () => cancelAnimationFrame(image);
    }, [visible, valeur, duree]);

    return (
        <span ref={ref} className="tabular-nums">
            {new Intl.NumberFormat('fr-FR')
                .format(affiche)
                .replace(/\u202f|\u00a0/g, ' ')}
            {suffixe}
        </span>
    );
}
