'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarClock, Save, Send, Users } from 'lucide-react';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { ApiError, errorMessage, sendJson } from '@/components/partner/fetch-json';
import { Stepper } from '@/components/ui/Stepper';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select, TextInput, Textarea } from '@/components/ui/Field';
import { IconSwap } from '@/components/ui/IconSwap';
import { FilterChip } from '@/components/ui/FilterChip';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import { formatFcfa, formatInteger } from '@/lib/format';
import { CampaignPreviews, SmsCounter } from './CampaignPreviews';
import {
    ACTIVITY_LABELS, AUDIENCE_LABELS, CAMPAIGN_CHANNELS, CHANNEL_LABELS, dakarLocalToIso, SUBSCRIPTION_LABELS, windowText,
    type CampaignChannel, type CampaignRow,
} from './campaign-labels';

/**
 * Lot 13f-1 — création d'une campagne d'Event Village en trois étapes : 1. le message (émetteur, titre, texte, canaux,
 * texte du SMS avec compteur en direct, aperçus réalistes) ; 2. les destinataires (public et filtres combinables, nombre
 * exact par canal mis à jour en direct) ; 3. l'envoi (récapitulatif, SMS et coût estimé, budget du mois, maintenant ou
 * programmé dans la plage d'envoi, confirmation par le mot de passe et le code administrateur). Le serveur décide toujours :
 * modération, plage, budget, consentement.
 */

export interface SenderOption { id: string; name: string; hidden: boolean }

interface Preview {
    counts: Record<string, number>;
    people: number;
    sms: { count: number; unit_cost: number; cost: number; budget: number; used: number; left: number; over: boolean };
    window: { start: number; end: number; open_now: boolean };
}

type Audience = { type: string; cities: string[]; activities: string[]; subscriptions: string[]; ambassador: string | null };

const STEPS = ['Le message', 'Les destinataires', 'L’envoi'] as const;
const STEP_ITEMS = STEPS.map((label, i) => ({ id: `etape-${i + 1}`, label }));

function initialAudience(row: CampaignRow | null): Audience {
    const a = (row?.audience ?? {}) as Partial<Audience>;
    return {
        type: typeof a.type === 'string' ? a.type : 'CLIENTS',
        cities: Array.isArray(a.cities) ? a.cities : [],
        activities: Array.isArray(a.activities) ? a.activities : [],
        subscriptions: Array.isArray(a.subscriptions) ? a.subscriptions : [],
        ambassador: typeof a.ambassador === 'string' ? a.ambassador : null,
    };
}

