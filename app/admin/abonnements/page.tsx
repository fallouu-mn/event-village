'use client';

/**
 * Lot 13a-1 — Abonnements (super-administrateur) : modifier les offres sans développeur, régler la durée de l'essai
 * (par défaut et pour une fiche précise), offrir une période (fondatrice, geste), voir les abonnements qui expirent,
 * l'historique des offres et des périodes offertes. Chaque écriture demande le mot de passe et le code administrateur
 * (useIdentityConfirm) ; la base revérifie le rôle, l'identité et chaque valeur, et journalise avec le motif.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { CalendarClock, Gift, History, Pencil, Search, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Select, TextInput, Textarea } from '@/components/ui/Field';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { Switch } from '@/components/ui/Switch';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { formatDate, formatDateTime, formatFcfa } from '@/lib/format';
import { PlanEditDialog, type AdminPlan, type PlanPayload } from './PlanEditDialog';
import { MediaLimitsCard } from './MediaLimitsCard';

interface Overview {
    plans: AdminPlan[];
    trial_days: number;
    /** Complément 2 du lot 13b : « Page publique des offres visible » (/offres). */
    public_offers_visible: boolean;
    /** Ajustements du cahier (05/12) : « Abonnement obligatoire », coupé par défaut. */
    subscription_required: boolean;
    changes: Array<{ id: string; plan_code: string; reason: string | null; created_at: string }>;
    expiring: Array<{ partner_id: string; name: string; covered_until: string | null; ended_at: string | null; plan_name: string | null; is_founder: boolean }>;
    offered: Array<{ id: string; name: string; plan_name: string; starts_at: string; ends_at: string; reason: string }>;
}

interface FoundPartner {
    partner_id: string;
    name: string;
    city: string | null;
    is_founder: boolean;
    trial_days: number | null;
    state: { state: string; covered_until: string | null } | null;
}

const STATE_TEXT: Readonly<Record<string, string>> = {
    ABONNE: 'Offre active',
    ESSAI: 'Essai gratuit',
    EXPIRE: 'À renouveler',
    SANS_ESSAI: 'Essai à venir',
};

/** Ajustements du cahier (05/12) : offre Founders, essai ou période offerte de 90 jours au plus. */
const FOUNDERS_MAX_DAYS = 90;
const TOO_LONG_TRIAL = 'L’essai d’une fiche compte au plus 90 jours (offre Founders). Choisissez 90 jours ou moins.';
const TOO_LONG_GRANT = 'Une période offerte compte au plus 90 jours (offre Founders). Choisissez 90 jours ou moins.';

function whole(value: string): number | null {
    const v = value.replace(/\s/g, '');
    if (v === '') return null;
    return /^\d{1,9}$/.test(v) ? Number(v) : Number.NaN;
}

