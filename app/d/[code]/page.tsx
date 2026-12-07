import type { Metadata } from 'next';
import { StopCampaignClient } from '@/components/campaigns/StopCampaignClient';
import { STOP_CODE_RE } from '@/lib/campaigns/sms';

/**
 * Lot 13f-1 — désabonnement d'une campagne en un clic, SANS connexion (lien court de chaque e-mail et SMS de campagne).
 * La page envoie la demande à l'ouverture (POST /api/d/<code> : un lecteur de liens qui ne fait que lire l'adresse ne
 * désabonne personne), dit en une phrase ce qui est arrêté, et propose de revenir en arrière. Lien falsifié : refusé par la
 * base ; lien rejoué : sans effet. Les avis de service (billets, paiements, sécurité) continuent.
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Ne plus recevoir ces messages — Event Village', robots: { index: false, follow: false } };

export default async function StopCampaignPage({ params }: { params: Promise<{ code: string }> }) {
    const { code } = await params;
    return (
        <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center px-4 py-12">
            <StopCampaignClient code={STOP_CODE_RE.test(code) ? code : null} />
        </main>
    );
}
