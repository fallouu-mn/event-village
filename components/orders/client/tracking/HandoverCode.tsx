'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { KeyRound, Maximize2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useAuth } from '@/components/providers/AuthProvider';
import { isRecord, nonEmptyString, readJsonBody, serverErrorMessage } from '@/lib/payments/payment-client';
import { CounterCode } from './CounterCode';

/**
 * Lot 12b (décision 1 du client, 21/11) — code de remise affiché dans la commande, en 4 grandes cases lisibles par le
 * livreur ou le comptoir. Lu par GET /api/orders/<id>/code (client connecté de la commande seulement, réponse jamais
 * mise en cache) et gardé UNIQUEMENT dans l'état de ce composant : jamais dans le stockage du navigateur, l'adresse de la
 * page ni la console. Effacé dès que la commande n'attend plus de remise (`active` faux), au démontage, et quand le
 * compte se déconnecte (useAuth). « Recevoir un nouveau code » : POST /api/orders/<id>/code (SMS), puis relecture.
 * Correctifs après contre-vérification (idée 11) : « Montrer au comptoir » (CounterCode, plein écran, écran gardé allumé,
 * retour automatique) ; ouvert d'emblée quand on arrive par l'avis « commande prête » (`counterOnLoad`, une fois).
 */
export function HandoverCode({ orderId, active, resendsLeft, version, onResent, venueName = null, counterOnLoad = false, forCourier = false }: {
    orderId: string;
    /** La commande attend sa remise et un code a été émis. */
    active: boolean;
    resendsLeft: number;
    /** Change à chaque nouveau code (nombre de nouveaux codes restants servi par la commande) : le code est relu. */
    version: string;
    onResent: () => void;
    venueName?: string | null;
    /** Arrivée par l'avis « commande prête » : le mode comptoir s'ouvre dès que le code est là (une seule fois). */
    counterOnLoad?: boolean;
    /** Livraison : le code se montre au livreur (libellés). */
    forCourier?: boolean;
}) {
    const { isAuthenticated } = useAuth();
    const [code, setCode] = useState<string | null>(null);
    const [locked, setLocked] = useState(false);
    const [problem, setProblem] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [notice, setNotice] = useState<string | null>(null);
    const [counter, setCounter] = useState(false);
    const autoOpened = useRef(false);

    const visible = active && isAuthenticated;

    const load = useCallback(async (signal: AbortSignal) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/code`, { cache: 'no-store', signal });
            const body = await readJsonBody(res, 'commande/code');
            if (signal.aborted) return;
            if (!res.ok || !isRecord(body)) {
                setCode(null);
                setProblem(serverErrorMessage(body) ?? 'Le code n’a pas pu être affiché. Réessayez dans un instant.');
                return;
            }
            const value = nonEmptyString(body.code);
            setCode(value && /^[0-9]{4}$/.test(value) ? value : null);
            setLocked(body.locked === true);
            setProblem(value ? null : 'Le code n’a pas pu être affiché. Réessayez dans un instant.');
        } catch (err) {
            if (signal.aborted) return;
            // Jamais le code dans la console : seulement la nature de l'erreur
            console.error('[commande] code de remise injoignable :', err instanceof Error ? err.name : 'erreur');
            setProblem('Connexion impossible : le code s’affichera dès le retour du réseau.');
        } finally {
            if (!signal.aborted) setLoading(false);
        }
    }, [orderId]);

    useEffect(() => {
        if (!visible) {
            setCode(null);
            setProblem(null);
            setLocked(false);
            return;
        }
        const ctrl = new AbortController();
        void load(ctrl.signal);
        return () => {
            ctrl.abort();
            setCode(null);
        };
    }, [visible, version, load]);

    // Arrivée par l'avis « commande prête » : mode comptoir dès que le code est lu (une fois par visite)
    useEffect(() => {
        if (counterOnLoad && code && !autoOpened.current) {
            autoOpened.current = true;
            setCounter(true);
        }
        if (!code) setCounter(false);
    }, [counterOnLoad, code]);

    const resend = async () => {
        if (sending) return;
        setSending(true);
        setNotice(null);
        try {
            const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/code`, { method: 'POST' });
            const body = await readJsonBody(res, 'commande/nouveau-code');
            if (!res.ok) {
                setProblem(serverErrorMessage(body) ?? 'Nouveau code impossible pour le moment.');
                return;
            }
            setNotice(isRecord(body) ? nonEmptyString(body.message) : null);
            onResent();
        } catch (err) {
            console.error('[commande] nouveau code injoignable :', err instanceof Error ? err.message : String(err));
            setProblem('Connexion impossible : réessayez dans un instant.');
        } finally {
            setSending(false);
        }
    };

    if (!visible) return null;

    return (
        <section aria-labelledby="code-remise-titre" className="rounded-3xl border-2 border-primary bg-card p-5 shadow-sm sm:p-6" data-testid="code-remise">
            <div className="flex items-center gap-2">
                <KeyRound size={20} className="text-primary-text" aria-hidden="true" />
                <h2 id="code-remise-titre" className="text-lg font-bold text-foreground-strong">Votre code de remise</h2>
            </div>
            <p className="mt-1 text-base text-foreground">Montrez ce code à la remise.</p>

            <div className="mt-4 flex justify-center gap-2.5 sm:gap-3" aria-live="polite">
                {code ? (
                    <>
                        <span className="sr-only">{`Code : ${code.split('').join(' ')}`}</span>
                        {code.split('').map((digit, i) => (
                            <span
                                key={i}
                                aria-hidden="true"
                                data-testid="case-code"
                                className="flex h-20 w-16 items-center justify-center rounded-2xl border-2 border-border bg-background text-5xl font-extrabold tabular-nums text-foreground-strong sm:h-24 sm:w-20 sm:text-6xl"
                            >
                                {digit}
                            </span>
                        ))}
                    </>
                ) : loading ? (
                    <>
                        <span className="sr-only" role="status">Affichage du code…</span>
                        {[0, 1, 2, 3].map((i) => <span key={i} aria-hidden="true" className="h-20 w-16 rounded-2xl bg-muted motion-safe:animate-pulse sm:h-24 sm:w-20" />)}
                    </>
                ) : null}
            </div>

            {code && (
                <div className="mt-4 flex justify-center">
                    <Button variant="primary" size="lg" leftIcon={<Maximize2 size={18} />} onClick={() => setCounter(true)}>
                        {forCourier ? 'Montrer au livreur' : 'Montrer au comptoir'}
                    </Button>
                </div>
            )}
            {counter && code && <CounterCode code={code} venueName={venueName} forCourier={forCourier} onClose={() => setCounter(false)} />}

            {locked && (
                <StatusBanner tone="warning" title="Trop d’essais" className="mt-4">
                    <p>Ce code a été mal saisi trop de fois : demandez un nouveau code, il s’affichera ici.</p>
                </StatusBanner>
            )}
            {problem && !code && <p className="mt-4 text-center text-sm font-medium text-danger-text" role="alert">{problem}</p>}
            {notice && <p className="ev-arrive mt-4 text-center text-sm text-success-text" role="status">{notice}</p>}

            <div className="mt-4 flex flex-col items-center gap-1">
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => void resend()}
                    isLoading={sending}
                    disabled={resendsLeft <= 0}
                    leftIcon={<RefreshCw size={16} />}
                >
                    Recevoir un nouveau code
                </Button>
                <p className="text-sm text-muted-foreground">
                    {resendsLeft > 0
                        ? `Le code arrive aussi par SMS. ${resendsLeft > 1 ? `${resendsLeft} nouveaux codes possibles.` : 'Un nouveau code possible.'}`
                        : 'Le code arrive aussi par SMS. Plus de nouveau code possible : contactez l’établissement.'}
                </p>
            </div>
        </section>
    );
}
