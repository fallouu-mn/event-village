'use client';

/**
 * Lot 13b — « Mise en avant » (super-administrateur) : forfaits ajoutés, changés (nom, durée de 1 à 30 jours, prix,
 * visibilité) ou retirés, avec motif et historique avant → après (une commande garde sa durée et son prix), nombre
 * d'emplacements payants le même jour, mise en avant offerte (durée et motif notés),
 * prolongation après une panne d'affichage, planning des 30 prochains jours, journal des gestes.
 * Toute écriture demande le mot de passe et le code administrateur (useIdentityConfirm) ; la base revérifie le rôle,
 * l'identité et chaque valeur, et journalise avec le motif (GET/POST /api/admin/mise-en-avant/**).
 */
import React, { useCallback, useEffect, useState } from 'react';
import { CalendarPlus, Gift, Plus, Search, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ErrorState } from '@/components/ui/EmptyState';
import { Select, TextInput, Textarea } from '@/components/ui/Field';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { Switch } from '@/components/ui/Switch';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { formatDate, formatDateTime, formatFcfa } from '@/lib/format';
import { adminActionDetail, daysLabel } from '@/lib/promotions/mise-en-avant-view';

interface Plan { id: string; code: string; name: string; days: number; price: number; is_active: boolean; updated_at: string | null }
interface PlanInput { name: string; days: number; price: number; is_active: boolean; reason: string }
interface PlanningItem { order_id: string; event_id: string; event_title: string; organizer: string | null; kind: string; status: string }
interface Running {
    order_id: string; event_id: string; event_title: string; organizer: string | null; kind: string; start_day: string; end_day: string;
    extra_days: number; amount_paid: number | null; event_day: string;
}
interface Action { id: string; kind: string; order_id: string | null; before: Record<string, unknown> | null; after: Record<string, unknown> | null; reason: string; created_at: string }
interface Overview { today: string; max_slots: number; plans: Plan[]; planning: Array<{ day: string; items: PlanningItem[] }>; running: Running[]; actions: Action[] }
interface FoundEvent { id: string; title: string; day: string; city: string | null; organizer: string | null }

const MAX_PLANS = 6;

const ACTION_TEXT: Readonly<Record<string, string>> = {
    FORFAIT: 'Forfait modifié',
    FORFAIT_AJOUTE: 'Forfait ajouté',
    FORFAIT_RETIRE: 'Forfait retiré',
    EMPLACEMENTS: 'Emplacements modifiés',
    OFFERTE: 'Mise en avant offerte',
    PROLONGATION: 'Prolongation',
};

function whole(value: string): number | null {
    const v = value.replace(/\s/g, '');
    if (v === '') return null;
    return /^\d{1,9}$/.test(v) ? Number(v) : Number.NaN;
}

/** Champs d'un forfait (nom, durée, prix, proposé, motif) : changement d'un forfait existant ou ajout d'un nouveau. */
function PlanForm({ plan, saving, submitLabel, onSave }: {
    plan: Pick<Plan, 'name' | 'days' | 'price' | 'is_active'> | null;
    saving: boolean;
    submitLabel: string;
    onSave: (input: PlanInput) => Promise<boolean>;
}) {
    const [name, setName] = useState(plan?.name ?? '');
    const [days, setDays] = useState(plan ? String(plan.days) : '');
    const [price, setPrice] = useState(plan ? String(plan.price) : '');
    const [active, setActive] = useState(plan?.is_active ?? true);
    const [reason, setReason] = useState('');
    return (
        <form
            className="space-y-3"
            onSubmit={(e) => {
                e.preventDefault();
                void onSave({ name: name.trim(), days: whole(days) ?? Number.NaN, price: whole(price) ?? Number.NaN, is_active: active, reason: reason.trim() })
                    .then((ok) => { if (ok) { setReason(''); if (!plan) { setName(''); setDays(''); setPrice(''); } } });
            }}
        >
            <TextInput label="Nom" hint="Vu par les organisateurs, par exemple « Week-end »." value={name} maxLength={40} onChange={(e) => setName(e.target.value)} required />
            <div className="grid grid-cols-2 gap-3">
                <TextInput label="Durée (jours, 1 à 30)" inputMode="numeric" value={days} onChange={(e) => setDays(e.target.value)} required />
                <TextInput label="Prix (F CFA)" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
            <Switch label="Proposé aux organisateurs" checked={active} onChange={setActive} />
            <TextInput label="Motif" value={reason} onChange={(e) => setReason(e.target.value)} required />
            <Button type="submit" variant={plan ? 'secondary' : 'primary'} size="sm" isLoading={saving} leftIcon={plan ? undefined : <Plus size={16} aria-hidden="true" />}>{submitLabel}</Button>
        </form>
    );
}

