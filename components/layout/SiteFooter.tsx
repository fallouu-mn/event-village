import React from 'react';

/**
 * Lot « Légal A » (écart G1) — pied de page commun aux pages publiques et aux pages du client.
 *
 * Composant SERVEUR, rendu dans le HTML (aucun module ajouté au premier chargement, aucun état, liens simples), posé par
 * app/layout.tsx ; affiché hors des espaces professionnels (partenaire, administration), du contrôle et du billet hors ligne.
 *
 * Accueil v3 (maquettes validées du 16/12) : au téléphone, une ligne compacte (Aide, Conditions, Confidentialité, Mentions
 * légales, © Event Village) ; dès 768 px, les cinq colonnes de la maquette. « Mentions légales » n'est pas dans la maquette :
 * gardé, parce que la loi l'exige (Légal A). Aucun lien de réseau social : aucun compte n'est connu de l'application.
 */

const COLUMNS: ReadonlyArray<{ title: string; legal?: boolean; links: ReadonlyArray<{ label: string; short?: string; href: string }> }> = [
    {
        title: 'Sortir',
        links: [
            { label: 'Explorer', href: '/explore' },
            { label: 'Ce week-end', href: '/explore?quand=weekend' },
            { label: 'Gratuits', href: '/explore?gratuit=1' },
        ],
    },
    {
        title: 'Réserver',
        links: [
            { label: 'Salles de fête', href: '/halls' },
            { label: 'Restaurants et tables', href: '/tables' },
        ],
    },
    {
        title: 'Professionnels',
        links: [
            { label: 'Vendre mes billets', href: '/partner/register' },
            { label: 'Proposer ma salle', href: '/partner/register' },
        ],
    },
    {
        title: 'Aide',
        legal: true,
        links: [
            { label: 'Aide et contact', short: 'Aide', href: '/aide' },
            { label: 'Conditions', href: '/conditions' },
            { label: 'Confidentialité', href: '/confidentialite' },
            { label: 'Mentions légales', href: '/mentions-legales' },
        ],
    },
];

const LINK = 'inline-flex min-h-11 min-w-11 items-center rounded-lg text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function SiteFooter() {
    const year = new Date().getUTCFullYear();
    return (
        <footer className="mx-auto w-full max-w-7xl print:hidden" aria-labelledby="site-footer-title">
            <h2 id="site-footer-title" className="sr-only">Pied de page</h2>
            <div className="md:grid md:grid-cols-5 md:gap-6">
                {/* À propos : une phrase vérifiable, sans chiffre */}
                <div className="hidden md:block">
                    <p className="text-base font-bold text-foreground-strong">Event Village</p>
                    <p className="mt-2.5 text-sm leading-normal text-muted-foreground">Billets, salles et tables au Sénégal.</p>
                </div>
                {COLUMNS.map((col) => (
                    <nav key={col.title} aria-label={col.title} className={col.legal ? 'min-w-0' : 'hidden min-w-0 md:block'}>
                        <p className="hidden text-sm font-bold text-foreground-strong md:block">{col.title}</p>
                        <ul className={col.legal ? 'flex flex-wrap gap-x-3.5 md:mt-1 md:block' : 'mt-1'}>
                            {col.links.map((link) => (
                                // « Aide » : cible de 44 px plus large que le mot, reprise ici pour garder l'espace de la maquette
                                <li key={link.label} className={link.short ? '-mr-3.5 md:-mb-2.5 md:mr-0' : 'md:-mb-2.5'}>
                                    <a href={link.href} className={LINK}>
                                        {link.short ? (
                                            <>
                                                <span className="md:hidden">{link.short}</span>
                                                <span className="hidden md:inline">{link.label}</span>
                                            </>
                                        ) : link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <p className="pt-2.5 text-muted-foreground md:pt-11"><small className="text-caption">&copy; Event Village {year}</small></p>
        </footer>
    );
}
