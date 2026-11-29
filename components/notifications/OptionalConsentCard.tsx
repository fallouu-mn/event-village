'use client';

import React, { useCallback, useEffect, useId, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { Switch } from '@/components/ui/Switch';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';

/**
 * Lot « Légal B » (G16, G17, Q19) — accord pour les avis facultatifs, en tête des préférences de notification.
 * Sans accord, les rappels, les nouveautés et le « Merci du lendemain » ne partent pas (les messages indispensables
 * partent toujours). Activer règle d'un coup tous les sujets facultatifs sur tous les canaux ; chaque sujet reste
 * ensuite réglable un par un plus bas. GET et PUT /api/notifications/consent ; `onChanged` relit les préférences.
 */
export function OptionalConsentCard({ onChanged }: { onChanged?: () => void }) {
    const headingId = useId();
    const toast = useToast();
    const [accepted, setAccepted] = useState<boolean | null>(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () => {
        try {
            const res = await fetch('/api/notifications/consent', { cache: 'no-store', credentials: 'same-origin' });
            const body = (await res.json().catch(() => null)) as { accepted?: unknown; error?: unknown } | null;
            if (!res.ok || typeof body?.accepted !== 'boolean') {
                setError(typeof body?.error === 'string' ? body.error : 'Réglage momentanément indisponible.');
                return;
            }
            setError(null);
            setAccepted(body.accepted);
        } catch {
            setError('Connexion impossible. Vérifiez votre réseau, puis rechargez la page.');
        }
    }, []);

    useEffect(() => { void load(); }, [load]);

    const change = async (next: boolean) => {
        setSaving(true);
        setAccepted(next);
        try {
            const res = await fetch('/api/notifications/consent', {
                method: 'PUT', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ accept: next }),
            });
            if (!res.ok) throw new Error(String(res.status));
            toast.success(next ? 'Avis facultatifs activés.' : 'Avis facultatifs coupés.');
            onChanged?.();
        } catch {
            setAccepted(!next);
            toast.error('Réglage non enregistré. Réessayez dans un instant.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <section aria-labelledby={headingId} className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-5" data-testid="avis-facultatifs">
            <h2 id={headingId} className="flex items-center gap-2 text-base font-semibold text-foreground-strong">
                <Megaphone size={18} aria-hidden="true" />
                Avis facultatifs
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
                Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre
                accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours.
                Chaque SMS facultatif contient un lien « STOP » pour revenir ici.
            </p>
            {error ? (
                <StatusBanner tone="warning" title="Réglage indisponible">{error}</StatusBanner>
            ) : (
                <Switch
                    label="Recevoir les rappels et nouveautés facultatifs"
                    checked={accepted === true}
                    onChange={(next) => void change(next)}
                    disabled={accepted === null || saving}
                />
            )}
        </section>
    );
}