function PlanRow({ plan, saving, onSave, onRemove }: {
    plan: Plan;
    saving: boolean;
    onSave: (input: PlanInput) => Promise<boolean>;
    onRemove: (reason: string) => Promise<boolean>;
}) {
    const [removing, setRemoving] = useState(false);
    const [removeReason, setRemoveReason] = useState('');
    return (
        <li className="space-y-3 rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center gap-2">
                <h3 className="break-words text-base font-bold text-foreground-strong">{plan.name}</h3>
                <Badge variant={plan.is_active ? 'success' : 'neutral'} size="sm">{plan.is_active ? 'Proposé' : 'Masqué'}</Badge>
            </div>
            <p className="text-2xl font-extrabold tabular-nums text-foreground-strong">{formatFcfa(plan.price)}</p>
            <p className="text-sm text-muted-foreground">{daysLabel(plan.days)}</p>
            <PlanForm plan={plan} saving={saving} submitLabel="Enregistrer" onSave={onSave} />
            <Button variant="ghost" size="sm" leftIcon={<Trash2 size={16} aria-hidden="true" />} onClick={() => setRemoving(true)}>Retirer ce forfait</Button>
            <ConfirmDialog
                isOpen={removing}
                onClose={() => { if (!saving) { setRemoving(false); setRemoveReason(''); } }}
                onConfirm={() => void onRemove(removeReason.trim()).then((ok) => { if (ok) { setRemoving(false); setRemoveReason(''); } })}
                title={`Retirer « ${plan.name} » ?`}
                message="Il ne sera plus proposé. Les mises en avant déjà payées gardent leur durée et leur prix."
                confirmLabel="Retirer"
                variant="danger"
                isLoading={saving}
                confirmDisabled={removeReason.trim().length < 3}
            >
                <Textarea label="Motif" hint="Noté au journal (3 caractères au moins)." value={removeReason} onChange={(e) => setRemoveReason(e.target.value)} rows={2} required />
            </ConfirmDialog>
        </li>
    );
}

export default function AdminPromotionPage() {
    const toast = useToast();
    const { run, dialog: identityDialog } = useIdentityConfirm();
    const [data, setData] = useState<Overview | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    /** Action en cours : seul le bouton touché tourne, les autres attendent (règle 1). */
    const [savingKey, setSavingKey] = useState<string | null>(null);
    const saving = savingKey !== null;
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

    const write = async (label: string, action: () => Promise<unknown>, key: string = label): Promise<boolean> => {
        setSavingKey(key);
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
            setSavingKey(null);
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
            <PageHeader title="Mise en avant" description="Forfaits, emplacements payants, mises en avant offertes ou prolongées, et planning." />
            {identityDialog}

            {loadError && !data ? (
                <ErrorState title="Mise en avant indisponible" description={loadError} onRetry={() => void load()} isRetrying={loading} />
            ) : loading && !data ? (
                <div className="space-y-3" role="status" aria-busy="true"><span className="sr-only">Chargement…</span><Skeleton className="h-48 rounded-xl" /><Skeleton className="h-40 rounded-xl" /></div>
            ) : data ? (
                <>
                    <section aria-labelledby="adm-durees" className="space-y-3">
                        <h2 id="adm-durees" className="text-lg font-bold text-foreground-strong">Forfaits</h2>
                        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {data.plans.map((p) => (
                                <PlanRow
                                    key={`${p.id}-${p.name}-${p.days}-${p.price}-${String(p.is_active)}`}
                                    plan={p}
                                    saving={savingKey === p.id}
                                    onSave={(input) => write('Forfait enregistré.', () => sendJson('/api/admin/mise-en-avant/forfait', 'POST', { plan_id: p.id, ...input }), p.id)}
                                    onRemove={(reason) => write('Forfait retiré.', () => sendJson('/api/admin/mise-en-avant/forfait/retirer', 'POST', { plan_id: p.id, reason }), p.id)}
                                />
                            ))}
                            {data.plans.length < MAX_PLANS && (
                                <li className="space-y-3 rounded-xl border border-dashed border-border bg-card p-5">
                                    <h3 className="text-base font-bold text-foreground-strong">Ajouter un forfait</h3>
                                    <PlanForm plan={null} saving={savingKey === 'Forfait ajouté.'} submitLabel="Ajouter" onSave={(input) => write('Forfait ajouté.', () => sendJson('/api/admin/mise-en-avant/forfait', 'POST', input))} />
                                </li>
                            )}
                        </ul>
                        <p className="text-sm text-muted-foreground">
                            Six forfaits au plus, au moins un proposé. Un changement de nom, de durée ou de prix ne touche jamais une mise en
                            avant déjà payée : sa durée et son prix sont figés.
                        </p>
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
                            <Button type="submit" variant="primary" isLoading={savingKey === 'Nombre d’emplacements enregistré.'} disabled={saving}>Enregistrer</Button>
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
                                <div className="md:col-span-3"><Button type="submit" variant="primary" leftIcon={<Gift size={16} aria-hidden="true" />} isLoading={savingKey === 'Mise en avant offerte enregistrée.'} disabled={saving}>Offrir</Button></div>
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
                                    <div className="md:col-span-3"><Button type="submit" variant="secondary" leftIcon={<CalendarPlus size={16} aria-hidden="true" />} isLoading={savingKey === 'Prolongation enregistrée.'} disabled={saving}>Prolonger</Button></div>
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
                                        {adminActionDetail(a.kind, a.before, a.after, formatDate) && <p className="break-words text-foreground">{adminActionDetail(a.kind, a.before, a.after, formatDate)}</p>}
                                        <p className="text-muted-foreground">Motif : {a.reason}</p>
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
