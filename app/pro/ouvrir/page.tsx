'use client';

import React, { useState } from 'react';
import { Check, CheckCircle2, Clock, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TextInput, Textarea } from '@/components/ui/Field';
import { LinkButton } from '@/components/ui/LinkButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { cn } from '@/components/ui/cn';
import { useAuth } from '@/components/providers/AuthProvider';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { PartnerActivityTypes } from '@/lib/validations/auth';
import { orderedPartnerActivities, partnerActivityLabel } from '@/lib/partner/activity-labels';
import { useFeatureFlags } from '@/lib/features/client';

/**
 * Lot 13e (A.1, A.2) — « Ouvrir mon espace professionnel » depuis un compte client : un seul compte, le même numéro et
 * la même connexion. Même dossier que l'inscription d'un partenaire (activités, nom public, ville, présentation, e-mail
 * professionnel, pièce d'identité, document d'activité, conditions, 18 ans ou plus) ; la fiche est créée en attente de
 * validation (POST /api/account/activite). Les pièces sont déposées par POST /api/partner/documents/upload.
 */
const ACCEPTED_DOCS = 'application/pdf,image/jpeg,image/png,image/webp';
type DocType = 'id_card' | 'business_doc';

async function uploadDocument(file: File, docType: DocType): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('docType', docType);
    const res = await fetch('/api/partner/documents/upload', { method: 'POST', body: formData });
    const body = (await res.json().catch(() => ({}))) as { uploadToken?: unknown; error?: unknown };
    if (!res.ok || typeof body.uploadToken !== 'string') {
        const what = docType === 'id_card' ? 'la pièce d’identité' : 'le document d’activité';
        throw new Error(typeof body.error === 'string' ? body.error : `Dépôt de ${what} impossible. Réessayez.`);
    }
    return body.uploadToken;
}

function FileField({ id, label, hint, file, onFile }: { id: string; label: string; hint: string; file: File | null; onFile: (f: File | null) => void }) {
    return (
        <div className="space-y-1.5">
            <label htmlFor={id} className="block text-sm font-semibold text-foreground-strong">
                {label}
                <span className="ml-0.5 text-danger-text" aria-hidden="true">*</span>
                <span className="sr-only"> (obligatoire)</span>
            </label>
            <p id={`${id}-aide`} className="text-sm text-muted-foreground">{hint}</p>
            <input
                id={id}
                type="file"
                accept={ACCEPTED_DOCS}
                aria-describedby={`${id}-aide`}
                onChange={(e) => onFile(e.target.files?.[0] ?? null)}
                className="block w-full text-sm text-foreground-strong file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-xl file:border-0 file:bg-primary file:px-4 file:text-sm file:font-semibold file:text-primary-foreground"
            />
            {file && (
                <p className="flex items-center gap-1.5 text-sm font-medium text-success-text">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span className="break-all">{`Fichier choisi : ${file.name}`}</span>
                </p>
            )}
        </div>
    );
}