export default function AdminSubscriptionsPage() {
    const toast = useToast();
    const { run, dialog: identityDialog } = useIdentityConfirm();
    const [data, setData] = useState<Overview | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<AdminPlan | null>(null);
    /** Action en cours : seul le bouton touché tourne, les autres attendent (règle 1). */
    const [savingKey, setSavingKey] = useState<string | null>(null);
    const saving = savingKey !== null;
    const [saveError, setSaveError] = useState<string | null>(null);
    // Essai par défaut
    const [trialDays, setTrialDays] = useState('');
    const [trialReason, setTrialReason] = useState('');
    // Page publique des offres (complément 2 du lot 13b)
    const [offersVisible, setOffersVisible] = useState(true);
    const [offersReason, setOffersReason] = useState('');
    // Abonnement obligatoire (ajustements du cahier, 05/12)
    const [required, setRequired] = useState(false);
    const [requiredReason, setRequiredReason] = useState('');
    // Fiche précise
    const [query, setQuery] = useState('');
    const [found, setFound] = useState<FoundPartner[] | null>(null);
    const [picked, setPicked] = useState<FoundPartner | null>(null);
    const [partnerTrial, setPartnerTrial] = useState('');
    const [grantPlan, setGrantPlan] = useState('');
    const [grantDays, setGrantDays] = useState('90');
    const [grantFounder, setGrantFounder] = useState(true);
    const [partnerReason, setPartnerReason] = useState('');

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const o = await fetchJson<Overview>('/api/admin/subscriptions');
            setData(o);
            setTrialDays(String(o.trial_days));
            setOffersVisible(o.public_offers_visible !== false);
            setRequired(o.subscription_required === true);
            setGrantPlan((g) => g || (o.plans.find((p) => p.is_recommended) ?? o.plans[0])?.id || '');
            setLoadError(null);
        } catch (err) {
            setLoadError(errorMessage(err, 'Les abonnements n’ont pas pu être chargés.'));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { void load(); }, [load]);

    const write = async (label: string, action: () => Promise<unknown>, key: string = label): Promise<boolean> => {
        setSavingKey(key);
        try {
            const done = await run(action);
            if (done === null) return false;
            toast.success(label);
            void load();
            return true;
        } catch (err) {
            const message = errorMessage(err, 'Enregistrement impossible. Réessayez.');
            setSaveError(message);
            toast.error(message);
            return false;
        } finally {
            setSavingKey(null);
        }
    };

    const savePlan = async (payload: PlanPayload) => {
        if (!editing) return;
        setSaveError(null);
        const ok = await write('Offre enregistrée.', () => sendJson(`/api/admin/subscriptions/plans/${editing.id}`, 'PATCH', payload));
        if (ok) setEditing(null);
    };

    const search = async (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim().length < 2) return;
        try {
            const r = await fetchJson<{ partners: FoundPartner[] }>(`/api/admin/subscriptions?q=${encodeURIComponent(query.trim())}`);
            setFound(r.partners);
        } catch (err) {
            toast.error(errorMessage(err, 'Recherche impossible. Réessayez.'));
        }
    };

    return (
        <div className="mx-auto max-w-6xl space-y-8 py-6 pb-24">
            <PageHeader title="Abonnements" description="Offres, essai gratuit, périodes offertes et abonnements qui arrivent à leur fin." />
            {identityDialog}

            {loadError && !data ? (
                <ErrorState title="Abonnements indisponibles" description={loadError} onRetry={() => void load()} isRetrying={loading} />
            ) : loading && !data ? (
                <div className="space-y-3" role="status" aria-busy="true">
                    <span className="sr-only">Chargement des abonnements…</span>
                    <Skeleton className="h-48 rounded-xl" />
                    <Skeleton className="h-40 rounded-xl" />
                </div>
            ) : data ? (
                <>
                    {/* Offres */}
                    <section aria-labelledby="adm-offres" className="space-y-3">
                        <h2 id="adm-offres" className="text-lg font-bold text-foreground-strong">Offres</h2>
                        {data.plans.length === 0 ? (
                            <EmptyState title="Aucune offre" description="Les offres apparaissent ici dès leur création." icon={<Sparkles size={28} />} />
                        ) : (
                            <ul className="grid gap-4 md:grid-cols-3">
                                {data.plans.map((p) => (
                                    <li key={p.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-base font-bold text-foreground-strong">{p.name}</h3>
                                            {p.is_recommended && <Badge variant="brand" size="sm">Conseillée</Badge>}
                                            <Badge variant={p.is_active ? 'success' : 'neutral'} size="sm">{p.is_active ? 'Visible' : 'Masquée'}</Badge>
                                        </div>
                                        <p className="text-sm tabular-nums text-foreground">
                                            {formatFcfa(p.price_monthly)} par mois
                                            {p.price_quarterly !== null && <> · {formatFcfa(p.price_quarterly)} par trimestre</>}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {p.max_active_events === null ? 'Événements sans limite' : `${p.max_active_events} événement(s) en ligne`} ·{' '}
                                            {p.max_active_products === null ? 'produits sans limite' : `${p.max_active_products} produit(s) en vente`}
                                        </p>
                                        <p className="text-sm text-muted-foreground">{p.active_subscriptions} abonnement(s) en cours</p>
                                        <div className="mt-auto">
                                            <Button variant="secondary" size="sm" leftIcon={<Pencil size={16} aria-hidden="true" />} onClick={() => { setSaveError(null); setEditing(p); }}>
                                                Modifier
                                            </Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <p className="text-sm text-muted-foreground">Un changement de prix ne touche jamais un abonnement déjà payé : son prix est figé jusqu’à sa fin.</p>
                    </section>

                    {/* Ajustements du cahier (05/12) : abonnement obligatoire ou facultatif */}
                    <section aria-labelledby="adm-obligatoire" className="space-y-3 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-obligatoire" className="text-lg font-bold text-foreground-strong">Abonnement obligatoire</h2>
                        <form
                            className="grid gap-4 sm:grid-cols-[auto_1fr_auto] sm:items-end"
                            onSubmit={(e) => {
                                e.preventDefault();
                                void write(required ? 'Abonnement rendu obligatoire.' : 'Abonnement rendu facultatif.',
                                    () => sendJson('/api/admin/subscriptions/required', 'PATCH', { required, reason: requiredReason.trim() }), 'obligatoire')
                                    .then((ok) => { if (ok) setRequiredReason(''); });
                            }}
                        >
                            <Switch label="Abonnement obligatoire" checked={required} onChange={setRequired} />
                            <TextInput label="Motif" value={requiredReason} onChange={(e) => setRequiredReason(e.target.value)} required />
                            <Button type="submit" variant="primary" isLoading={savingKey === 'obligatoire'}
                                disabled={saving || data.subscription_required === required}>Enregistrer</Button>
                        </form>
                        <p className="text-sm text-muted-foreground">
                            {data.subscription_required
                                ? 'Actuellement obligatoire : à la fin de l’essai ou d’une offre, un professionnel ne met plus en ligne de nouveaux événements, billets, salles, établissements ni produits tant qu’il n’a pas choisi d’offre. Ses ventes en cours continuent.'
                                : 'Actuellement facultatif : la fin de l’essai ou d’une offre ne bloque rien. Les rappels invitent doucement à s’abonner et le tableau de bord parle des avantages des offres.'}
                        </p>
                    </section>

                    {/* Essai par défaut */}
                    <section aria-labelledby="adm-essai" className="space-y-3 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-essai" className="text-lg font-bold text-foreground-strong">Essai gratuit</h2>
                        <form
                            className="grid gap-4 sm:grid-cols-[12rem_1fr_auto] sm:items-end"
                            onSubmit={(e) => {
                                e.preventDefault();
                                void write('Durée de l’essai enregistrée.', () => sendJson('/api/admin/subscriptions/trial', 'PATCH', { partner_id: null, days: whole(trialDays), reason: trialReason.trim() }))
                                    .then((ok) => { if (ok) setTrialReason(''); });
                            }}
                        >
                            <TextInput label="Durée par défaut (jours)" inputMode="numeric" value={trialDays} onChange={(e) => setTrialDays(e.target.value)} required />
                            <TextInput label="Motif" value={trialReason} onChange={(e) => setTrialReason(e.target.value)} required />
                            <Button type="submit" variant="primary" isLoading={savingKey === 'Durée de l’essai enregistrée.'} disabled={saving}>Enregistrer</Button>
                        </form>
                        <p className="text-sm text-muted-foreground">S’applique aux prochains essais. Une fiche fondatrice (offre Founders) a 90 jours, jamais plus.</p>
                    </section>

                    {/* Complément 2 du lot 13b : page publique des offres */}
                    <section aria-labelledby="adm-offres-publiques" className="space-y-3 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-offres-publiques" className="text-lg font-bold text-foreground-strong">Page publique des offres</h2>
                        <form
                            className="grid gap-4 sm:grid-cols-[auto_1fr_auto] sm:items-end"
                            onSubmit={(e) => {
                                e.preventDefault();
                                void write(offersVisible ? 'Page des offres visible par tous.' : 'Page des offres réservée aux organisateurs connectés.',
                                    () => sendJson('/api/admin/subscriptions/public-offers', 'PATCH', { visible: offersVisible, reason: offersReason.trim() }), 'offres')
                                    .then((ok) => { if (ok) setOffersReason(''); });
                            }}
                        >
                            <Switch label="Page publique des offres visible" checked={offersVisible} onChange={setOffersVisible} />
                            <TextInput label="Motif" value={offersReason} onChange={(e) => setOffersReason(e.target.value)} required />
                            <Button type="submit" variant="primary" isLoading={savingKey === 'offres'}
                                disabled={saving || data.public_offers_visible === offersVisible}>Enregistrer</Button>
                        </form>
                        <p className="text-sm text-muted-foreground">
                            {data.public_offers_visible
                                ? 'Actuellement visible par tous sur /offres.'
                                : 'Actuellement coupée : /offres n’est montrée qu’aux organisateurs connectés et n’est pas indexée.'}
                        </p>
                    </section>

                    {/* Fiche précise */}
                    <section aria-labelledby="adm-fiche" className="space-y-4 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-fiche" className="text-lg font-bold text-foreground-strong">Pour une fiche précise</h2>
                        <form onSubmit={search} className="flex flex-wrap items-end gap-3">
                            <TextInput label="Nom de la fiche" value={query} onChange={(e) => setQuery(e.target.value)} fieldClassName="min-w-0 flex-1" />
                            <Button type="submit" variant="secondary" leftIcon={<Search size={16} aria-hidden="true" />}>Chercher</Button>
                        </form>
                        {found !== null && (found.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Aucune fiche validée ne porte ce nom.</p>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border">
                                {found.map((f) => (
                                    <li key={f.partner_id} className="flex flex-wrap items-center justify-between gap-3 p-3">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-foreground-strong">{f.name}{f.city ? ` · ${f.city}` : ''}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {STATE_TEXT[f.state?.state ?? ''] ?? 'État inconnu'}
                                                {f.state?.covered_until ? ` jusqu’au ${formatDate(f.state.covered_until)}` : ''}
                                                {f.is_founder ? ' · fondatrice' : ''}
                                            </p>
                                        </div>
                                        <Button variant={picked?.partner_id === f.partner_id ? 'primary' : 'secondary'} size="sm" onClick={() => { setPicked(f); setPartnerTrial(f.trial_days === null ? '' : String(f.trial_days)); }}>
                                            {picked?.partner_id === f.partner_id ? 'Choisie' : 'Choisir'}
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ))}
                        {picked && (
                            <div className="space-y-4 rounded-xl bg-muted p-4">
                                <p className="text-sm font-semibold text-foreground-strong">Fiche choisie : {picked.name}</p>
                                <Textarea label="Motif" hint="Noté au journal (3 caractères au moins)." value={partnerReason} onChange={(e) => setPartnerReason(e.target.value)} rows={2} required />
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-3">
                                        <TextInput label="Durée de son essai (jours)" hint="90 jours au plus. Vide : règle générale. Un essai commencé finit à sa nouvelle date." inputMode="numeric" value={partnerTrial} onChange={(e) => setPartnerTrial(e.target.value)} />
                                        <Button
                                            variant="secondary"
                                            leftIcon={<CalendarClock size={16} aria-hidden="true" />}
                                            isLoading={savingKey === 'Durée de l’essai de la fiche enregistrée.'}
                                            disabled={saving}
                                            onClick={() => {
                                                // Ajustements du cahier (05/12) : offre Founders, 90 jours au plus (la base refuse aussi)
                                                const days = whole(partnerTrial);
                                                if (days !== null && days > FOUNDERS_MAX_DAYS) { toast.error(TOO_LONG_TRIAL); return; }
                                                void write('Durée de l’essai de la fiche enregistrée.', () => sendJson('/api/admin/subscriptions/trial', 'PATCH', { partner_id: picked.partner_id, days, reason: partnerReason.trim() }));
                                            }}
                                        >
                                            Régler son essai
                                        </Button>
                                    </div>
                                    <div className="space-y-3">
                                        <Select label="Offre offerte" value={grantPlan} onChange={(e) => setGrantPlan(e.target.value)} options={data.plans.map((p) => ({ value: p.id, label: p.name }))} />
                                        <TextInput label="Durée offerte (jours)" hint="De 1 à 90 jours." inputMode="numeric" value={grantDays} onChange={(e) => setGrantDays(e.target.value)} />
                                        <Switch label="Partenaire fondatrice" checked={grantFounder} onChange={setGrantFounder} />
                                        <Button
                                            variant="primary"
                                            leftIcon={<Gift size={16} aria-hidden="true" />}
                                            isLoading={savingKey === 'Période offerte enregistrée.'}
                                            disabled={saving}
                                            onClick={() => {
                                                const days = whole(grantDays) ?? Number.NaN;
                                                if (days > FOUNDERS_MAX_DAYS) { toast.error(TOO_LONG_GRANT); return; }
                                                void write('Période offerte enregistrée.', () => sendJson('/api/admin/subscriptions/grant', 'POST', { partner_id: picked.partner_id, plan_id: grantPlan, days, founder: grantFounder, reason: partnerReason.trim() }));
                                            }}
                                        >
                                            Offrir la période
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>

                    {/* Lot 13e (B.4) : photos et vidéos de la page publique par offre */}
                    <MediaLimitsCard />

                    {/* Abonnements qui expirent */}
                    <section aria-labelledby="adm-expirent" className="space-y-3">
                        <h2 id="adm-expirent" className="text-lg font-bold text-foreground-strong">Fins proches et récentes</h2>
                        {data.expiring.length === 0 ? (
                            <p className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground">Aucun essai ni aucune offre ne se termine dans les 14 prochains jours.</p>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                                {data.expiring.map((x) => (
                                    <li key={x.partner_id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-foreground-strong">{x.name}{x.is_founder ? ' · fondatrice' : ''}</p>
                                            <p className="text-sm text-muted-foreground">{x.plan_name ? `Offre ${x.plan_name}` : 'Essai gratuit'}</p>
                                        </div>
                                        {x.covered_until ? (
                                            <Badge variant="warning" size="md">Se termine le {formatDate(x.covered_until)}</Badge>
                                        ) : (
                                            <Badge variant="danger" size="md">Terminé le {formatDate(x.ended_at)}</Badge>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    {/* Historique */}
                    <section aria-labelledby="adm-historique" className="grid gap-4 md:grid-cols-2">
                        <h2 id="adm-historique" className="sr-only">Historique</h2>
                        <div className="space-y-3 rounded-xl border border-border bg-card p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-foreground-strong"><History size={18} aria-hidden="true" /> Modifications des offres</h3>
                            {data.changes.length === 0 ? <p className="text-sm text-muted-foreground">Aucune modification pour le moment.</p> : (
                                <ul className="space-y-2">
                                    {data.changes.map((c) => (
                                        <li key={c.id} className="text-sm text-foreground">
                                            <span className="font-semibold">{c.plan_code}</span> · {formatDateTime(c.created_at)}
                                            {c.reason && <span className="block text-muted-foreground">{c.reason}</span>}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div className="space-y-3 rounded-xl border border-border bg-card p-5">
                            <h3 className="flex items-center gap-2 text-base font-bold text-foreground-strong"><Gift size={18} aria-hidden="true" /> Périodes offertes</h3>
                            {data.offered.length === 0 ? <p className="text-sm text-muted-foreground">Aucune période offerte pour le moment.</p> : (
                                <ul className="space-y-2">
                                    {data.offered.map((o) => (
                                        <li key={o.id} className="text-sm text-foreground">
                                            <span className="font-semibold">{o.name}</span> · {o.plan_name}, du {formatDate(o.starts_at)} au {formatDate(o.ends_at)}
                                            <span className="block text-muted-foreground">{o.reason}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>

                    {loadError && <StatusBanner tone="danger" announce="alert" title="Actualisation impossible">{loadError}</StatusBanner>}
                </>
            ) : null}

            {editing && <PlanEditDialog plan={editing} onClose={() => setEditing(null)} onSave={(p) => void savePlan(p)} saving={saving} error={saveError} />}
        </div>
    );
}
