'use client';

import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Save } from 'lucide-react';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Select, TextInput, Textarea } from '@/components/ui/Field';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import { formatDateTime, formatFcfa, formatInteger } from '@/lib/format';
import { windowText } from './campaign-labels';
import { IconSwap } from '@/components/ui/IconSwap';

/**
 * Lot 13f-1 — réglages des campagnes. Lecture pour tout administrateur qui gère les communications ; changement par le
 * super-administrateur seulement, avec un motif, le mot de passe et le code administrateur, et une trace au journal :
 * plage d'envoi (bornée entre 7 h et 22 h, heure de Dakar ; les organisateurs la suivent), coût d'un SMS, budget mensuel,
 * rythme d'envoi, campagnes par semaine d'un organisateur, mots interdits, domaines autorisés ; émetteurs (ajouter, renommer,
 * masquer) ; SMS accordés aux organisateurs (0 par défaut).
 */

export interface CampaignSettingsData {
    can_edit: boolean;
    settings: {
        window_start: number; window_end: number; sms_unit_cost: number; sms_monthly_budget: number; batch_per_minute: number;
        partner_weekly_limit: number; banned_words: string[]; allowed_domains: string[]; updated_at: string | null;
    };
    senders: { id: string; name: string; hidden: boolean; position: number }[];
    usage: { sms: number; cost: number; budget: number; left: number };
    quotas: { partner_id: string; name: string; sms_monthly: number; used: number }[] | null;
    partners: { id: string; name: string }[] | null;
}

const HOURS = Array.from({ length: 16 }, (_, i) => i + 7).map((h) => ({ value: String(h), label: `${h} h` }));

function words(text: string): string[] {
    return Array.from(new Set(text.split(/[\n,;]+/).map((w) => w.trim().toLowerCase()).filter(Boolean)));
}

type Pending =
    | { kind: 'settings'; payload: Record<string, unknown>; title: string }
    | { kind: 'sender'; payload: Record<string, unknown>; title: string }
    | { kind: 'quota'; payload: Record<string, unknown>; title: string };

const PENDING_URL: Record<Pending['kind'], { url: string; method: 'PATCH' | 'POST'; done: string }> = {
    settings: { url: '/api/admin/communications/reglages', method: 'PATCH', done: 'Réglages enregistrés.' },
    sender: { url: '/api/admin/communications/emetteurs', method: 'POST', done: 'Émetteur enregistré.' },
    quota: { url: '/api/admin/communications/quotas', method: 'POST', done: 'SMS accordés enregistrés.' },
};