function toggle<T>(list: readonly T[], value: T): T[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export function AdminCampaignWizard({ senders, draft, startStep = 0, onDone, onCancel }: {
    senders: SenderOption[];
    draft: CampaignRow | null;
    startStep?: number;
    onDone: () => void;
    onCancel: () => void;
}) {
    const toast = useToast();
    const identity = useIdentityConfirm();
    const visible = senders.filter((s) => !s.hidden || s.id === draft?.sender_id);
    const [step, setStep] = useState(startStep);
    const [campaignId, setCampaignId] = useState<string | null>(draft?.id ?? null);
    const [senderId, setSenderId] = useState(draft?.sender_id ?? visible[0]?.id ?? '');
    const [title, setTitle] = useState(draft?.title ?? '');
    const [message, setMessage] = useState(draft?.message ?? '');
    const [smsText, setSmsText] = useState(draft?.sms_text ?? '');
    const [channels, setChannels] = useState<CampaignChannel[]>(
        (draft?.channels?.filter((c): c is CampaignChannel => (CAMPAIGN_CHANNELS as readonly string[]).includes(c))) ?? ['PUSH', 'IN_APP'],
    );
    const [audience, setAudience] = useState<Audience>(() => initialAudience(draft));
    const [citiesText, setCitiesText] = useState(audience.cities.join(', '));
    const [preview, setPreview] = useState<Preview | null>(null);
    const [previewError, setPreviewError] = useState<string | null>(null);
    const [mode, setMode] = useState<'NOW' | 'SCHEDULE'>('NOW');
    const [when, setWhen] = useState('');
    const [busy, setBusy] = useState(false);
    /** Bouton touché : lui seul tourne (règle 1). */
    const [drafting, setDrafting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const senderName = visible.find((s) => s.id === senderId)?.name ?? '';
    const isPartners = audience.type === 'PARTNERS' || audience.type === 'BOTH';
    const audiencePayload = useMemo(() => ({
        type: audience.type,
        cities: audience.cities,
        ...(isPartners ? { activities: audience.activities, subscriptions: audience.subscriptions } : {}),
        ambassador: audience.type === 'AMBASSADORS' ? null : audience.ambassador,
    }), [audience, isPartners]);

    // Nombre exact par canal, mis à jour en direct (après une courte pause de saisie)
    useEffect(() => {
        if (step < 1 || channels.length === 0) return;
        let alive = true;
        const t = setTimeout(() => {
            sendJson<{ preview: Preview }>('/api/admin/communications/apercu', 'POST', { audience: audiencePayload, channels })
                .then((r) => { if (alive) { setPreview(r.preview); setPreviewError(null); } })
                .catch((err) => { if (alive) setPreviewError(errorMessage(err)); });
        }, 350);
        return () => { alive = false; clearTimeout(t); };
    }, [step, audiencePayload, channels]);

    const payload = () => ({
        ...(campaignId ? { campaign_id: campaignId } : {}),
        title, message, sms_text: channels.includes('SMS') ? smsText : null, channels, sender_id: senderId, audience: audiencePayload,
    });

    async function save(): Promise<string | null> {
        setError(null);
        const r = await sendJson<{ campaign_id: string }>('/api/admin/communications', 'POST', payload());
        setCampaignId(r.campaign_id);
        return r.campaign_id;
    }

    async function saveDraft() {
        setBusy(true);
        setDrafting(true);
        try {
            await save();
            toast.success('Brouillon enregistré. Rien n’est envoyé.');
            onDone();
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
            setDrafting(false);
        }
    }

    async function next() {
        if (step === 0) {
            // Le serveur contrôle le texte (mots interdits, liens, SMS d'un seul message) dès la première étape
            setBusy(true);
            try {
                await save();
                setStep(1);
            } catch (err) {
                setError(errorMessage(err));
            } finally {
                setBusy(false);
            }
            return;
        }
        setStep((s) => Math.min(s + 1, 2));
    }

    async function send() {
        setBusy(true);
        setError(null);
        try {
            const id = await save();
            const scheduled = mode === 'SCHEDULE' ? dakarLocalToIso(when) : null;
            if (mode === 'SCHEDULE' && !scheduled) throw new ApiError('Choisissez la date et l’heure d’envoi.', 400, 'INVALID_DATE', null);
            const done = await identity.run(() => sendJson(`/api/admin/communications/${id}/confirmer`, 'POST', { mode, scheduled_at: scheduled }));
            if (done === null) return;
            toast.success(mode === 'NOW' ? 'Campagne lancée : les messages partent par paquets.' : 'Campagne programmée.');
            onDone();
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    }

    const stepTitleId = 'campagne-etape-titre';
    return (
        <Card className="space-y-5 p-4 sm:p-6">
            <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Étape {step + 1} sur 3</p>
                {/* Design 2c (D16) : le dessin d'étapes partagé (coche, plein, contour), comme les autres parcours guidés */}
                <Stepper steps={STEP_ITEMS} current={STEP_ITEMS[step].id} label="Étapes de la campagne" caption={false} />
                <h2 id={stepTitleId} className="text-lg font-bold text-foreground-strong">{STEPS[step]}</h2>
            </div>

            {error && <StatusBanner tone="danger" title="Action refusée" announce="alert">{error}</StatusBanner>}

            {step === 0 && (
                <div className="ev-arrive space-y-4">
                    <Select label="Émetteur" value={senderId} onChange={(e) => setSenderId(e.target.value)}
                        options={visible.map((s) => ({ value: s.id, label: s.name }))} hint="Nom affiché en tête de chaque message." />
                    <TextInput label="Titre" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} required
                        hint="Objet de l’e-mail et titre de la notification." />
                    <Textarea label="Message" value={message} maxLength={1000} rows={5} onChange={(e) => setMessage(e.target.value)} required
                        hint={`${message.length} sur 1 000 caractères. Liens vers Event Village seulement.`} />
                    <fieldset className="space-y-2">
                        <legend className="text-sm font-semibold text-foreground-strong">Canaux</legend>
                        <p className="text-sm text-muted-foreground">Chaque canal ne part qu’aux personnes qui l’acceptent.</p>
                        <div className="flex flex-wrap gap-2">
                            {CAMPAIGN_CHANNELS.map((c) => (
                                <FilterChip key={c} pressed={channels.includes(c)} onClick={() => setChannels((l) => toggle(l, c))}>{CHANNEL_LABELS[c]}</FilterChip>
                            ))}
                        </div>
                    </fieldset>
                    {channels.includes('SMS') && (
                        <div className="space-y-1">
                            <TextInput label="Texte du SMS" value={smsText} onChange={(e) => setSmsText(e.target.value)} required
                                aria-describedby="campagne-sms-compteur"
                                hint="Le nom de l’émetteur et un lien pour arrêter sont ajoutés automatiquement." />
                            <SmsCounter id="campagne-sms-compteur" sender={senderName} smsText={smsText} />
                        </div>
                    )}
                    <section aria-label="Aperçu" className="space-y-2">
                        <h3 className="text-base font-semibold text-foreground-strong">Aperçu</h3>
                        <CampaignPreviews channels={channels} sender={senderName} title={title} message={message} smsText={smsText} />
                    </section>
                </div>
            )}

            {step === 1 && (
                <div className="ev-arrive space-y-4">
                    <fieldset className="space-y-2">
                        <legend className="text-sm font-semibold text-foreground-strong">Public</legend>
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(AUDIENCE_LABELS).map(([value, label]) => (
                                <FilterChip key={value} pressed={audience.type === value} onClick={() => setAudience((a) => ({ ...a, type: value }))}>{label}</FilterChip>
                            ))}
                        </div>
                    </fieldset>
                    <TextInput label="Villes (facultatif)" value={citiesText} placeholder="Dakar, Thiès"
                        onChange={(e) => {
                            setCitiesText(e.target.value);
                            setAudience((a) => ({ ...a, cities: e.target.value.split(',').map((c) => c.trim()).filter(Boolean).slice(0, 30) }));
                        }}
                        hint="Séparez les villes par une virgule. Vide : toutes les villes." />
                    {isPartners && (
                        <>
                            <fieldset className="space-y-2">
                                <legend className="text-sm font-semibold text-foreground-strong">Activité des partenaires (facultatif)</legend>
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(ACTIVITY_LABELS).map(([value, label]) => (
                                        <FilterChip key={value} pressed={audience.activities.includes(value)}
                                            onClick={() => setAudience((a) => ({ ...a, activities: toggle(a.activities, value) }))}>{label}</FilterChip>
                                    ))}
                                </div>
                            </fieldset>
                            <fieldset className="space-y-2">
                                <legend className="text-sm font-semibold text-foreground-strong">Abonnement des partenaires (facultatif)</legend>
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(SUBSCRIPTION_LABELS).map(([value, label]) => (
                                        <FilterChip key={value} pressed={audience.subscriptions.includes(value)}
                                            onClick={() => setAudience((a) => ({ ...a, subscriptions: toggle(a.subscriptions, value) }))}>{label}</FilterChip>
                                    ))}
                                </div>
                            </fieldset>
                        </>
                    )}
                    {audience.type !== 'AMBASSADORS' && (
                        <Select label="Ambassadeurs" value={audience.ambassador ?? ''}
                            onChange={(e) => setAudience((a) => ({ ...a, ambassador: e.target.value || null }))}
                            options={[{ value: '', label: 'Avec ou sans statut Ambassadeur' }, { value: 'ONLY', label: 'Ambassadeurs seulement' }, { value: 'EXCLUDE', label: 'Sans les Ambassadeurs' }]} />
                    )}
                    <Reach preview={preview} error={previewError} channels={channels} />
                </div>
            )}

            {step === 2 && (
                <div className="ev-arrive space-y-4">
                    <Reach preview={preview} error={previewError} channels={channels} />
                    {preview && channels.includes('SMS') && (
                        <StatusBanner className="tabular-nums" tone={preview.sms.over ? 'danger' : 'info'} title={`${formatInteger(preview.sms.count)} SMS, coût estimé ${formatFcfa(preview.sms.cost)}`}>
                            {preview.sms.over
                                ? `Budget du mois dépassé : il reste ${formatFcfa(preview.sms.left)} sur ${formatFcfa(preview.sms.budget)}. Retirez le SMS ou réduisez les destinataires.`
                                : `Il reste ${formatFcfa(preview.sms.left)} sur le budget du mois (${formatFcfa(preview.sms.budget)}).`}
                        </StatusBanner>
                    )}
                    <fieldset className="space-y-2">
                        <legend className="text-sm font-semibold text-foreground-strong">Quand ?</legend>
                        <div className="flex flex-wrap gap-2">
                            <FilterChip pressed={mode === 'NOW'} onClick={() => setMode('NOW')}>Maintenant</FilterChip>
                            <FilterChip pressed={mode === 'SCHEDULE'} onClick={() => setMode('SCHEDULE')}>Programmer</FilterChip>
                        </div>
                        <p className="text-sm text-muted-foreground">Les campagnes partent {windowText(preview?.window)}.</p>
                    </fieldset>
                    {mode === 'SCHEDULE' && (
                        <TextInput label="Date et heure d’envoi (heure de Dakar)" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} required />
                    )}
                    <p className="text-sm text-muted-foreground">
                        Pour confirmer, votre mot de passe et le code administrateur reçu par SMS peuvent vous être demandés.
                    </p>
                </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                <div className="flex flex-wrap gap-2">
                    {step > 0
                        ? <Button variant="ghost" leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />} onClick={() => setStep((s) => s - 1)} disabled={busy}>Retour</Button>
                        : <Button variant="ghost" onClick={onCancel} disabled={busy}>Fermer</Button>}
                    <Button variant="secondary" leftIcon={<Save className="h-4 w-4" aria-hidden="true" />} onClick={saveDraft} isLoading={drafting} disabled={busy}>Enregistrer le brouillon</Button>
                </div>
                {step < 2
                    ? <Button rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />} onClick={next} isLoading={busy && !drafting} disabled={busy || channels.length === 0}>Continuer</Button>
                    : (
                        <Button leftIcon={<IconSwap on={mode !== 'NOW'} off={<Send className="h-4 w-4" aria-hidden="true" />} onIcon={<CalendarClock className="h-4 w-4" aria-hidden="true" />} />}
                            className="tabular-nums" onClick={send} isLoading={busy && !drafting} disabled={busy || !preview || preview.people === 0 || (channels.includes('SMS') && preview.sms.over)}>
                            {mode === 'NOW' ? `Envoyer à ${formatInteger(preview?.people ?? 0)} personne${(preview?.people ?? 0) > 1 ? 's' : ''}` : 'Programmer l’envoi'}
                        </Button>
                    )}
            </div>
            {identity.dialog}
        </Card>
    );
}

