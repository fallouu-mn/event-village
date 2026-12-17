'use client';

/**
 * Lot 13a-1 — Abonnements (super-administrateur) : modifier les offres sans développeur, régler la durée de l'essai
 * (par défaut et pour une fiche précise), offrir une période (fondatrice, geste), voir les abonnements qui expirent,
 * l'historique des offres et des périodes offertes. Chaque écriture demande le mot de passe et le code administrateur
 * (useIdentityConfirm) ; la base revérifie le rôle, l'identité et chaque valeur, et journalise avec le motif.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { CalendarClock, Gift, Globe, History, Lock, Pencil, Search, Settings2, Sparkles, Store } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { Select, TextInput, Textarea } from '@/components/ui/Field';
import { FoldSection } from '@/components/ui/FoldSection';
import { Modal } from '@/components/ui/Modal';
import { MoreMenu } from '@/components/ui/MoreMenu';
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
    /** Fenêtre ouverte par « Gérer » sur la fiche choisie : son essai, ou une période offerte. */
    const [pickedFor, setPickedFor] = useState<'essai' | 'offrir'>('essai');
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

    const manage = (f: FoundPartner, what: 'essai' | 'offrir') => {
        setPicked(f);
        setPickedFor(what);
        setPartnerTrial(f.trial_days === null ? '' : String(f.trial_days));
        setPartnerReason('');
        setSaveError(null);
    };
    const closeManage = () => { setPicked(null); setSaveError(null); };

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
        <div className="mx-auto max-w-6xl space-y-4 py-6 pb-24">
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
                                            {p.max_active_events === null ? 'Événements sans limite' : `${p.max_active_events} ${p.max_active_events > 1 ? 'événements' : 'événement'} en ligne`} ·{' '}
                                            {p.max_active_products === null ? 'produits sans limite' : `${p.max_active_products} ${p.max_active_products > 1 ? 'produits' : 'produit'} en vente`}
                                        </p>
                                        <p className="text-sm text-muted-foreground">{p.active_subscriptions} {p.active_subscriptions > 1 ? 'abonnements' : 'abonnement'} en cours</p>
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

                    {/* Fiche précise : « Gérer » ouvre une seule fenêtre à la fois */}
                    <FoldSection id="adm-fiche" title="Pour une fiche précise" icon={<Store size={20} />} state="Régler un essai, offrir une période">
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
                                        <div className="min-w-0 flex-1 basis-40">
                                            <p className="break-words text-sm font-semibold text-foreground-strong">{f.name}{f.city ? ` · ${f.city}` : ''}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {STATE_TEXT[f.state?.state ?? ''] ?? 'État inconnu'}
                                                {f.state?.covered_until ? ` jusqu’au ${formatDate(f.state.covered_until)}` : ''}
                                                {f.is_founder ? ' · fondatrice' : ''}
                                            </p>
                                        </div>
                                        <MoreMenu
                                            label="Gérer"
                                            about={f.name}
                                            size="sm"
                                            icon={<Settings2 size={16} />}
                                            actions={[
                                                { id: 'essai', label: 'Régler son essai', icon: <CalendarClock size={18} />, onSelect: () => manage(f, 'essai') },
                                                { id: 'offrir', label: 'Offrir une période', icon: <Gift size={18} />, onSelect: () => manage(f, 'offrir') },
                                            ]}
                                        />
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </FoldSection>

                    {/* Abonnements qui expirent */}
                    <FoldSection
                        id="adm-expirent"
                        title="Fins proches et récentes"
                        icon={<Sparkles size={20} />}
                        state={data.expiring.length === 0 ? 'Aucune' : `${data.expiring.length} ${data.expiring.length > 1 ? 'fiches' : 'fiche'}`}
                    >
                        {data.expiring.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Aucun essai ni aucune offre ne se termine dans les 14 prochains jours.</p>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border">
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
                    </FoldSection>

                    <h2 className="pt-2 text-lg font-bold text-foreground-strong">Réglages</h2>

                    {/* Ajustements du cahier (05/12) : abonnement obligatoire ou facultatif */}
                    <FoldSection as="h3" id="adm-obligatoire" title="Abonnement obligatoire" icon={<Lock size={20} />}
                        state={data.subscription_required ? 'Obligatoire' : 'Facultatif'}>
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
                    </FoldSection>

                    {/* Essai par défaut */}
                    <FoldSection as="h3" id="adm-essai" title="Essai gratuit" icon={<CalendarClock size={20} />} state={`${data.trial_days} jours`}>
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
                    </FoldSection>

                    {/* Complément 2 du lot 13b : page publique des offres */}
                    <FoldSection as="h3" id="adm-offres-publiques" title="Page publique des offres" icon={<Globe size={20} />}
                        state={data.public_offers_visible ? 'Visible par tous' : 'Réservée aux organisateurs connectés'}>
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
                                ? 'Actuellement, tout le monde peut lire la page des offres.'
                                : 'Actuellement, seuls les organisateurs connectés voient la page des offres ; elle ne paraît pas dans les moteurs de recherche.'}
                        </p>
                    </FoldSection>

                    {/* Lot 13e (B.4) : photos et vidéos de la page publique par offre */}
                    <MediaLimitsCard />

                    {/* Historique */}
                    <h2 className="pt-2 text-lg font-bold text-foreground-strong">Historique</h2>
                        <FoldSection as="h3" id="adm-historique" title="Modifications des offres" icon={<History size={20} />} state={data.changes.length === 0 ? 'Aucune' : `${data.changes.length}`}>
                            {data.changes.length === 0 ? <p className="text-sm text-muted-foreground">Aucune modification pour le moment.</p> : (
                                <ul className="space-y-2">
                                    {data.changes.map((c) => (
                                        <li key={c.id} className="text-sm text-foreground">
                                            <span className="font-semibold">{data.plans.find((p) => p.code === c.plan_code)?.name ?? 'Offre'}</span> · {formatDateTime(c.created_at)}
                                            {c.reason && <span className="block text-muted-foreground">{c.reason}</span>}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </FoldSection>
                        <FoldSection as="h3" id="adm-offertes" title="Périodes offertes" icon={<Gift size={20} />} state={data.offered.length === 0 ? 'Aucune' : `${data.offered.length}`}>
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
                        </FoldSection>

                    {loadError && <StatusBanner tone="danger" announce="alert" title="Actualisation impossible">{loadError}</StatusBanner>}
                </>
            ) : null}

            {picked && data && (
                <Modal
                    isOpen
                    onClose={closeManage}
                    busy={saving}
                    title={pickedFor === 'essai' ? 'Régler son essai' : 'Offrir une période'}
                    subtitle={picked.name}
                    maxWidth="md"
                    footer={(
                        <>
                            <Button variant="secondary" onClick={closeManage} disabled={saving}>Annuler</Button>
                            <Button type="submit" form="adm-fiche-form" variant="primary" isLoading={savingKey === 'essai-fiche' || savingKey === 'periode'} disabled={saving}>
                                {pickedFor === 'essai' ? 'Enregistrer' : 'Offrir la période'}
                            </Button>
                        </>
                    )}
                >
                    <form
                        id="adm-fiche-form"
                        className="space-y-4"
                        noValidate
                        onSubmit={(e) => {
                            e.preventDefault();
                            setSaveError(null);
                            // Ajustements du cahier (05/12) : offre Founders, 90 jours au plus (la base refuse aussi)
                            if (pickedFor === 'essai') {
                                const days = whole(partnerTrial);
                                if (days !== null && days > FOUNDERS_MAX_DAYS) { setSaveError(TOO_LONG_TRIAL); return; }
                                void write('Durée de l’essai de la fiche enregistrée.', () => sendJson('/api/admin/subscriptions/trial', 'PATCH', { partner_id: picked.partner_id, days, reason: partnerReason.trim() }), 'essai-fiche')
                                    .then((ok) => { if (ok) closeManage(); });
                                return;
                            }
                            const days = whole(grantDays) ?? Number.NaN;
                            if (days > FOUNDERS_MAX_DAYS) { setSaveError(TOO_LONG_GRANT); return; }
                            void write('Période offerte enregistrée.', () => sendJson('/api/admin/subscriptions/grant', 'POST', { partner_id: picked.partner_id, plan_id: grantPlan, days, founder: grantFounder, reason: partnerReason.trim() }), 'periode')
                                .then((ok) => { if (ok) closeManage(); });
                        }}
                    >
                        {pickedFor === 'essai' ? (
                            <TextInput label="Durée de son essai (jours)" hint="90 jours au plus. Vide : règle générale. Un essai commencé finit à sa nouvelle date." inputMode="numeric" value={partnerTrial} onChange={(e) => setPartnerTrial(e.target.value)} />
                        ) : (
                            <>
                                <Select label="Offre offerte" value={grantPlan} onChange={(e) => setGrantPlan(e.target.value)} options={data.plans.map((p) => ({ value: p.id, label: p.name }))} />
                                <TextInput label="Durée offerte (jours)" hint="De 1 à 90 jours." inputMode="numeric" value={grantDays} onChange={(e) => setGrantDays(e.target.value)} />
                                <Switch label="Partenaire fondatrice" checked={grantFounder} onChange={setGrantFounder} />
                            </>
                        )}
                        <Textarea label="Motif" hint="Noté au journal (3 caractères au moins)." value={partnerReason} onChange={(e) => setPartnerReason(e.target.value)} rows={2} required />
                        {saveError && <p role="alert" className="text-sm font-medium text-danger-text">{saveError}</p>}
                    </form>
                </Modal>
            )}

            {editing && <PlanEditDialog plan={editing} onClose={() => setEditing(null)} onSave={(p) => void savePlan(p)} saving={saving} error={saveError} />}
        </div>
    );
}
