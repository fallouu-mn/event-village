'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BellOff, BellRing, CircleAlert } from 'lucide-react';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { LinkButton } from '@/components/ui/LinkButton';
import { Skeleton } from '@/components/ui/Skeleton';

/**
 * Lot 13f-1 — page /d/<code> : arrêt à l'ouverture, une phrase, « Revenir en arrière » (et « Arrêter de nouveau »). Aucune
 * donnée personnelle : le nom de l'émetteur seulement.
 */

interface StopResult { scope: string; name: string; stopped: boolean; changed: boolean }

function what(r: StopResult): string {
    return r.scope === 'PARTNER' ? `les messages de ${r.name}` : 'les nouveautés d’Event Village';
}

export function StopCampaignClient({ code }: { code: string | null }) {
    const [result, setResult] = useState<StopResult | null>(null);
    const [error, setError] = useState<string | null>(code ? null : 'Ce lien n’est pas valable.');
    const [busy, setBusy] = useState(false);
    const started = useRef(false);

    const send = useCallback(async (action: 'STOP' | 'UNDO') => {
        if (!code) return;
        setBusy(true);
        try {
            const r = await sendJson<StopResult>(`/api/d/${code}`, 'POST', { action });
            setResult(r);
            setError(null);
        } catch (err) {
            setError(errorMessage(err, 'Le changement n’a pas pu être enregistré. Réessayez dans un instant.'));
        } finally {
            setBusy(false);
        }
    }, [code]);

    useEffect(() => {
        if (started.current || !code) return;
        started.current = true;
        void send('STOP');
    }, [code, send]);

    if (error && !result) {
        return (
            <Card className="space-y-4 p-6 text-center">
                <CircleAlert className="mx-auto h-10 w-10 text-danger-text" aria-hidden="true" />
                {/* Annonce dans un conteneur : un rôle posé sur le titre lui retirerait son rôle de titre */}
                <div role="alert"><h1 className="text-xl font-bold text-foreground-strong">{error}</h1></div>
                <p className="text-base text-muted-foreground">Vous pouvez aussi choisir les messages que vous recevez depuis votre profil.</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {code && <Button variant="secondary" onClick={() => void send('STOP')} isLoading={busy}>Réessayer</Button>}
                    <LinkButton href="/profile/notifications" variant="ghost">Mes réglages d’avis</LinkButton>
                </div>
            </Card>
        );
    }
    if (!result) {
        return (
            <div className="space-y-3" role="status" aria-busy="true">
                <span className="sr-only">Enregistrement de votre choix…</span>
                <Skeleton className="h-40 rounded-xl" />
            </div>
        );
    }
    return (
        <Card className="space-y-4 p-6 text-center">
            {result.stopped
                ? <BellOff className="mx-auto h-10 w-10 text-primary-text" aria-hidden="true" />
                : <BellRing className="mx-auto h-10 w-10 text-primary-text" aria-hidden="true" />}
            <div role="status" aria-live="polite">
                <h1 className="text-xl font-bold text-foreground-strong">
                    {result.stopped ? `C’est fait : vous ne recevrez plus ${what(result)}.` : `C’est noté : vous recevez de nouveau ${what(result)}.`}
                </h1>
            </div>
            <p className="text-base text-muted-foreground">Les messages liés à vos billets, à vos paiements et à la sécurité de votre compte continuent d’arriver.</p>
            {error && <p className="text-sm font-semibold text-danger-text" role="alert">{error}</p>}
            <div className="flex flex-wrap justify-center gap-2">
                {result.stopped
                    ? <Button variant="secondary" onClick={() => void send('UNDO')} isLoading={busy}>Revenir en arrière</Button>
                    : <Button variant="secondary" onClick={() => void send('STOP')} isLoading={busy}>Arrêter de nouveau</Button>}
                <LinkButton href="/" variant="ghost">Aller à l’accueil</LinkButton>
            </div>
        </Card>
    );
}
