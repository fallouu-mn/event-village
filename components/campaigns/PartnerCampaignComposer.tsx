'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarClock, Save, Send, ShieldCheck, Users } from 'lucide-react';
import { ApiError, errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { Stepper } from '@/components/ui/Stepper';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TextInput, Textarea } from '@/components/ui/Field';
import { FilterChip } from '@/components/ui/FilterChip';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import { formatDateTime, formatInteger } from '@/lib/format';
import { CampaignPreviews, SmsCounter } from './CampaignPreviews';
import {
    CAMPAIGN_CHANNELS, CHANNEL_LABELS, dakarLocalToIso, windowText, type CampaignChannel, type CampaignRow,
} from './campaign-labels';
import { IconSwap } from '@/components/ui/IconSwap';

/**
 * Lot 13f-1 — « Écrire à mes clients » : trois étapes (le message, vos clients, l'envoi). L'organisateur voit le nombre de
 * clients atteints par canal, jamais leur liste ; émetteur : le nom de sa fiche ; SMS seulement avec des SMS accordés par
 * Event Village ; plage d'envoi et nombre de campagnes par semaine fixés par Event Village. Le serveur décide toujours.
 */

export interface PartnerPreview {
    counts: Record<string, number>;
    people: number;
    sms: { quota: number; used: number; left: number; over: boolean; count: number };
    window: { start: number; end: number; open_now: boolean };
    weekly: { limit: number; used: number; next_at: string | null } | null;
    partner_name: string | null;
}

const STEPS = ['Le message', 'Vos clients', 'L’envoi'] as const;
const STEP_ITEMS = STEPS.map((label, i) => ({ id: `etape-${i + 1}`, label }));

