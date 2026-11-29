'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, FileText, History, Save, ShieldAlert } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { TextInput, Textarea } from '@/components/ui/Field';
import { Switch } from '@/components/ui/Switch';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';
import { errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { formatDateTime } from '@/lib/format';
import { LEGAL_SECTIONS, type LegalField } from '@/lib/legal/settings';

/**
 * Lot « Légal A » — informations légales et textes légaux (décisions Q1, Q2, Q5, Q16, Q20 du 29/11).
 * Lecture : permission « Réglages » (settings.read). Écriture : super-administrateur seul (la base vérifie).
 * La mise en ligne est refusée tant que l'identité de l'exploitant n'est pas complète et que les textes ne sont pas
 * validés par le juriste (docs/deploiement-projet-neuf.md, « Garde de mise en ligne »).
 */

type Kind = 'CONDITIONS' | 'CONFIDENTIALITE' | 'MENTIONS';
interface Doc { kind: Kind; version: string; published_at: string; notes: string | null; current: boolean; content?: string }
interface Reply {
    settings: Array<{ key: string; value: string; updated_at: string }>;
    history: Array<{ key: string; old_value: string | null; new_value: string; author: string; changed_at: string }>;
    documents: Doc[];
    launch: { ok: boolean; missing: string[] } | null;
    superadmin: boolean;
}

const KIND_LABEL: Record<Kind, { label: string; path: string }> = {
    CONDITIONS: { label: 'Conditions générales', path: '/conditions' },
    CONFIDENTIALITE: { label: 'Politique de confidentialité', path: '/confidentialite' },
    MENTIONS: { label: 'Mentions légales', path: '/mentions-legales' },
};

const LABEL_OF = new Map(LEGAL_SECTIONS.flatMap((s) => s.fields.map((f) => [f.key, f.label] as const)));

function nextVersion(v: string): string {
    const [a, b] = v.split('.').map((x) => Number(x));
    return `${a}.${(b ?? 0) + 1}`;
}

function FieldRow({ field, value, editable, onSave }: { field: LegalField; value: string; editable: boolean; onSave: (key: string, value: string) => Promise<void> }) {
    const [draft, setDraft] = useState(value);
    const [busy, setBusy] = useState(false);
    useEffect(() => { setDraft(value); }, [value]);
    if (field.kind === 'boolean') {
        return (
            <Switch
                label={field.label}
                description={field.help}
                checked={value === 'true'}
                loading={busy}
                disabled={!editable}
                onChange={async (next) => { setBusy(true); try { await onSave(field.key, next ? 'true' : 'false'); } finally { setBusy(false); } }}
            />
        );
    }
    const dirty = draft.trim() !== value.trim();
    return (
        <div className="flex items-end gap-2">
            <TextInput
                label={field.label}
                hint={field.help}
                required={field.required}
                fieldClassName="min-w-0 flex-1"
                value={draft}
                disabled={!editable || busy}
                inputMode={field.kind === 'rate' ? 'decimal' : undefined}
                type={field.kind === 'email' ? 'email' : 'text'}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={field.required ? 'Obligatoire pour la mise en ligne' : '[à compléter]'}
            />
            {editable && (
                <Button
                    variant="secondary"
                    leftIcon={<Save size={16} aria-hidden="true" />}
                    disabled={!dirty || busy}
                    isLoading={busy}
                    onClick={async () => { setBusy(true); try { await onSave(field.key, draft); } finally { setBusy(false); } }}
                >
                    Enregistrer
                </Button>
            )}
        </div>
    );
}

function PublishForm({ doc, onDone }: { doc: Doc; onDone: () => void }) {
    const toast = useToast();
    const [version, setVersion] = useState(nextVersion(doc.version));
    const [content, setContent] = useState(doc.content ?? '');
    const [notes, setNotes] = useState('');
    const [busy, setBusy] = useState(false);
    return (
        <form
            className="space-y-3"
            onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                    await sendJson('/api/admin/legal', 'POST', { kind: doc.kind, version, content, notes: notes || undefined });
                    toast.success(`Version ${version} publiée : elle est en vigueur.`);
                    onDone();
                } catch (err) {
                    toast.error(errorMessage(err, 'Texte non publié.'));
                } finally {
                    setBusy(false);
                }
            }}
        >
            <div className="grid gap-3 sm:grid-cols-[10rem_minmax(0,1fr)]">
                <TextInput label="Nouvelle version" hint="Plus grande que la version en vigueur." value={version} onChange={(e) => setVersion(e.target.value)} />
                <TextInput label="Ce qui change" hint="Affiché dans la liste des versions." value={notes} maxLength={1000} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <Textarea label="Texte complet" hint="Champs entre {{ }} remplis par les informations légales ; blocs « si » gardés tels quels." value={content} rows={14} className="font-mono text-sm" onChange={(e) => setContent(e.target.value)} />
            <StatusBanner tone="warning" title="Une version publiée ne se modifie plus">
                Elle s’applique tout de suite : les clients l’acceptent à leur paiement suivant. Faites-la relire par le juriste avant.
            </StatusBanner>
            <Button type="submit" isLoading={busy} disabled={content.trim().length < 200}>Publier la version {version}</Button>
        </form>
    );
}