export function AdminCampaignSettings({ data, onChanged }: { data: CampaignSettingsData; onChanged: () => void }) {
    const toast = useToast();
    const identity = useIdentityConfirm();
    const s = data.settings;
    const edit = data.can_edit;
    const [start, setStart] = useState(String(s.window_start));
    const [end, setEnd] = useState(String(s.window_end));
    const [unitCost, setUnitCost] = useState(String(s.sms_unit_cost));
    const [budget, setBudget] = useState(String(s.sms_monthly_budget));
    const [rate, setRate] = useState(String(s.batch_per_minute));
    const [weekly, setWeekly] = useState(String(s.partner_weekly_limit));
    const [banned, setBanned] = useState(s.banned_words.join('\n'));
    const [domains, setDomains] = useState(s.allowed_domains.join('\n'));
    const [formError, setFormError] = useState<string | null>(null);
    const [pending, setPending] = useState<Pending | null>(null);
    const [pendingError, setPendingError] = useState<string | undefined>(undefined);
    const [busy, setBusy] = useState(false);
    const [renaming, setRenaming] = useState<{ id: string; name: string } | null>(null);
    const [newSender, setNewSender] = useState('');
    const [quotaPartner, setQuotaPartner] = useState('');
    const [quotaValue, setQuotaValue] = useState('');

    useEffect(() => {
        setStart(String(s.window_start)); setEnd(String(s.window_end)); setUnitCost(String(s.sms_unit_cost));
        setBudget(String(s.sms_monthly_budget)); setRate(String(s.batch_per_minute)); setWeekly(String(s.partner_weekly_limit));
        setBanned(s.banned_words.join('\n')); setDomains(s.allowed_domains.join('\n'));
    }, [s]);

    function askSettings() {
        setFormError(null);
        const st = Number(start); const en = Number(end);
        if (!(st >= 7 && en <= 22 && st < en)) {
            setFormError('La plage d’envoi va de 7 h à 22 h au plus, et le début précède la fin.');
            return;
        }
        const nums = { sms_unit_cost: Number(unitCost.replace(',', '.')), sms_monthly_budget: Number(budget.replace(/\s/g, '')), batch_per_minute: Number(rate), partner_weekly_limit: Number(weekly) };
        if (Object.values(nums).some((n) => !Number.isFinite(n) || n < 0)) {
            setFormError('Vérifiez les nombres : chiffres seulement.');
            return;
        }
        const next: Record<string, unknown> = { window_start: st, window_end: en, ...nums, banned_words: words(banned), allowed_domains: words(domains) };
        const before: Record<string, unknown> = {
            window_start: s.window_start, window_end: s.window_end, sms_unit_cost: s.sms_unit_cost, sms_monthly_budget: s.sms_monthly_budget,
            batch_per_minute: s.batch_per_minute, partner_weekly_limit: s.partner_weekly_limit, banned_words: s.banned_words, allowed_domains: s.allowed_domains,
        };
        const changed = Object.fromEntries(Object.entries(next).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(before[k])));
        if (Object.keys(changed).length === 0) {
            setFormError('Aucun changement à enregistrer.');
            return;
        }
        setPendingError(undefined);
        setPending({ kind: 'settings', payload: { settings: changed }, title: 'Enregistrer les réglages des campagnes ?' });
    }

    async function confirmPending(reason: string) {
        if (!pending) return;
        const target = PENDING_URL[pending.kind];
        setBusy(true);
        setPendingError(undefined);
        try {
            const done = await identity.run(() => sendJson(target.url, target.method, { ...pending.payload, reason }));
            if (done === null) return;
            toast.success(target.done);
            setPending(null);
            setRenaming(null);
            setNewSender('');
            setQuotaValue('');
            onChanged();
        } catch (err) {
            setPendingError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    }

    const usagePct = data.usage.budget > 0 ? Math.min(100, Math.round((data.usage.cost / data.usage.budget) * 100)) : 100;

    return (
        <div className="space-y-6">
            <Card className="space-y-3 p-4 sm:p-6">
                <h2 className="text-lg font-bold text-foreground-strong">SMS de ce mois</h2>
                <p className="text-base tabular-nums text-foreground">
                    {`${formatInteger(data.usage.sms)} SMS, ${formatFcfa(data.usage.cost)} sur un budget de ${formatFcfa(data.usage.budget)}. Il reste ${formatFcfa(data.usage.left)}.`}
                </p>
                <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={usagePct} aria-label={`Budget des SMS utilisé : ${usagePct} %`}>
                    <div className={`h-full rounded-full ${usagePct >= 90 ? 'bg-danger' : 'bg-primary'}`} style={{ width: `${usagePct}%` }} />
                </div>
                <p className="text-sm text-muted-foreground">Une campagne qui dépasserait le budget est refusée avant tout envoi.</p>
            </Card>

            <Card className="space-y-4 p-4 sm:p-6">
                <div className="space-y-1">
                    <h2 className="text-lg font-bold text-foreground-strong">Règles d’envoi</h2>
                    <p className="text-sm text-muted-foreground">
                        {`Les campagnes partent ${windowText({ start: s.window_start, end: s.window_end })}, pour Event Village comme pour les organisateurs.`}
                        {s.updated_at ? ` Dernier changement : ${formatDateTime(s.updated_at)}.` : ''}
                    </p>
                </div>
                {!edit && <StatusBanner tone="info" title="Lecture seule">Seul un super-administrateur change ces règles.</StatusBanner>}
                {formError && <StatusBanner tone="danger" title="Réglages non enregistrés" announce="alert">{formError}</StatusBanner>}
                <fieldset className="grid gap-4 sm:grid-cols-2" disabled={!edit}>
                    <legend className="sr-only">Plage d’envoi</legend>
                    <Select label="Début de la plage d’envoi" value={start} onChange={(e) => setStart(e.target.value)} options={HOURS.slice(0, -1)} hint="Heure de Dakar, 7 h au plus tôt." />
                    <Select label="Fin de la plage d’envoi" value={end} onChange={(e) => setEnd(e.target.value)} options={HOURS.slice(1)} hint="Heure de Dakar, 22 h au plus tard." />
                </fieldset>
                <fieldset className="grid gap-4 sm:grid-cols-2" disabled={!edit}>
                    <legend className="sr-only">Coûts et rythme</legend>
                    <TextInput label="Coût d’un SMS (F CFA)" inputMode="decimal" value={unitCost} onChange={(e) => setUnitCost(e.target.value)} hint="De 0 à 1 000. Sert au coût estimé." />
                    <TextInput label="Budget mensuel des SMS (F CFA)" inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value)} hint="Propre aux campagnes, séparé des avis de service." />
                    <TextInput label="Messages par minute" inputMode="numeric" value={rate} onChange={(e) => setRate(e.target.value)} hint="De 10 à 2 000. Les envois partent par paquets." />
                    <TextInput label="Campagnes par semaine d’un organisateur" inputMode="numeric" value={weekly} onChange={(e) => setWeekly(e.target.value)} hint="De 0 à 20. 0 : les organisateurs ne peuvent plus écrire." />
                </fieldset>
                <fieldset className="grid gap-4 sm:grid-cols-2" disabled={!edit}>
                    <legend className="sr-only">Modération</legend>
                    <Textarea label="Mots interdits" rows={5} value={banned} onChange={(e) => setBanned(e.target.value)}
                        hint="Un mot par ligne. Reconnus aussi avec accents, lettres répétées ou chiffres à la place des lettres." />
                    <Textarea label="Sites autorisés dans les liens" rows={5} value={domains} onChange={(e) => setDomains(e.target.value)}
                        hint="Un site par ligne, par exemple eventvillage.net. Tout autre lien est refusé." />
                </fieldset>
                {edit && (
                    <div className="flex justify-end">
                        <Button leftIcon={<Save className="h-4 w-4" aria-hidden="true" />} onClick={askSettings}>Enregistrer les règles</Button>
                    </div>
                )}
            </Card>

            <Card className="space-y-4 p-4 sm:p-6">
                <div className="space-y-1">
                    <h2 className="text-lg font-bold text-foreground-strong">Émetteurs</h2>
                    <p className="text-sm text-muted-foreground">Nom affiché en tête des campagnes d’Event Village. Un émetteur masqué n’est plus proposé.</p>
                </div>
                <ul className="divide-y divide-border">
                    {data.senders.map((se) => (
                        <li key={se.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                            {renaming?.id === se.id ? (
                                <div className="flex w-full flex-wrap items-end gap-2">
                                    <TextInput label={`Nouveau nom de « ${se.name} »`} value={renaming.name} maxLength={40} fieldClassName="min-w-0 flex-1"
                                        onChange={(e) => setRenaming({ id: se.id, name: e.target.value })} />
                                    <Button size="sm" onClick={() => { setPendingError(undefined); setPending({ kind: 'sender', title: 'Renommer cet émetteur ?', payload: { sender_id: se.id, name: renaming.name.trim() } }); }}
                                        disabled={renaming.name.trim().length < 2}>Valider</Button>
                                    <Button size="sm" variant="ghost" onClick={() => setRenaming(null)}>Fermer</Button>
                                </div>
                            ) : (
                                <>
                                    <span className="flex items-center gap-2 text-base font-semibold text-foreground-strong">
                                        {se.name}
                                        {se.hidden && <Badge variant="neutral" size="sm">Masqué</Badge>}
                                    </span>
                                    {edit && (
                                        <span className="flex gap-2">
                                            <Button size="sm" variant="ghost" leftIcon={<Pencil className="h-4 w-4" aria-hidden="true" />} onClick={() => setRenaming({ id: se.id, name: se.name })}>
                                                Renommer
                                            </Button>
                                            <Button size="sm" variant="ghost"
                                                leftIcon={<IconSwap on={se.hidden} off={<EyeOff className="h-4 w-4" />} onIcon={<Eye className="h-4 w-4" />} />}
                                                onClick={() => { setPendingError(undefined); setPending({ kind: 'sender', title: se.hidden ? 'Proposer de nouveau cet émetteur ?' : 'Masquer cet émetteur ?', payload: { sender_id: se.id, name: se.name, hidden: !se.hidden } }); }}>
                                                {se.hidden ? 'Afficher' : 'Masquer'}
                                            </Button>
                                        </span>
                                    )}
                                </>
                            )}
                        </li>
                    ))}
                </ul>
                {edit && (
                    <div className="flex flex-wrap items-end gap-2">
                        <TextInput label="Nouvel émetteur" value={newSender} maxLength={40} fieldClassName="min-w-0 flex-1" onChange={(e) => setNewSender(e.target.value)} />
                        <Button variant="secondary" leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />} disabled={newSender.trim().length < 2}
                            onClick={() => { setPendingError(undefined); setPending({ kind: 'sender', title: 'Ajouter cet émetteur ?', payload: { name: newSender.trim() } }); }}>
                            Ajouter
                        </Button>
                    </div>
                )}
            </Card>

            {data.quotas && data.partners && (
                <Card className="space-y-4 p-4 sm:p-6">
                    <div className="space-y-1">
                        <h2 className="text-lg font-bold text-foreground-strong">SMS accordés aux organisateurs</h2>
                        <p className="text-sm text-muted-foreground">Par défaut, un organisateur n’envoie aucun SMS. Le nombre accordé vaut pour un mois.</p>
                    </div>
                    {data.quotas.length === 0
                        ? <p className="text-sm text-muted-foreground">Aucun organisateur n’a de SMS accordés.</p>
                        : (
                            <ul className="divide-y divide-border">
                                {data.quotas.map((q) => (
                                    <li key={q.partner_id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                                        <span className="font-semibold text-foreground-strong">{q.name}</span>
                                        <span className="tabular-nums text-muted-foreground">{`${formatInteger(q.used)} utilisés sur ${formatInteger(q.sms_monthly)} ce mois`}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    <div className="grid gap-2 sm:grid-cols-[1fr_12rem_auto] sm:items-end">
                        <Select label="Organisateur" value={quotaPartner} onChange={(e) => setQuotaPartner(e.target.value)} placeholder="Choisir un organisateur"
                            options={data.partners.map((p) => ({ value: p.id, label: p.name }))} />
                        <TextInput label="SMS par mois" inputMode="numeric" value={quotaValue} onChange={(e) => setQuotaValue(e.target.value)} hint="0 pour retirer." />
                        <Button variant="secondary" disabled={!quotaPartner || !/^\d{1,6}$/.test(quotaValue.trim())}
                            onClick={() => { setPendingError(undefined); setPending({ kind: 'quota', title: 'Accorder ces SMS ?', payload: { partner_id: quotaPartner, sms_monthly: Number(quotaValue.trim()) } }); }}>
                            Enregistrer
                        </Button>
                    </div>
                </Card>
            )}

            <ReasonDialog
                isOpen={pending !== null}
                onClose={() => setPending(null)}
                onConfirm={(reason) => void confirmPending(reason)}
                title={pending?.title ?? ''}
                description="Le motif est gardé au journal avec l’ancienne et la nouvelle valeur. Votre mot de passe et le code administrateur peuvent être demandés."
                label="Motif du changement"
                confirmLabel="Enregistrer"
                minLength={3}
                maxLength={500}
                error={pendingError}
                isLoading={busy}
            />
            {identity.dialog}
        </div>
    );
}
