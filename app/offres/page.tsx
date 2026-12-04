/**
 * Lot 13a-1 — page publique des offres pour les professionnels (/offres).
 * Rendu serveur à chaque visite : offres visibles lues en base dans l'ordre choisi par le super-administrateur
 * (publicPlans) ; aucune session lue. La bascule mois / trimestre est la seule partie côté navigateur
 * (OffersView). Sur téléphone, les cartes défilent à l'horizontale avec un arrêt sur chaque carte.
 * Complément 2 du lot 13b : réglage « Page publique des offres visible » du super-administrateur. Coupé, le serveur
 * n'écrit aucune offre dans la page (non indexée) : OffersGate les montre aux seuls organisateurs connectés.
 */
import type { Metadata } from 'next';
import { cache } from 'react';
import { CalendarCheck, RefreshCcw, ShieldCheck } from 'lucide-react';
import { LinkButton } from '@/components/ui/LinkButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { publicPlans, type PublicPlan } from '@/lib/subscriptions/subscription-view';
import { publicOffersVisible } from '@/lib/subscriptions/offers-visibility.server';
import { OffersGate } from './OffersGate';
import { OffersView } from './OffersView';

export const dynamic = 'force-dynamic';

const offersVisible = cache(publicOffersVisible);

const METADATA: Metadata = {
    title: 'Offres pour les professionnels — Event Village',
    description: 'Starter, Business ou Premium : vendez vos billets, vos réservations et vos produits sur Event Village. Essai gratuit, sans engagement.',
};

const REASSURANCE = [
    { icon: CalendarCheck, title: 'Essai gratuit', text: 'Votre essai commence dès la validation de votre compte. Aucun paiement demandé avant sa fin.' },
    { icon: RefreshCcw, title: 'Sans engagement', text: 'Payez au mois ou au trimestre avec Wave ou Orange Money, et changez d’offre quand vous voulez.' },
    { icon: ShieldCheck, title: 'Vos ventes protégées', text: 'À la fin d’une offre, vos billets vendus, réservations et retraits restent honorés.' },
];

export async function generateMetadata(): Promise<Metadata> {
    return (await offersVisible()) ? METADATA : { title: METADATA.title, robots: { index: false, follow: false } };
}

export default async function OffersPage() {
    if (!(await offersVisible())) {
        return (
            <div className="mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-10 sm:px-6">
                <h1 className="text-center text-3xl font-extrabold tracking-tight text-foreground-strong sm:text-4xl">Offres pour les professionnels</h1>
                <OffersGate />
            </div>
        );
    }
    let plans: PublicPlan[] = [];
    let unavailable = false;
    try {
        plans = await publicPlans();
    } catch (err) {
        console.error('[/offres] offres illisibles :', err instanceof Error ? err.message : String(err));
        unavailable = true;
    }
    return (
        <div className="mx-auto w-full max-w-6xl space-y-12 px-4 pb-24 pt-10 sm:px-6">
            <header className="mx-auto max-w-2xl space-y-4 text-center">
                <p className="text-sm font-semibold text-primary-text">Pour les organisateurs, salles et restaurants</p>
                <h1 className="text-3xl font-extrabold tracking-tight text-foreground-strong sm:text-4xl">Une offre simple, à la mesure de votre activité</h1>
                <p className="text-base leading-relaxed text-muted-foreground">
                    Commencez gratuitement, puis choisissez l’offre qui vous convient. Les prix sont en francs CFA, sans frais cachés.
                </p>
            </header>

            {unavailable || plans.length === 0 ? (
                <EmptyState
                    title={unavailable ? 'Offres momentanément indisponibles' : 'Aucune offre n’est encore publiée'}
                    description={unavailable ? 'Rechargez la page dans un instant.' : 'Les offres Event Village apparaîtront ici dès leur publication.'}
                />
            ) : (
                <OffersView plans={plans} />
            )}

            <section aria-labelledby="offres-rassurance" className="space-y-6">
                <h2 id="offres-rassurance" className="text-center text-xl font-bold text-foreground-strong">Bon à savoir</h2>
                <ul className="grid gap-4 sm:grid-cols-3">
                    {REASSURANCE.map(({ icon: Icon, title, text }) => (
                        <li key={title} className="flex gap-3 rounded-xl border border-border bg-card p-5">
                            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                                <Icon size={20} />
                            </span>
                            <div className="space-y-1">
                                <h3 className="text-base font-semibold text-foreground-strong">{title}</h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="offres-depart" className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-xl bg-primary-soft p-8 text-center">
                <h2 id="offres-depart" className="text-xl font-bold text-foreground-strong">Prêt à vous lancer ?</h2>
                <p className="text-sm text-muted-foreground">Créez votre compte professionnel : votre essai gratuit démarre dès sa validation.</p>
                <div className="flex flex-wrap justify-center gap-3">
                    <LinkButton href="/partner/register" variant="primary">Créer mon compte professionnel</LinkButton>
                    <LinkButton href="/partner/subscription" variant="secondary">Je suis déjà partenaire</LinkButton>
                </div>
            </section>
        </div>
    );
}