export default function InformationsLegalesPage() {
    const toast = useToast();
    const [data, setData] = useState<Reply | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [publishing, setPublishing] = useState<Kind | null>(null);

    const load = useCallback(async () => {
        try {
            setData(await fetchJson<Reply>('/api/admin/legal'));
            setError(null);
        } catch (err) {
            setError(errorMessage(err, 'Informations légales indisponibles.'));
        }
    }, []);
    useEffect(() => { void load(); }, [load]);

    const save = useCallback(async (key: string, value: string) => {
        try {
            await fetchJson('/api/admin/legal', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, value }) });
            toast.success('Enregistré.');
            await load();
        } catch (err) {
            toast.error(errorMessage(err, 'Réglage non enregistré.'));
        }
    }, [load, toast]);

    if (error) return <ErrorState title="Informations légales indisponibles" description={error} onRetry={() => void load()} />;
    if (!data) return <div className="space-y-4"><Skeleton className="h-10 w-2/3" /><Skeleton className="h-64 w-full" /></div>;

    const values = new Map(data.settings.map((s) => [s.key, s.value]));
    const currentDocs = data.documents.filter((d) => d.current);

    return (
        <div className="mx-auto w-full max-w-4xl space-y-6">
            <PageHeader title="Informations légales" description="Identité de l’exploitant, hébergement, TVA et textes légaux lus par les pages légales et les reçus." />

            {data.launch?.ok ? (
                <StatusBanner tone="success" title="Prêt pour la mise en ligne" icon={<CheckCircle2 size={18} aria-hidden="true" />}>
                    L’identité de l’exploitant est complète et les textes sont validés par le juriste.
                </StatusBanner>
            ) : (
                <StatusBanner tone="warning" title="Mise en ligne refusée tant qu’il manque :" icon={<ShieldAlert size={18} aria-hidden="true" />}>
                    {(data.launch?.missing ?? []).join(', ')}.
                </StatusBanner>
            )}
            {!data.superadmin && (
                <StatusBanner tone="info" title="Lecture seule">Seul le super-administrateur modifie ces informations et publie les textes.</StatusBanner>
            )}

            {LEGAL_SECTIONS.map((section) => (
                <section key={section.title} className="space-y-4 rounded-3xl border border-border bg-card p-5 sm:p-6">
                    <h2 className="text-lg font-bold text-foreground-strong">{section.title}</h2>
                    <div className="space-y-4">
                        {section.fields.map((f) => (
                            <FieldRow key={f.key} field={f} value={values.get(f.key) ?? ''} editable={data.superadmin} onSave={save} />
                        ))}
                    </div>
                </section>
            ))}

            <section className="space-y-4 rounded-3xl border border-border bg-card p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-foreground-strong"><FileText size={18} aria-hidden="true" />Textes légaux</h2>
                <ul className="space-y-3">
                    {currentDocs.map((d) => (
                        <li key={d.kind} className="space-y-3 rounded-2xl border border-border p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <p className="font-semibold text-foreground-strong">{KIND_LABEL[d.kind].label}</p>
                                    <p className="text-sm text-muted-foreground">Version {d.version} en vigueur depuis le {formatDateTime(d.published_at)}</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <Link href={KIND_LABEL[d.kind].path} className="inline-flex min-h-11 items-center rounded-2xl border border-border px-3 text-sm font-semibold text-foreground-strong hover:border-primary-text">Voir la page</Link>
                                    {data.superadmin && (
                                        <Button variant="secondary" onClick={() => setPublishing(publishing === d.kind ? null : d.kind)}>
                                            {publishing === d.kind ? 'Fermer' : 'Publier une nouvelle version'}
                                        </Button>
                                    )}
                                </div>
                            </div>
                            {publishing === d.kind && <PublishForm doc={d} onDone={() => { setPublishing(null); void load(); }} />}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="space-y-3 rounded-3xl border border-border bg-card p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-foreground-strong"><History size={18} aria-hidden="true" />Derniers changements</h2>
                {data.history.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Aucun changement pour le moment.</p>
                ) : (
                    <ul className="divide-y divide-border text-sm">
                        {data.history.map((h, i) => (
                            <li key={i} className="flex flex-col gap-1 py-2 sm:flex-row sm:justify-between">
                                <span className="text-foreground"><strong className="text-foreground-strong">{LABEL_OF.get(h.key) ?? h.key}</strong> : {h.old_value || '(vide)'} → {h.new_value || '(vide)'}</span>
                                <span className="text-muted-foreground">{h.author}, {formatDateTime(h.changed_at)}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
