'use client';

/**
 * Lot 13f-1 — « Écrire à mes clients » : nombre de clients atteints (ceux des 12 derniers mois qui ont accepté les messages
 * de l'organisateur ; jamais leur liste), création d'un message en trois étapes, et messages déjà envoyés avec pause, reprise
 * et annulation. Plage d'envoi, campagnes par semaine et SMS accordés : réglés par Event Village. Tout vient de
 * GET /api/partner/campagnes.
 */
import React, { useState } from 'react';
import { Megaphone, PenLine, ShieldCheck, Users } from 'lucide-react';
import { CampaignList } from '@/components/campaigns/CampaignList';
import { PartnerCampaignComposer, type PartnerPreview } from '@/components/campaigns/PartnerCampaignComposer';
import { CHANNEL_LABELS, windowText, type CampaignRow } from '@/components/campaigns/campaign-labels';
import { useServerData } from '@/components/partner/useServerData';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatInteger } from '@/lib/format';

interface Body {
    preview: PartnerPreview;
    campaigns: CampaignRow[];
}

export default function PartnerCampaignsPage() {
    const { data, error, loading, reload } = useServerData<Body>('/api/partner/campagnes');
    const [editor, setEditor] = useState<{ draft: CampaignRow | null } | null>(null);
    const p = data?.preview;

    return (
        <div className="mx-auto max-w-4xl space-y-6 py-6 pb-24">
            <PageHeader
                title="Écrire à mes clients"
                description="Annoncez une sortie, une nouveauté ou une offre à vos clients qui l’ont accepté."
                actions={!editor && data
                    ? <Button size="sm" leftIcon={<PenLine size={16} aria-hidden="true" />} onClick={() => setEditor({ draft: null })}>Nouveau message</Button>
                    : undefined}
            />
            {error && !data ? (
                <ErrorState title="Vos messages sont indisponibles" description={error} onRetry={() => void reload()} isRetrying={loading} />
            ) : loading || !data || !p ? (
                <div className="space-y-3" role="status" aria-busy="true"><span className="sr-only">Chargement…</span><Skeleton className="h-28 rounded-xl" /><Skeleton className="h-60 rounded-xl" /></div>
            ) : editor ? (
                <PartnerCampaignComposer
                    key={editor.draft?.id ?? 'nouveau'}
                    preview={p}
                    draft={editor.draft}
                    onDone={() => { setEditor(null); void reload(); }}
                    onCancel={() => setEditor(null)}
                />
            ) : (
                <>
                    <Card className="space-y-3 p-4 tabular-nums sm:p-6">
                        <p className="flex items-center gap-2 text-xl font-bold text-foreground-strong">
                            <Users className="h-6 w-6 text-primary-text" aria-hidden="true" />
                            {`${formatInteger(p.people)} client${p.people > 1 ? 's' : ''} à qui écrire`}
                        </p>
                        <ul className="grid gap-1 text-sm text-foreground sm:grid-cols-2">
                            {(['PUSH', 'IN_APP', 'EMAIL'] as const).map((c) => (
                                <li key={c}>{CHANNEL_LABELS[c]} : <span className="font-semibold">{formatInteger(p.counts[c] ?? 0)}</span></li>
                            ))}
                            {p.sms.quota > 0 && <li>{`SMS : ${formatInteger(p.counts.SMS ?? 0)} (il vous reste ${formatInteger(p.sms.left)} SMS ce mois)`}</li>}
                        </ul>
                        <p className="flex items-start gap-2 text-sm text-muted-foreground">
                            <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-text" aria-hidden="true" />
                            {`Ce sont vos clients des 12 derniers mois qui ont accepté vos messages. Leur liste reste privée ; chacun peut arrêter en un clic. Les messages partent ${windowText(p.window)}.`}
                        </p>
                    </Card>

                    <section aria-labelledby="messages-titre" className="space-y-3">
                        <h2 id="messages-titre" className="text-lg font-bold text-foreground-strong">Mes messages</h2>
                        {data.campaigns.length === 0 ? (
                            <EmptyState icon={<Megaphone size={28} />} title="Aucun message pour l’instant"
                                description="Votre premier message apparaîtra ici, avec le nombre de clients prévenus."
                                actionLabel="Écrire un message" onAction={() => setEditor({ draft: null })} />
                        ) : (
                            <CampaignList rows={data.campaigns} controlUrl={(id) => `/api/partner/campagnes/${id}/controle`}
                                onEdit={(row) => setEditor({ draft: row })} onChanged={() => void reload()} />
                        )}
                    </section>
                </>
            )}
        </div>
    );
}
