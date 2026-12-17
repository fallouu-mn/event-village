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
import { CalendarDays, CalendarPlus, Gift, History, LayoutGrid, Megaphone, Pencil, Plus, Search, Settings2, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ErrorState } from '@/components/ui/EmptyState';
import { TextInput, Textarea } from '@/components/ui/Field';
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
function PlanForm({ plan, saving, submitLabel, onSave, onDone }: {
    plan: Pick<Plan, 'name' | 'days' | 'price' | 'is_active'> | null;
    saving: boolean;
    submitLabel: string;
    onSave: (input: PlanInput) => Promise<boolean>;
    onDone: () => void;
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
                    .then((ok) => { if (ok) onDone(); });
            }}
        >
            <TextInput label="Nom" hint="Vu par les organisateurs, par exemple « Week-end »." value={name} maxLength={40} onChange={(e) => setName(e.target.value)} required />
            <div className="grid grid-cols-2 gap-3">
                <TextInput label="Durée (jours, 1 à 30)" inputMode="numeric" value={days} onChange={(e) => setDays(e.target.value)} required />
                <TextInput label="Prix (F CFA)" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
            <Switch label="Proposé aux organisateurs" checked={active} onChange={setActive} />
            <TextInput label="Motif" value={reason} onChange={(e) => setReason(e.target.value)} required />
            <Button type="submit" variant="primary" size="lg" fullWidth isLoading={saving}>{submitLabel}</Button>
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
    const [editing, setEditing] = useState(false);
    const [removeReason, setRemoveReason] = useState('');
    return (
        <li className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="break-words text-base font-bold text-foreground-strong">{plan.name}</h3>
                    <Badge variant={plan.is_active ? 'success' : 'neutral'} size="sm">{plan.is_active ? 'Proposé' : 'Masqué'}</Badge>
                </div>
                <p className="text-lg font-extrabold tabular-nums text-foreground-strong">{formatFcfa(plan.price)}</p>
                <p className="text-sm text-muted-foreground">{daysLabel(plan.days)}</p>
            </div>
            <MoreMenu
                className="flex-shrink-0"
                label="Gérer"
                about={plan.name}
                size="sm"
                icon={<Settings2 size={16} />}
                actions={[
                    { id: 'modifier', label: 'Modifier ce forfait', icon: <Pencil size={18} />, onSelect: () => setEditing(true) },
                    { id: 'retirer', label: 'Retirer ce forfait', icon: <Trash2 size={18} />, danger: true, onSelect: () => setRemoving(true) },
                ]}
            />
            {editing && (
                <Modal isOpen onClose={() => setEditing(false)} busy={saving} title="Modifier ce forfait" subtitle={plan.name} maxWidth="md">
                    <PlanForm plan={plan} saving={saving} submitLabel="Enregistrer" onSave={onSave} onDone={() => setEditing(false)} />
                </Modal>
            )}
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
    const [adding, setAdding] = useState(false);
    /** Mise en avant à prolonger : sa fenêtre est ouverte. */
    const [extending, setExtending] = useState<Running | null>(null);
    const [extendDays, setExtendDays] = useState('1');
    const [extendReason, setExtendReason] = useState('');

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const o = await fetchJson<Overview>('/api/admin/mise-en-avant');
            setData(o);
            setSlots(String(o.max_slots));
            setGrantStart((s) => s || o.today);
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
        <div className="mx-auto max-w-6xl space-y-4 py-6 pb-24">
            <PageHeader title="Mise en avant" description="Forfaits, emplacements payants, mises en avant offertes ou prolongées, et planning." />
            {identityDialog}

            {loadError && !data ? (
                <ErrorState title="Mise en avant indisponible" description={loadError} onRetry={() => void load()} isRetrying={loading} />
            ) : loading && !data ? (
                <div className="space-y-3" role="status" aria-busy="true"><span className="sr-only">Chargement…</span><Skeleton className="h-48 rounded-xl" /><Skeleton className="h-40 rounded-xl" /></div>
            ) : data ? (
                <>
                    <section aria-labelledby="adm-durees" className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 id="adm-durees" className="text-lg font-bold text-foreground-strong">Forfaits</h2>
                            {data.plans.length < MAX_PLANS && (
                                <Button variant="secondary" size="sm" leftIcon={<Plus size={16} aria-hidden="true" />} onClick={() => setAdding(true)}>Ajouter un forfait</Button>
                            )}
                        </div>
                        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                            {data.plans.map((p) => (
                                <PlanRow
                                    key={`${p.id}-${p.name}-${p.days}-${p.price}-${String(p.is_active)}`}
                                    plan={p}
                                    saving={savingKey === p.id}
                                    onSave={(input) => write('Forfait enregistré.', () => sendJson('/api/admin/mise-en-avant/forfait', 'POST', { plan_id: p.id, ...input }), p.id)}
                                    onRemove={(reason) => write('Forfait retiré.', () => sendJson('/api/admin/mise-en-avant/forfait/retirer', 'POST', { plan_id: p.id, reason }), p.id)}
                                />
                            ))}
                        </ul>
                        <p className="text-sm text-muted-foreground">
                            Six forfaits au plus, au moins un proposé. Un changement de nom, de durée ou de prix ne touche jamais une mise en
                            avant déjà payée : sa durée et son prix sont figés.
                        </p>
                    </section>

                    <FoldSection id="adm-encours" title="En cours et à venir" icon={<Megaphone size={20} />}
                        state={data.running.length === 0 ? 'Aucune' : `${data.running.length} ${data.running.length > 1 ? 'mises en avant' : 'mise en avant'}`}>
                        {data.running.length === 0 ? (
                            <p className="text-sm text-muted-foreground">Aucune mise en avant en cours ni à venir.</p>
                        ) : (
                                <ul className="divide-y divide-border rounded-xl border border-border">
                                    {data.running.map((r) => (
                                        <li key={r.order_id} className="flex flex-wrap items-center justify-between gap-3 p-3 text-sm">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-foreground-strong">{r.event_title}{r.organizer ? ` · ${r.organizer}` : ''}</p>
                                                <p className="text-muted-foreground">
                                                    Du {formatDate(r.start_day)} au {formatDate(r.end_day)}{r.extra_days > 0 ? ` (dont ${r.extra_days} ${r.extra_days > 1 ? 'jours ajoutés' : 'jour ajouté'})` : ''} · événement le {formatDate(r.event_day)}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge variant={r.kind === 'OFFERT' ? 'info' : 'success'} size="sm">{r.kind === 'OFFERT' ? 'Offerte' : <span className="tabular-nums">{formatFcfa(r.amount_paid)}</span>}</Badge>
                                                <Button variant="secondary" size="sm" leftIcon={<CalendarPlus size={16} aria-hidden="true" />} onClick={() => { setExtending(r); setExtendDays('1'); setExtendReason(''); }}>
                                                    Prolonger<span className="sr-only">{` ${r.event_title}`}</span>
                                                </Button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                        )}
                    </FoldSection>

                    <FoldSection id="adm-offrir" title="Offrir une mise en avant" icon={<Gift size={20} />} state="Sans paiement, avec un motif">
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
                                        <Button variant="secondary" size="sm" leftIcon={<Gift size={16} aria-hidden="true" />} onClick={() => { setPicked(f); setGrantReason(''); }}>Offrir<span className="sr-only">{` une mise en avant à ${f.title}`}</span></Button>
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </FoldSection>

                    <FoldSection id="adm-places" title="Emplacements payants" icon={<LayoutGrid size={20} />}
                        state={`${data.max_slots} ${data.max_slots > 1 ? 'sorties' : 'sortie'} au plus le même jour`}>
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
                    </FoldSection>

                    <FoldSection id="adm-planning" title="Planning des 30 prochains jours" icon={<CalendarDays size={20} />}
                        state={`${data.planning.filter((d) => d.items.length >= data.max_slots).length} ${data.planning.filter((d) => d.items.length >= data.max_slots).length > 1 ? 'jours complets' : 'jour complet'}`}>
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
                    </FoldSection>

                    <FoldSection id="adm-journal" title="Journal" icon={<History size={20} />}
                        state={data.actions.length === 0 ? 'Aucun geste' : `${data.actions.length} ${data.actions.length > 1 ? 'derniers gestes' : 'geste'}`}>
                        {data.actions.length === 0 ? (
                            <StatusBanner tone="info" title="Aucun geste pour le moment">Chaque changement apparaîtra ici avec son motif.</StatusBanner>
                        ) : (
                            <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                                {data.actions.map((a) => (
                                    <li key={a.id} className="p-3 text-sm">
                                        <p className="font-semibold text-foreground-strong">{ACTION_TEXT[a.kind] ?? 'Changement'} · {formatDateTime(a.created_at)}</p>
                                        {adminActionDetail(a.kind, a.before, a.after, formatDate) && <p className="break-words text-foreground">{adminActionDetail(a.kind, a.before, a.after, formatDate)}</p>}
                                        <p className="text-muted-foreground">Motif : {a.reason}</p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </FoldSection>

                    {adding && (
                        <Modal isOpen onClose={() => setAdding(false)} busy={saving} title="Ajouter un forfait" maxWidth="md">
                            <PlanForm plan={null} saving={savingKey === 'Forfait ajouté.'} submitLabel="Ajouter" onDone={() => setAdding(false)}
                                onSave={(input) => write('Forfait ajouté.', () => sendJson('/api/admin/mise-en-avant/forfait', 'POST', input))} />
                        </Modal>
                    )}

                    {picked && (
                        <Modal isOpen onClose={() => setPicked(null)} busy={saving} title="Offrir une mise en avant" subtitle={picked.title} maxWidth="md">
                            <form
                                className="space-y-4"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    void write('Mise en avant offerte enregistrée.', () => sendJson('/api/admin/mise-en-avant/offrir', 'POST', { event_id: picked.id, days: whole(grantDays) ?? Number.NaN, start_day: grantStart, reason: grantReason.trim() }))
                                        .then((ok) => { if (ok) { setGrantReason(''); setPicked(null); setFound(null); } });
                                }}
                            >
                                <TextInput label="Durée offerte (jours, 1 à 60)" inputMode="numeric" value={grantDays} onChange={(e) => setGrantDays(e.target.value)} required />
                                <TextInput label="Premier jour" type="date" value={grantStart} min={data.today} onChange={(e) => setGrantStart(e.target.value)} required />
                                <Textarea label="Motif" hint="Noté au journal (3 caractères au moins)." value={grantReason} onChange={(e) => setGrantReason(e.target.value)} rows={2} required />
                                <Button type="submit" variant="primary" size="lg" fullWidth leftIcon={<Gift size={18} aria-hidden="true" />} isLoading={savingKey === 'Mise en avant offerte enregistrée.'} disabled={saving}>Offrir</Button>
                            </form>
                        </Modal>
                    )}

                    {extending && (
                        <Modal isOpen onClose={() => setExtending(null)} busy={saving} title="Prolonger la mise en avant" subtitle={`${extending.event_title}, jusqu’au ${formatDate(extending.end_day)}`} maxWidth="md">
                            <form
                                className="space-y-4"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    void write('Prolongation enregistrée.', () => sendJson('/api/admin/mise-en-avant/prolonger', 'POST', { order_id: extending.order_id, days: whole(extendDays) ?? Number.NaN, reason: extendReason.trim() }))
                                        .then((ok) => { if (ok) { setExtendReason(''); setExtending(null); } });
                                }}
                            >
                                <p className="text-sm text-foreground">Panne d’affichage : prolongez une mise en avant, à la suite, sur des jours libres et sans paiement.</p>
                                <TextInput label="Jours ajoutés (1 à 14)" inputMode="numeric" value={extendDays} onChange={(e) => setExtendDays(e.target.value)} required />
                                <TextInput label="Motif" value={extendReason} onChange={(e) => setExtendReason(e.target.value)} required />
                                <Button type="submit" variant="primary" size="lg" fullWidth leftIcon={<CalendarPlus size={18} aria-hidden="true" />} isLoading={savingKey === 'Prolongation enregistrée.'} disabled={saving}>Prolonger</Button>
                            </form>
                        </Modal>
                    )}
                </>
            ) : null}
        </div>
    );
}
