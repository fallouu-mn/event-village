import React from 'react';

/**
 * Lot « Légal A » (consigne, point 3 ; écart G1) — pied de page commun aux pages publiques et aux pages du client.
 *
 * Composant SERVEUR, rendu dans le HTML (aucun module ajouté au premier chargement, aucun état, liens simples) ; passé à
 * AppLayout par app/layout.tsx, qui l'affiche hors des espaces professionnels (partenaire, administration), du contrôle
 * et du billet hors ligne. Remplace le pied de page de l'accueil. Colonnes « Sortir », « Services », « Mon compte » et
 * « Event Village » (aide, textes légaux, vendre ses billets).
 *
 * Accueil A : bloc « à propos » (ce que fait Event Village, en une phrase vraie), colonne « Professionnels » (vendre ses
 * billets, proposer sa salle ou son restaurant : même inscription, /partner/register, où l'on choisit ses activités) ;
 * liens légaux de Légal A repris à l'identique (libellés et adresses). Aucun lien de réseau social : aucun compte n'est
 * connu de l'application.
 */

const COLUMNS: ReadonlyArray<{ title: string; links: ReadonlyArray<{ label: string; href: string }> }> = [
    {
        title: 'Sortir',
        links: [
            { label: 'Explorer les événements', href: '/explore' },
            { label: 'Aujourd’hui', href: '/explore?quand=aujourdhui' },
            { label: 'Ce week-end', href: '/explore?quand=weekend' },
            { label: 'Événements gratuits', href: '/explore?gratuit=1' },
        ],
    },
    {
        title: 'Services',
        links: [
            { label: 'Billetterie', href: '/explore' },
            { label: 'Salles de fête', href: '/halls' },
            { label: 'Restaurants et tables', href: '/tables' },
        ],
    },
    {
        title: 'Mon compte',
        links: [
            { label: 'Mes billets', href: '/tickets' },
            { label: 'Mes commandes', href: '/orders' },
            { label: 'Notifications', href: '/notifications' },
            { label: 'Mon profil', href: '/profile' },
        ],
    },
    {
        title: 'Professionnels',
        links: [
            { label: 'Vendre mes billets', href: '/partner/register' },
            { label: 'Proposer ma salle ou mon restaurant', href: '/partner/register' },
        ],
    },
    {
        title: 'Event Village',
        links: [
            { label: 'Aide et contact', href: '/aide' },
            { label: 'Conditions générales', href: '/conditions' },
            { label: 'Confidentialité', href: '/confidentialite' },
            { label: 'Mentions légales', href: '/mentions-legales' },
        ],
    },
];

const LINK = 'inline-flex min-h-11 items-center rounded-lg text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function SiteFooter() {
    const year = new Date().getUTCFullYear();
    return (
        <footer className="mt-12 border-t border-border pt-10 print:hidden" aria-labelledby="site-footer-title">
            <h2 id="site-footer-title" className="sr-only">Pied de page</h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                {/* À propos : une phrase vérifiable, sans chiffre */}
                <div className="col-span-2 max-w-xs sm:col-span-3 lg:col-span-1">
                    <p className="text-base font-bold text-foreground-strong">Event Village</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
                    </p>
                </div>
                {COLUMNS.map((col) => (
                    <nav key={col.title} aria-label={col.title} className="min-w-0">
                        <p className="text-sm font-bold text-foreground-strong">{col.title}</p>
                        <ul className="mt-2 space-y-0.5">
                            {col.links.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href} className={LINK}>
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
                © Event Village {year}. Tous droits réservés.
            </p>
        </footer>
    );
}
