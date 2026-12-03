'use client';

/**
 * Lot 13b — « Mise en avant » (super-administrateur) : prix et visibilité des durées (historique et motif ; une commande
 * garde son prix figé), nombre d'emplacements payants le même jour, mise en avant offerte (durée et motif notés),
 * prolongation après une panne d'affichage, planning des 30 prochains jours, journal des gestes.
 * Toute écriture demande le mot de passe et le code administrateur (useIdentityConfirm) ; la base revérifie le rôle,
 * l'identité et chaque valeur, et journalise avec le motif (GET/POST /api/admin/mise-en-avant/**).
 */
import React, { useCallback, useEffect, useState } from 'react';
import { CalendarPlus, Gift, Search } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/EmptyState';
import { Select, TextInput, Textarea } from '@/components/ui/Field';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { Switch } from '@/components/ui/Switch';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { formatDate, formatDateTime, formatFcfa } from '@/lib/format';

interface Plan { id: string; code: string; days: number; price: number; is_active: boolean; updated_at: string | null }
interface PlanningItem { order_id: string; event_id: string; event_title: string; organizer: string | null; kind: string; status: string }
interface Running {
    order_id: string; event_id: string; event_title: string; organizer: string | null; kind: string; start_day: string; end_day: string;
    extra_days: number; amount_paid: number | null; event_day: string;
}
interface Action { id: string; kind: string; order_id: string | null; before: Record<string, unknown> | null; after: Record<string, unknown> | null; reason: string; created_at: string }
interface Overview { today: string; max_slots: number; plans: Plan[]; planning: Array<{ day: string; items: PlanningItem[] }>; running: Running[]; actions: Action[] }
interface FoundEvent { id: string; title: string; day: string; city: string | null; organizer: string | null }

const ACTION_TEXT: Readonly<Record<string, string>> = {
    FORFAIT: 'Durée modifiée',
    EMPLACEMENTS: 'Emplacements modifiés',
    OFFERTE: 'Mise en avant offerte',
    PROLONGATION: 'Prolongation',
};

function whole(value: string): number | null {
    const v = value.replace(/\s/g, '');
    if (v === '') return null;
    return /^\d{1,9}$/.test(v) ? Number(v) : Number.NaN;
}

function PlanRow({ plan, saving, onSave }: { plan: Plan; saving: boolean; onSave: (price: number | null, active: boolean, reason: string) => Promise<boolean> }) {
    const [price, setPrice] = useState(String(plan.price));
    const [active, setActive] = useState(plan.is_active);
    const [reason, setReason] = useState('');
    return (
        <li className="space-y-3 rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-foreground-strong">{plan.days} jours</h3>
                <Badge variant={plan.is_active ? 'success' : 'neutral'} size="sm">{plan.is_active ? 'Visible' : 'Masquée'}</Badge>
            </div>
            <p className="text-2xl font-extrabold tabular-nums text-foreground-strong">{formatFcfa(plan.price)}</p>
            <form
                className="space-y-3"
                onSubmit={(e) => {
                    e.preventDefault();
                    void onSave(whole(price), active, reason.trim()).then((ok) => { if (ok) setReason(''); });
                }}
            >
                <TextInput label="Nouveau prix (F CFA)" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} required />
                <Switch label="Proposée aux organisateurs" checked={active} onChange={setActive} />
                <TextInput label="Motif" value={reason} onChange={(e) => setReason(e.target.value)} required />
                <Button type="submit" variant="secondary" size="sm" isLoading={saving}>Enregistrer</Button>
            </form>
        </li>
    );
}