export default function OpenProSpacePage() {
    const { partner, profile, refreshProfile } = useAuth();
    const flags = useFeatureFlags();
    const [activities, setActivities] = useState<string[]>([]);
    const [form, setForm] = useState({ commercialName: '', companyName: '', city: '', neighborhood: '', description: '', email: profile?.email ?? '' });
    const [idCard, setIdCard] = useState<File | null>(null);
    const [businessDoc, setBusinessDoc] = useState<File | null>(null);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [adult, setAdult] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [done, setDone] = useState(false);

    const set = (k: keyof typeof form, v: string): void => setForm((f) => ({ ...f, [k]: v }));
    const toggle = (a: string): void => setActivities((list) => (list.includes(a) ? list.filter((x) => x !== a) : [...list, a]));

    if (partner && !done) {
        return (
            <div className="space-y-6">
                <PageHeader title="Votre espace professionnel est ouvert" description="Ajoutez une activité depuis votre profil partenaire : tout reste sur le même compte." />
                <div className="flex flex-wrap gap-3">
                    <LinkButton href="/partner/profile#activites">Ajouter une activité</LinkButton>
                    <LinkButton href="/partner/dashboard" variant="secondary">Mon tableau de bord</LinkButton>
                </div>
            </div>
        );
    }

    if (done) {
        return (
            <section aria-labelledby="ouvert-titre" className="mx-auto max-w-xl space-y-5 rounded-xl border border-border bg-card p-6 text-center sm:p-8" role="status">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-warning-soft text-warning-text" aria-hidden="true">
                    <Clock size={32} />
                </span>
                <Badge variant="warning">En attente de validation</Badge>
                <h1 id="ouvert-titre" className="text-2xl font-bold text-foreground-strong">Dossier reçu</h1>
                <p className="text-base leading-relaxed text-muted-foreground">
                    Notre équipe examine votre dossier. Vous gardez votre compte : vos billets et votre portefeuille ne changent pas. Préparez déjà votre espace professionnel.
                </p>
                <LinkButton href="/partner/dashboard">Ouvrir mon espace professionnel</LinkButton>
            </section>
        );
    }

    const submit = async (e: React.FormEvent): Promise<void> => {
        e.preventDefault();
        if (busy) return;
        setError(null);
        if (activities.length === 0) { setError('Choisissez au moins une activité.'); return; }
        if (!idCard || !businessDoc) { setError('Ajoutez votre pièce d’identité et le document de votre activité.'); return; }
        if (!acceptTerms || !adult) { setError('Acceptez les conditions et confirmez avoir 18 ans ou plus.'); return; }
        setBusy(true);
        try {
            const [idCardUploadToken, businessDocUploadToken] = [await uploadDocument(idCard, 'id_card'), await uploadDocument(businessDoc, 'business_doc')];
            await sendJson('/api/account/activite', 'POST', {
                activities,
                commercialName: form.commercialName,
                companyName: form.companyName.trim() || undefined,
                city: form.city,
                neighborhood: form.neighborhood.trim() || undefined,
                description: form.description,
                email: form.email,
                idCardUploadToken,
                businessDocUploadToken,
                acceptTerms: true,
                adult: true,
            });
            setDone(true);
            await refreshProfile();
        } catch (err) {
            setError(errorMessage(err, 'L’ouverture n’a pas abouti. Réessayez.'));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="mx-auto max-w-2xl space-y-6">
            <PageHeader
                title="Ouvrir mon espace professionnel"
                description="Vendez des billets, louez une salle ou recevez des réservations, avec le compte que vous utilisez déjà."
            />
            <form onSubmit={(e) => void submit(e)} className="space-y-6" noValidate>
                <fieldset className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-6">
                    <legend className="px-1 text-lg font-semibold text-foreground-strong">Vos activités</legend>
                    <p className="text-sm text-muted-foreground">Touchez chaque activité que vous exercez. Vous pourrez en ajouter plus tard.</p>
                    <div className="flex flex-wrap gap-2">
                        {orderedPartnerActivities([...PartnerActivityTypes], flags).map((a) => {
                            const on = activities.includes(a);
                            return (
                                <button
                                    key={a}
                                    type="button"
                                    aria-pressed={on}
                                    onClick={() => toggle(a)}
                                    className={cn(
                                        'ev-press inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                        on ? 'border-primary bg-primary-soft text-primary-text' : 'border-border bg-card text-foreground hover:bg-muted',
                                    )}
                                >
                                    {on && <Check size={16} aria-hidden="true" />}
                                    {partnerActivityLabel(a)}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>

                <fieldset className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
                    <legend className="px-1 text-lg font-semibold text-foreground-strong">Votre structure</legend>
                    <TextInput label="Nom commercial" hint="Le nom que voit le public." required maxLength={150} value={form.commercialName} onChange={(e) => set('commercialName', e.target.value)} />
                    <TextInput label="Raison sociale" hint="Facultatif." maxLength={150} value={form.companyName} onChange={(e) => set('companyName', e.target.value)} />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <TextInput label="Ville" required maxLength={80} autoComplete="address-level2" value={form.city} onChange={(e) => set('city', e.target.value)} />
                        <TextInput label="Quartier" hint="Facultatif." maxLength={80} value={form.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} />
                    </div>
                    <Textarea label="Présentation" required rows={4} maxLength={2000} hint="Une ou deux phrases sur ce que vous proposez." value={form.description} onChange={(e) => set('description', e.target.value)} />
                    <TextInput label="E-mail professionnel" required type="email" autoComplete="email" maxLength={160} value={form.email} onChange={(e) => set('email', e.target.value)} />
                </fieldset>

                <fieldset className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
                    <legend className="px-1 text-lg font-semibold text-foreground-strong">Vos pièces</legend>
                    <FileField id="ouvrir-cni" label="Pièce d’identité du gérant" hint="CNI ou passeport. PDF, JPEG, PNG ou WebP." file={idCard} onFile={setIdCard} />
                    <FileField id="ouvrir-doc" label="Document de votre activité" hint="RCCM, NINEA ou autre justificatif. PDF, JPEG, PNG ou WebP." file={businessDoc} onFile={setBusinessDoc} />
                </fieldset>

                <div className="space-y-3">
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 text-base text-foreground">
                        <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary" />
                        <span>
                            {'J’accepte les '}
                            <a href="/conditions" target="_blank" rel="noopener" className="font-semibold text-primary-text underline underline-offset-4">conditions générales</a>
                            {' d’Event Village pour les professionnels.'}
                        </span>
                    </label>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 text-base text-foreground">
                        <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary" />
                        <span>Le gérant a 18 ans ou plus.</span>
                    </label>
                </div>

                {error && <p role="alert" className="rounded-xl border border-danger-border bg-danger-soft p-3 text-sm font-medium text-danger-text">{error}</p>}

                <Button type="submit" size="lg" fullWidth isLoading={busy} leftIcon={<Upload size={18} aria-hidden="true" />}>
                    Envoyer mon dossier
                </Button>
            </form>
        </div>
    );
}
