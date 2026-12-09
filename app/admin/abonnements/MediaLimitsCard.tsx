'use client';

import { useEffect, useState } from 'react';
import { Images } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TextInput } from '@/components/ui/Field';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';

/**
 * Lot 13e (B.4) — photos et vidéos de la page publique par offre (Starter, Business, Premium ; sans abonnement : Starter),
 * réglées par le super-administrateur avec un motif, identité confirmée ; la base journalise chaque changement.
 */
interface Limit { plan_code: 'STARTER' | 'BUSINESS' | 'PREMIUM'; max_photos: number; max_videos: number }
const PLAN_NAMES: Record<Limit['plan_code'], string> = { STARTER: 'Starter', BUSINESS: 'Business', PREMIUM: 'Premium' };

export function MediaLimitsCard() {
    const toast = useToast();
    const { run, dialog } = useIdentityConfirm();
    const [limits, setLimits] = useState<Limit[] | null>(null);
    const [draft, setDraft] = useState<Record<string, { photos: string; videos: string }>>({});
    const [reason, setReason] = useState('');
    const [saving, setSaving] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchJson<{ limits: Limit[] }>('/api/admin/subscriptions/media-limits')
            .then((r) => {
                setLimits(r.limits);
                setDraft(Object.fromEntries(r.limits.map((l) => [l.plan_code, { photos: String(l.max_photos), videos: String(l.max_videos) }])));
            })
            .catch((err: unknown) => setError(errorMessage(err, 'Limites momentanément indisponibles.')));
    }, []);

    const save = async (code: Limit['plan_code']): Promise<void> => {
        setError(null);
        const d = draft[code];
        const photos = Number(d?.photos);
        const videos = Number(d?.videos);
        if (!Number.isInteger(photos) || !Number.isInteger(videos)) { setError('Indiquez des nombres entiers.'); return; }
        if (reason.trim().length < 5) { setError('Écrivez le motif du changement (5 caractères au moins).'); return; }
        setSaving(code);
        try {
            const r = await run(() => sendJson<{ limits: Limit }>('/api/admin/subscriptions/media-limits', 'PATCH', {
                plan_code: code, max_photos: photos, max_videos: videos, reason: reason.trim(),
            }));
            if (r) {
                setLimits((list) => (list ?? []).map((l) => (l.plan_code === code ? r.limits : l)));
                toast.success(`Limites de l’offre ${PLAN_NAMES[code]} enregistrées.`);
            }
        } catch (err) {
            setError(errorMessage(err, 'Les limites n’ont pas pu être enregistrées.'));
        } finally {
            setSaving(null);
        }
    };

    return (
        <section aria-labelledby="adm-page-publique" className="space-y-4 rounded-xl border border-border bg-card p-5">
            <div className="space-y-1">
                <h2 id="adm-page-publique" className="flex items-center gap-2 text-lg font-semibold text-foreground-strong">
                    <Images size={20} aria-hidden="true" className="text-primary-text" />
                    Page publique : photos et vidéos par offre
                </h2>
                <p className="text-sm text-muted-foreground">Sans abonnement, un professionnel a les limites de Starter. Une baisse ne retire rien : les éléments en trop ne s’affichent plus.</p>
            </div>
            {!limits ? (
                error ? <p role="alert" className="text-sm font-medium text-danger-text">{error}</p> : <Skeleton className="h-32 rounded-xl" />
            ) : (
                <>
                    <ul className="space-y-3">
                        {limits.map((l) => (
                            <li key={l.plan_code} className="grid items-end gap-3 rounded-xl border border-border p-3 sm:grid-cols-[8rem_1fr_1fr_auto]">
                                <p className="text-base font-semibold text-foreground-strong">{PLAN_NAMES[l.plan_code]}</p>
                                <TextInput
                                    label="Photos"
                                    type="number"
                                    inputMode="numeric"
                                    min={0}
                                    max={200}
                                    value={draft[l.plan_code]?.photos ?? ''}
                                    onChange={(e) => setDraft((d) => ({ ...d, [l.plan_code]: { photos: e.target.value, videos: d[l.plan_code]?.videos ?? '' } }))}
                                />
                                <TextInput
                                    label="Vidéos"
                                    type="number"
                                    inputMode="numeric"
                                    min={0}
                                    max={50}
                                    value={draft[l.plan_code]?.videos ?? ''}
                                    onChange={(e) => setDraft((d) => ({ ...d, [l.plan_code]: { photos: d[l.plan_code]?.photos ?? '', videos: e.target.value } }))}
                                />
                                <Button variant="secondary" isLoading={saving === l.plan_code} onClick={() => void save(l.plan_code)}>Enregistrer</Button>
                            </li>
                        ))}
                    </ul>
                    <TextInput label="Motif du changement" hint="Obligatoire, gardé au journal." maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} />
                    {error && <p role="alert" className="text-sm font-medium text-danger-text">{error}</p>}
                </>
            )}
            {dialog}
        </section>
    );
}