export default function AdminPromotionPage() {
    const toast = useToast();
    const { run, dialog: identityDialog } = useIdentityConfirm();
    const [data, setData] = useState<Overview | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [slots, setSlots] = useState('');
    const [slotsReason, setSlotsReason] = useState('');
    const [query, setQuery] = useState('');
    const [found, setFound] = useState<FoundEvent[] | null>(null);
    const [picked, setPicked] = useState<FoundEvent | null>(null);
    const [grantDays, setGrantDays] = useState('3');
    const [grantStart, setGrantStart] = useState('');
    const [grantReason, setGrantReason] = useState('');
    const [extendOrder, setExtendOrder] = useState('');
    const [extendDays, setExtendDays] = useState('1');
    const [extendReason, setExtendReason] = useState('');

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const o = await fetchJson<Overview>('/api/admin/mise-en-avant');
            setData(o);
            setSlots(String(o.max_slots));
            setGrantStart((s) => s || o.today);
            setExtendOrder((id) => id || o.running[0]?.order_id || '');
            setLoadError(null);
        } catch (err) {
            setLoadError(errorMessage(err, 'La mise en avant n’a pas pu être chargée.'));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { void load(); }, [load]);

    const write = async (label: string, action: () => Promise<unknown>): Promise<boolean> => {
        setSaving(true);
        try {
            const done = await run(action);
            if (done === null) return false;
            toast.success(label);
            void load();
            return true;
        } catch (err) {
            toast.error(errorMessage(err, 'Enregistrement impossible. Réessayez.'));
            return false;
        } finally {
            setSaving(false);
        }
    };

    const search = async (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim().length < 2) return;
        try {
            const r = await fetchJson<{ events: FoundEvent[] }>(`/api/admin/mise-en-avant?q=${encodeURIComponent(query.trim())}`);
            setFound(r.events);
        } catch (err) {
            toast.error(errorMessage(err, 'Recherche impossible. Réessayez.'));
        }
    };

    return (
        <div className="mx-auto max-w-6xl space-y-8 py-6 pb-24">
            <PageHeader title="Mise en avant" description="Durées et prix, emplacements payants, mises en avant offertes ou prolongées, et planning." />
            {identityDialog}

            {loadError && !data ? (
                <ErrorState title="Mise en avant indisponible" description={loadError} onRetry={() => void load()} isRetrying={loading} />
            ) : loading && !data ? (
                <div className="space-y-3" role="status" aria-busy="true"><span className="sr-only">Chargement…</span><Skeleton className="h-48 rounded-xl" /><Skeleton className="h-40 rounded-xl" /></div>
            ) : data ? (
                <>
                    <section aria-labelledby="adm-durees" className="space-y-3">
                        <h2 id="adm-durees" className="text-lg font-bold text-foreground-strong">Durées et prix</h2>
                        <ul className="grid gap-4 md:grid-cols-3">
                            {data.plans.map((p) => (
                                <PlanRow
                                    key={`${p.id}-${p.price}-${String(p.is_active)}`}
                                    plan={p}
                                    saving={saving}
                                    onSave={(price, active, reason) => write('Durée enregistrée.', () => sendJson('/api/admin/mise-en-avant/forfait', 'POST', { plan_id: p.id, price: price ?? Number.NaN, is_active: active, reason }))}
                                />
                            ))}
                        </ul>
                        <p className="text-sm text-muted-foreground">Un changement de prix ne touche jamais une mise en avant déjà payée : son prix est figé.</p>
                    </section>

                    <section aria-labelledby="adm-places" className="space-y-3 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-places" className="text-lg font-bold text-foreground-strong">Emplacements payants</h2>
                        <form
                            className="grid gap-4 sm:grid-cols-[12rem_1fr_auto] sm:items-end"
                            onSubmit={(e) => {
                                e.preventDefault();
                                void write('Nombre d’emplacements enregistré.', () => sendJson('/api/admin/mise-en-avant/emplacements', 'POST', { max_slots: whole(slots) ?? Number.NaN, reason: slotsReason.trim() }))
                                    .then((ok) => { if (ok) setSlotsReason(''); });
                            }}
                        >
                            <TextInput label="Sorties le même jour (1 à 10)" inputMode="numeric" value={slots} onChange={(e) => setSlots(e.target.value)} required />
                            <TextInput label="Motif" value={slotsReason} onChange={(e) => setSlotsReason(e.target.value)} required />
                            <Button type="submit" variant="primary" isLoading={saving}>Enregistrer</Button>
                        </form>
                        <p className="text-sm text-muted-foreground">S’il y a au moins une sortie sponsorisée, le bandeau de l’accueil n’affiche qu’elles. Les jours déjà réservés restent acquis.</p>
                    </section>

                    <section aria-labelledby="adm-offrir" className="space-y-4 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-offrir" className="text-lg font-bold text-foreground-strong">Offrir une mise en avant</h2>
                        <form onSubmit={search} className="flex flex-wrap items-end gap-3">
                            <TextInput label="Titre de l’événement" value={query} onChange={(e) => setQuery(e.target.value)} fieldClassName="min-w-0 flex-1" />
                            <Button type="submit" variant="secondary" leftIcon={<Search size={16} aria-hidden="true" />}>Chercher</Button>
                        </form>
                        {found !== null && (found.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Aucun événement publié à venir ne porte ce titre.</p>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border">
                                {found.map((f) => (
                                    <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-foreground-strong">{f.title}</p>
                                            <p className="text-sm text-muted-foreground">{formatDate(f.day)}{f.city ? ` · ${f.city}` : ''}{f.organizer ? ` · ${f.organizer}` : ''}</p>
                                        </div>
                                        <Button variant={picked?.id === f.id ? 'primary' : 'secondary'} size="sm" onClick={() => setPicked(f)}>{picked?.id === f.id ? 'Choisi' : 'Choisir'}</Button>
                                    </li>
                                ))}
                            </ul>
                        ))}
                        {picked && (
                            <form
                                className="grid gap-4 rounded-xl bg-muted p-4 md:grid-cols-3"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    void write('Mise en avant offerte enregistrée.', () => sendJson('/api/admin/mise-en-avant/offrir', 'POST', { event_id: picked.id, days: whole(grantDays) ?? Number.NaN, start_day: grantStart, reason: grantReason.trim() }))
                                        .then((ok) => { if (ok) { setGrantReason(''); setPicked(null); setFound(null); } });
                                }}
                            >
                                <p className="text-sm font-semibold text-foreground-strong md:col-span-3">Événement choisi : {picked.title}</p>
                                <TextInput label="Durée offerte (jours, 1 à 60)" inputMode="numeric" value={grantDays} onChange={(e) => setGrantDays(e.target.value)} required />
                                <TextInput label="Premier jour" type="date" value={grantStart} min={data.today} onChange={(e) => setGrantStart(e.target.value)} required />
                                <Textarea label="Motif" hint="Noté au journal (3 caractères au moins)." value={grantReason} onChange={(e) => setGrantReason(e.target.value)} rows={2} required />
                                <div className="md:col-span-3"><Button type="submit" variant="primary" leftIcon={<Gift size={16} aria-hidden="true" />} isLoading={saving}>Offrir</Button></div>
                            </form>
                        )}
                    </section>

                    <section aria-labelledby="adm-encours" className="space-y-4 rounded-xl border border-border bg-card p-5">
                        <h2 id="adm-encours" className="text-lg font-bold text-foreground-strong">En cours et à venir</h2>
                        {data.running.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Aucune mise en avant en cours ni à venir.</p>
                        ) : (
                            <>
                                <ul className="divide-y divide-border rounded-xl border border-border">
                                    {data.running.map((r) => (
                                        <li key={r.order_id} className="flex flex-wrap items-center justify-between gap-3 p-3 text-sm">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-foreground-strong">{r.event_title}{r.organizer ? ` · ${r.organizer}` : ''}</p>
                                                <p className="text-muted-foreground">
                                                    Du {formatDate(r.start_day)} au {formatDate(r.end_day)}{r.extra_days > 0 ? ` (dont ${r.extra_days} jour(s) ajouté(s))` : ''} · événement le {formatDate(r.event_day)}
                                                </p>
                                            </div>
                                            <Badge variant={r.kind === 'OFFERT' ? 'info' : 'success'} size="sm">{r.kind === 'OFFERT' ? 'Offerte' : <span className="tabular-nums">{formatFcfa(r.amount_paid)}</span>}</Badge>
                                        </li>
                                    ))}
                                </ul>
                                <form
                                    className="grid gap-4 rounded-xl bg-muted p-4 md:grid-cols-3 md:items-end"
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        void write('Prolongation enregistrée.', () => sendJson('/api/admin/mise-en-avant/prolonger', 'POST', { order_id: extendOrder, days: whole(extendDays) ?? Number.NaN, reason: extendReason.trim() }))
                                            .then((ok) => { if (ok) setExtendReason(''); });
                                    }}
                                >
                                    <p className="text-sm text-foreground md:col-span-3">Panne d’affichage : prolongez une mise en avant, à la suite, sur des jours libres et sans paiement.</p>
                                    <Select label="Mise en avant" value={extendOrder} onChange={(e) => setExtendOrder(e.target.value)} options={data.running.map((r) => ({ value: r.order_id, label: `${r.event_title} (jusqu’au ${formatDate(r.end_day)})` }))} />
                                    <TextInput label="Jours ajoutés (1 à 14)" inputMode="numeric" value={extendDays} onChange={(e) => setExtendDays(e.target.value)} required />
                                    <TextInput label="Motif" value={extendReason} onChange={(e) => setExtendReason(e.target.value)} required />
                                    <div className="md:col-span-3"><Button type="submit" variant="secondary" leftIcon={<CalendarPlus size={16} aria-hidden="true" />} isLoading={saving}>Prolonger</Button></div>
                                </form>
                            </>
                        )}
                    </section>

                    <section aria-labelledby="adm-planning" className="space-y-3">
                        <h2 id="adm-planning" className="text-lg font-bold text-foreground-strong">Planning des 30 prochains jours</h2>
                        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {data.planning.map((d) => (
                                <li key={d.day} className="rounded-xl border border-border bg-card p-3 text-sm">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-semibold text-foreground-strong">{formatDate(d.day)}</span>
                                        <Badge variant={d.items.length >= data.max_slots ? 'warning' : 'neutral'} size="sm">{d.items.length} / {data.max_slots}</Badge>
                                    </div>
                                    {d.items.length > 0 && (
                                        <ul className="mt-2 space-y-1 text-muted-foreground">
                                            {d.items.map((i) => <li key={i.order_id} className="break-words">{i.event_title}{i.status === 'EN_ATTENTE' ? ' (paiement en attente)' : i.kind === 'OFFERT' ? ' (offerte)' : ''}</li>)}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section aria-labelledby="adm-journal" className="space-y-3">
                        <h2 id="adm-journal" className="text-lg font-bold text-foreground-strong">Journal</h2>
                        {data.actions.length === 0 ? (
                            <StatusBanner tone="info" title="Aucun geste pour le moment">Chaque changement apparaîtra ici avec son motif.</StatusBanner>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                                {data.actions.map((a) => (
                                    <li key={a.id} className="p-3 text-sm">
                                        <p className="font-semibold text-foreground-strong">{ACTION_TEXT[a.kind] ?? a.kind} · {formatDateTime(a.created_at)}</p>
                                        <p className="text-muted-foreground">{a.reason}</p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </>
            ) : null}
        </div>
    );
}