export function PartnerCampaignComposer({ preview, draft, onDone, onCancel }: {
    preview: PartnerPreview;
    draft: CampaignRow | null;
    onDone: () => void;
    onCancel: () => void;
}) {
    const toast = useToast();
    const smsAllowed = preview.sms.left > 0;
    const offered = CAMPAIGN_CHANNELS.filter((c) => c !== 'SMS' || smsAllowed);
    const sender = preview.partner_name ?? 'Votre établissement';
    const [step, setStep] = useState(0);
    const [campaignId, setCampaignId] = useState<string | null>(draft?.id ?? null);
    const [title, setTitle] = useState(draft?.title ?? '');
    const [message, setMessage] = useState(draft?.message ?? '');
    const [smsText, setSmsText] = useState(draft?.sms_text ?? '');
    const [channels, setChannels] = useState<CampaignChannel[]>(
        (draft?.channels?.filter((c): c is CampaignChannel => (offered as readonly string[]).includes(c))) ?? ['PUSH', 'IN_APP'],
    );
    const [mode, setMode] = useState<'NOW' | 'SCHEDULE'>('NOW');
    const [when, setWhen] = useState('');
    const [busy, setBusy] = useState(false);
    /** Bouton touché : lui seul tourne (règle 1). */
    const [action, setAction] = useState<'draft' | 'go'>('go');
    const [error, setError] = useState<string | null>(null);

    // Nombre exact de personnes distinctes sur les canaux choisis (lu à l'étape 2, jamais la liste)
    const [exact, setExact] = useState<{ key: string; people: number } | null>(null);
    const channelKey = [...channels].sort().join(',');
    useEffect(() => {
        if (step < 1 || channelKey === '') return;
        let alive = true;
        fetchJson<{ preview: PartnerPreview }>(`/api/partner/campagnes?channels=${channelKey}`, { cache: 'no-store' })
            .then((r) => { if (alive) setExact({ key: channelKey, people: r.preview.people }); })
            .catch(() => { /* repli : le plus grand nombre par canal */ });
        return () => { alive = false; };
    }, [step, channelKey]);
    const reached = exact?.key === channelKey ? exact.people : channels.reduce((max, c) => Math.max(max, preview.counts[c] ?? 0), 0);
    const smsCount = channels.includes('SMS') ? preview.counts.SMS ?? 0 : 0;
    const smsOver = smsCount > preview.sms.left;
    const weeklyLeft = preview.weekly ? Math.max(preview.weekly.limit - preview.weekly.used, 0) : 1;

    async function save(): Promise<string> {
        setError(null);
        const r = await sendJson<{ campaign_id: string }>('/api/partner/campagnes', 'POST', {
            ...(campaignId ? { campaign_id: campaignId } : {}),
            title, message, sms_text: channels.includes('SMS') ? smsText : null, channels,
        });
        setCampaignId(r.campaign_id);
        return r.campaign_id;
    }

    async function withBusy(fn: () => Promise<void>, which: 'draft' | 'go' = 'go') {
        setBusy(true);
        setAction(which);
        try { await fn(); } catch (err) { setError(errorMessage(err)); } finally { setBusy(false); }
    }

    const next = () => withBusy(async () => { if (step === 0) await save(); setStep((s) => Math.min(s + 1, 2)); });
    const saveDraft = () => withBusy(async () => { await save(); toast.success('Brouillon enregistré. Rien n’est envoyé.'); onDone(); }, 'draft');
    const send = () => withBusy(async () => {
        const id = await save();
        const scheduled = mode === 'SCHEDULE' ? dakarLocalToIso(when) : null;
        if (mode === 'SCHEDULE' && !scheduled) throw new ApiError('Choisissez la date et l’heure d’envoi.', 400, 'INVALID_DATE', null);
        await sendJson(`/api/partner/campagnes/${id}/confirmer`, 'POST', { mode, scheduled_at: scheduled });
        toast.success(mode === 'NOW' ? 'Votre message part vers vos clients.' : 'Votre message est programmé.');
        onDone();
    });

    return (
        <Card className="space-y-5 p-4 tabular-nums sm:p-6">
            <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Étape {step + 1} sur 3</p>
                {/* Design 2c (D16) : le dessin d'étapes partagé (coche, plein, contour), comme les autres parcours guidés */}
                <Stepper steps={STEP_ITEMS} current={STEP_ITEMS[step].id} label="Étapes du message" caption={false} />
                <h2 className="text-lg font-bold text-foreground-strong">{STEPS[step]}</h2>
            </div>

            {error && <StatusBanner tone="danger" title="Message refusé" announce="alert">{error}</StatusBanner>}

            {step === 0 && (
                <div className="ev-arrive space-y-4">
                    <p className="text-sm text-muted-foreground">{`Vos clients verront votre nom, « ${sender} », en tête du message.`}</p>
                    <TextInput label="Titre" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} required
                        hint="Par exemple : « Notre soirée du 31 décembre est ouverte »." />
                    <Textarea label="Message" value={message} maxLength={1000} rows={5} onChange={(e) => setMessage(e.target.value)} required
                        hint={`${message.length} sur 1 000 caractères. N’écrivez ni le nom, ni le numéro, ni l’adresse d’un client.`} />
                    <fieldset className="space-y-2">
                        <legend className="text-sm font-semibold text-foreground-strong">Comment les prévenir ?</legend>
                        <div className="flex flex-wrap gap-2">
                            {offered.map((c) => (
                                <FilterChip key={c} pressed={channels.includes(c)} onClick={() => setChannels((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c]))}>
                                    {CHANNEL_LABELS[c]}
                                </FilterChip>
                            ))}
                        </div>
                        {!smsAllowed && <p className="text-sm text-muted-foreground">Les SMS demandent l’accord d’Event Village. Écrivez-nous pour en obtenir.</p>}
                    </fieldset>
                    {channels.includes('SMS') && (
                        <div className="space-y-1">
                            <TextInput label="Texte du SMS" value={smsText} onChange={(e) => setSmsText(e.target.value)} required aria-describedby="partenaire-sms-compteur"
                                hint="Votre nom et un lien pour ne plus recevoir vos messages sont ajoutés automatiquement." />
                            <SmsCounter id="partenaire-sms-compteur" sender={sender} smsText={smsText} />
                        </div>
                    )}
                    <section aria-label="Aperçu" className="space-y-2">
                        <h3 className="text-base font-semibold text-foreground-strong">Aperçu</h3>
                        <CampaignPreviews channels={channels} sender={sender} title={title} message={message} smsText={smsText} />
                    </section>
                </div>
            )}

            {step === 1 && (
                <div className="ev-arrive space-y-4">
                    <div className="rounded-xl border border-border bg-muted p-4" role="status" aria-atomic="true">
                        <p className="flex items-center gap-2 text-base font-bold text-foreground-strong">
                            <Users className="h-5 w-5 text-primary-text" aria-hidden="true" />
                            {`${formatInteger(reached)} client${reached > 1 ? 's' : ''} atteint${reached > 1 ? 's' : ''}`}
                        </p>
                        <ul className="mt-2 grid gap-1 text-sm text-foreground sm:grid-cols-2">
                            {channels.map((c) => <li key={c}>{CHANNEL_LABELS[c]} : <span className="font-semibold">{formatInteger(preview.counts[c] ?? 0)}</span></li>)}
                        </ul>
                    </div>
                    <p className="flex items-start gap-2 text-sm text-foreground">
                        <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-text" aria-hidden="true" />
                        Seuls vos clients des 12 derniers mois qui ont accepté de recevoir vos messages les reçoivent. Leur liste reste privée, et chacun peut arrêter en un clic.
                    </p>
                    {reached === 0 && (
                        <StatusBanner tone="warning" title="Aucun client atteint pour le moment">
                            Aucun de vos clients des 12 derniers mois n’a accepté vos messages sur les canaux choisis. Vous pourrez écrire dès qu’un client vous en aura donné l’accord ; votre brouillon reste enregistrable.
                        </StatusBanner>
                    )}
                    {smsOver && (
                        <StatusBanner tone="danger" title="Pas assez de SMS">
                            {`Ce message demande ${formatInteger(smsCount)} SMS ; il vous en reste ${formatInteger(preview.sms.left)} ce mois. Retirez le SMS pour continuer.`}
                        </StatusBanner>
                    )}
                </div>
            )}

            {step === 2 && (
                <div className="ev-arrive space-y-4">
                    {reached === 0 && (
                        <StatusBanner tone="warning" title="Aucun destinataire">
                            Aucun de vos clients n’a accepté vos messages sur les canaux choisis : l’envoi est impossible pour le moment.
                        </StatusBanner>
                    )}
                    {weeklyLeft === 0 ? (
                        <StatusBanner tone="warning" title="Limite de la semaine atteinte">
                            {preview.weekly?.next_at ? `Vous pourrez envoyer un nouveau message à partir du ${formatDateTime(preview.weekly.next_at)}.` : 'Vous pourrez envoyer un nouveau message la semaine prochaine.'}
                        </StatusBanner>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            {`Vous pouvez envoyer encore ${weeklyLeft} message${weeklyLeft > 1 ? 's' : ''} cette semaine.`}
                        </p>
                    )}
                    <fieldset className="space-y-2">
                        <legend className="text-sm font-semibold text-foreground-strong">Quand ?</legend>
                        <div className="flex flex-wrap gap-2">
                            <FilterChip pressed={mode === 'NOW'} onClick={() => setMode('NOW')}>Maintenant</FilterChip>
                            <FilterChip pressed={mode === 'SCHEDULE'} onClick={() => setMode('SCHEDULE')}>Programmer</FilterChip>
                        </div>
                        <p className="text-sm text-muted-foreground">{`Les messages partent ${windowText(preview.window)}.`}</p>
                    </fieldset>
                    {mode === 'SCHEDULE' && (
                        <TextInput label="Date et heure d’envoi (heure de Dakar)" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} required />
                    )}
                </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                <div className="flex flex-wrap gap-2">
                    {step > 0
                        ? <Button variant="ghost" leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />} onClick={() => setStep((s) => s - 1)} disabled={busy}>Retour</Button>
                        : <Button variant="ghost" onClick={onCancel} disabled={busy}>Fermer</Button>}
                    <Button variant="secondary" leftIcon={<Save className="h-4 w-4" aria-hidden="true" />} onClick={() => void saveDraft()} isLoading={busy && action === 'draft'} disabled={busy}>Enregistrer le brouillon</Button>
                </div>
                {step < 2
                    ? <Button rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />} onClick={() => void next()} isLoading={busy && action === 'go'} disabled={busy || channels.length === 0 || (step === 1 && smsOver)}>Continuer</Button>
                    : (
                        <Button leftIcon={<IconSwap on={mode !== 'NOW'} off={<Send className="h-4 w-4" />} onIcon={<CalendarClock className="h-4 w-4" />} />}
                            onClick={() => void send()} isLoading={busy && action === 'go'} disabled={busy || reached === 0 || weeklyLeft === 0 || smsOver}>
                            {mode === 'NOW' ? `Envoyer à ${formatInteger(reached)} client${reached > 1 ? 's' : ''}` : 'Programmer l’envoi'}
                        </Button>
                    )}
            </div>
        </Card>
    );
}