/** Nombre atteint, canal par canal (jamais la liste des personnes). */
export function Reach({ preview, error, channels }: { preview: Preview | null; error: string | null; channels: readonly CampaignChannel[] }) {
    if (error) return <StatusBanner tone="danger" title="Nombre de destinataires indisponible">{error}</StatusBanner>;
    return (
        <div className="rounded-xl border border-border bg-muted p-4 tabular-nums" role="status" aria-atomic="true">
            <p className="flex items-center gap-2 text-base font-bold text-foreground-strong">
                <Users className="h-5 w-5 text-primary-text" aria-hidden="true" />
                {preview ? `${formatInteger(preview.people)} personne${preview.people > 1 ? 's' : ''} atteinte${preview.people > 1 ? 's' : ''}` : 'Calcul du nombre de destinataires…'}
            </p>
            {preview && (
                <ul className="mt-2 grid gap-1 text-sm text-foreground sm:grid-cols-2">
                    {channels.map((c) => (
                        <li key={c}>{CHANNEL_LABELS[c]} : <span className="font-semibold">{formatInteger(preview.counts[c] ?? 0)}</span></li>
                    ))}
                </ul>
            )}
            <p className="mt-2 text-sm text-muted-foreground">Seules les personnes qui ont accepté les messages facultatifs, sur les canaux qu’elles acceptent.</p>
        </div>
    );
}
