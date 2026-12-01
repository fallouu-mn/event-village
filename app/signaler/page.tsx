'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Flag } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Field';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { cn } from '@/components/ui/cn';
import { REPORT_REASONS, REPORT_REASON_LABEL, REPORT_TARGETS, REPORT_TARGET_LABEL, type ReportReason, type ReportTarget } from '@/lib/legal/reports';

/**
 * Lot « Légal A » (G28 ; loi n° 2008-08, art. 3-5) — signaler une fiche : motif en puces, quelques mots, envoi. Page
 * réservée aux comptes connectés (le middleware renvoie vers la connexion puis ramène ici) ; accusé de réception affiché
 * et envoyé dans la cloche. Ouverte depuis le lien « Signaler » des fiches (événement, salle, établissement, plat).
 */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function ReportForm() {
    const params = useSearchParams();
    const type = (params.get('type') ?? '').toUpperCase() as ReportTarget;
    const id = params.get('id') ?? '';
    const valid = (REPORT_TARGETS as readonly string[]).includes(type) && UUID.test(id);
    const [reason, setReason] = useState<ReportReason | null>(null);
    const [details, setDetails] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [sent, setSent] = useState<'NEW' | 'DUPLICATE' | null>(null);

    if (!valid) {
        return (
            <StatusBanner tone="warning" title="Page à signaler introuvable">
                Ouvrez la fiche concernée et utilisez son lien « Signaler ». Vous pouvez aussi écrire au support depuis la page{' '}
                <Link href="/aide" className="font-semibold underline underline-offset-4">Aide et contact</Link>.
            </StatusBanner>
        );
    }
    if (sent) {
        return (
            <div className="space-y-4 rounded-3xl border border-border bg-card p-6 text-center">
                <CheckCircle2 size={40} aria-hidden="true" className="mx-auto text-success-text" />
                <h2 className="text-lg font-bold text-foreground-strong">{sent === 'NEW' ? 'Merci, votre signalement est envoyé' : 'Vous avez déjà signalé cette page'}</h2>
                <p className="text-[15px] leading-relaxed text-foreground">
                    L’équipe Event Village le regarde et retire rapidement un contenu manifestement illégal. Un accusé de réception est
                    dans vos notifications.
                </p>
                <Link href="/" className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-border px-4 text-sm font-semibold text-foreground-strong hover:border-primary-text">
                    Retour à l’accueil
                </Link>
            </div>
        );
    }
    const needDetails = reason === 'OTHER';
    return (
        <form
            className="space-y-5 rounded-3xl border border-border bg-card p-5 sm:p-6"
            onSubmit={async (e) => {
                e.preventDefault();
                if (!reason) { setError('Choisissez un motif.'); return; }
                if (needDetails && details.trim().length < 10) { setError('Décrivez le problème en quelques mots (10 caractères au moins).'); return; }
                setBusy(true);
                setError(null);
                try {
                    const r = await sendJson<{ duplicate?: boolean }>('/api/reports', 'POST', { targetType: type, targetId: id, reason, details: details.trim() || undefined });
                    setSent(r.duplicate ? 'DUPLICATE' : 'NEW');
                } catch (err) {
                    setError(errorMessage(err, 'Signalement non envoyé. Réessayez dans un instant.'));
                } finally {
                    setBusy(false);
                }
            }}
        >
            <p className="text-sm text-muted-foreground">Vous signalez : <strong className="text-foreground-strong">{REPORT_TARGET_LABEL[type].toLowerCase()}</strong>.</p>
            <fieldset className="space-y-2">
                <legend className="text-sm font-semibold text-foreground-strong">Quel est le problème ?</legend>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Motif du signalement">
                    {REPORT_REASONS.map((r) => (
                        <button
                            key={r}
                            type="button"
                            role="radio"
                            aria-checked={reason === r}
                            onClick={() => setReason(r)}
                            className={cn(
                                'min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                reason === r ? 'border-primary-text bg-primary-soft text-primary-text' : 'border-border text-foreground hover:border-primary-text',
                            )}
                        >
                            {REPORT_REASON_LABEL[r]}
                        </button>
                    ))}
                </div>
            </fieldset>
            <Textarea
                label={needDetails ? 'Expliquez en quelques mots' : 'Quelques mots (facultatif)'}
                hint="Sans votre numéro ni celui d’une autre personne. 1 000 caractères au plus."
                value={details}
                maxLength={1000}
                rows={4}
                onChange={(e) => setDetails(e.target.value)}
            />
            {error && <StatusBanner tone="danger" title="Signalement non envoyé">{error}</StatusBanner>}
            <Button type="submit" isLoading={busy} leftIcon={<Flag size={16} aria-hidden="true" />}>Envoyer le signalement</Button>
        </form>
    );
}

export default function SignalerPage() {
    return (
        <div className="mx-auto w-full max-w-xl space-y-6 py-4 sm:py-8">
            <PageHeader title="Signaler un contenu" description="Une fiche vous semble fausse, illégale ou choquante ? Dites-le-nous." />
            <Suspense fallback={null}>
                <ReportForm />
            </Suspense>
        </div>
    );
}
