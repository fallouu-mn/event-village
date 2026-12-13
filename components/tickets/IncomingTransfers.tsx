'use client';

import React, { useState } from 'react';
import { CalendarClock, DoorOpen, Gift, Hourglass, MapPin, ShieldCheck, Ticket, UserRound, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import dynamic from 'next/dynamic';

// Lot 9 quinquies (run 173, budget de /tickets) : fenêtre « Confirmer mon numéro » chargée à la demande, hors du premier
// chargement de « Mes billets » (elle ne sert qu'à un compte dont le numéro n'est pas encore confirmé).
const PhoneVerifyDialog = dynamic(() => import('@/components/tickets/PhoneVerifyDialog').then((m) => m.PhoneVerifyDialog), { ssr: false });
// Design 1b (point 1, budget JS de /tickets) : fenêtres de confirmation (et Modal) chargées après le premier affichage.
const ConfirmDialog = dynamic(() => import('@/components/ui/ConfirmDialog').then((m) => m.ConfirmDialog), { ssr: false });
import { formatDate, formatDateTime, formatEventDateTime, formatFcfa, formatTime } from '@/lib/format';
import { senderLine } from '@/components/tickets/wallet';

/**
 * Billets reçus (lot 6, contrat B3 à B5 et amendement 2) : onglet « Reçus » de « Mes billets ».
 *
 *  - Source : GET /api/tickets/transfers/incoming (transferts en attente vers le numéro VÉRIFIÉ du compte,
 *    expéditeur masqué « Prénom N. ») ; lue par readIncomingTransfers, appelée par la page.
 *  - « Accepter le billet » : confirmation (ConfirmDialog), puis POST /api/tickets/transfers/{id}/claim ;
 *    le billet rejoint « Mes billets » avec un nouveau QR code. Les refus du serveur sont affichés en clair.
 *  - Numéro non vérifié : aucun détail n'est montré (le serveur n'en donne pas) ; un bandeau invite à
 *    confirmer le numéro par un code SMS (PhoneVerifyDialog), puis la liste est relue.
 *  - Lot 9 bis : R104 textes choisis par `kind` (transfert d'un particulier ou invitation de l'organisateur) ;
 *    R46 (B55) « Refuser » confirmé, POST /api/tickets/transfers/{id}/decline (transfert : le billet reste à
 *    l'expéditeur, prévenu ; invitation : billet annulé, place rendue) ; refus du serveur affiché en clair.
 *  - Lot 9 ter (9t.17, contrat C.3.5) : une invitation déjà validée à la porte par la liste des invités (`used`, servi par
 *    le serveur) dit « Entrée déjà validée à la porte le … » ; « Ajouter à mes billets » la rattache au compte (elle
 *    apparaît comme utilisée), sans « Refuser » ni échéance.
 *  - Design 1b (point 8) : expéditeur dit en mots vrais (senderLine) : « Envoyé par Awa D. » quand le serveur donne un
 *    nom, « Invitation de l’organisateur », sinon « Billet reçu » (jamais « Envoyé par Un utilisateur »).
 */

export interface IncomingTransfer {
  transfer_id: string;
  /** R104 : invitation de l'organisateur (sans expéditeur) ou transfert d'un particulier. */
  kind: 'INVITATION' | 'TRANSFER';
  expires_at: string;
  sender_display: string;
  /** Lot 9 ter : invitation déjà validée à la porte (liste des invités) et heure de l'entrée. */
  used: boolean;
  checked_in_at: string | null;
  ticket: { category_name: string | null; price: number };
  event: {
    id: string;
    title: string;
    start_date: string;
    start_time: string;
    location: string;
    city: string | null;
    image_url: string | null;
  };
}

export interface IncomingTransfersData {
  items: IncomingTransfer[];
  phoneVerificationRequired: boolean;
}

export type IncomingLoadResult = ({ ok: true } & IncomingTransfersData) | { ok: false; message: string };

const NETWORK_MESSAGE = 'Connexion impossible : vérifiez votre réseau, puis réessayez.';

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function toTransfer(raw: unknown): IncomingTransfer | null {
  if (!isRecord(raw) || typeof raw.transfer_id !== 'string' || !isRecord(raw.event) || !isRecord(raw.ticket)) return null;
  const e = raw.event;
  const t = raw.ticket;
  if (typeof e.title !== 'string') return null;
  return {
    transfer_id: raw.transfer_id,
    kind: raw.kind === 'INVITATION' ? 'INVITATION' : 'TRANSFER',
    expires_at: typeof raw.expires_at === 'string' ? raw.expires_at : '',
    // Design 1b (point 8) : plus de repli « Un utilisateur » ; la ligne affichée vient de senderLine (wallet.ts).
    sender_display: typeof raw.sender_display === 'string' ? raw.sender_display : '',
    used: raw.used === true,
    checked_in_at: typeof raw.checked_in_at === 'string' ? raw.checked_in_at : null,
    ticket: {
      category_name: typeof t.category_name === 'string' ? t.category_name : null,
      price: typeof t.price === 'number' ? t.price : Number(t.price ?? 0),
    },
    event: {
      id: typeof e.id === 'string' ? e.id : '',
      title: e.title,
      start_date: typeof e.start_date === 'string' ? e.start_date : '',
      start_time: typeof e.start_time === 'string' ? e.start_time : '',
      location: typeof e.location === 'string' ? e.location : '',
      city: typeof e.city === 'string' ? e.city : null,
      image_url: typeof e.image_url === 'string' ? e.image_url : null,
    },
  };
}

/** Billets qui attendent le compte connecté (GET /api/tickets/transfers/incoming). */
export async function readIncomingTransfers(): Promise<IncomingLoadResult> {
  let res: Response;
  try {
    res = await fetch('/api/tickets/transfers/incoming', { cache: 'no-store' });
  } catch (err) {
    console.error('[Billets reçus] liste injoignable :', err instanceof Error ? err.message : String(err));
    return { ok: false, message: NETWORK_MESSAGE };
  }
  let body: unknown = null;
  try {
    body = await res.json();
  } catch (err) {
    console.error(`[Billets reçus] réponse illisible (HTTP ${res.status}) :`, err instanceof Error ? err.message : String(err));
    return { ok: false, message: `Réponse inattendue du serveur (erreur ${res.status}).` };
  }
  if (!res.ok) {
    const message = isRecord(body) && typeof body.error === 'string' && body.error ? body.error : `Les billets reçus n’ont pas pu être chargés (erreur ${res.status}).`;
    return { ok: false, message };
  }
  if (!isRecord(body) || !Array.isArray(body.items)) {
    console.error('[Billets reçus] réponse sans liste :', body);
    return { ok: false, message: 'Réponse inattendue du serveur.' };
  }
  return {
    ok: true,
    items: body.items.map(toTransfer).filter((t): t is IncomingTransfer => t !== null),
    phoneVerificationRequired: body.phoneVerificationRequired === true,
  };
}

interface IncomingTransfersProps {
  phase: 'loading' | 'ready' | 'error';
  data: IncomingTransfersData;
  error: string | null;
  onRetry: () => void;
  isRetrying?: boolean;
  /** Numéro du compte connecté, pour la confirmation par code SMS. */
  phone: string | null | undefined;
  /** Relecture des billets et des transferts reçus (après acceptation ou confirmation du numéro). */
  onChanged: () => void;
}

export function IncomingTransfers({ phase, data, error, onRetry, isRetrying = false, phone, onChanged }: IncomingTransfersProps) {
  const toast = useToast();
  const [confirming, setConfirming] = useState<IncomingTransfer | null>(null);
  const [isAccepting, setIsAccepting] = useState(false);
  const [acceptError, setAcceptError] = useState<string | null>(null);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [declining, setDeclining] = useState<IncomingTransfer | null>(null);
  const [isDeclining, setIsDeclining] = useState(false);

  /** R46 : refus confirmé ; le serveur dit le résultat (transfert rendu, ou invitation annulée). */
  const decline = async () => {
    if (!declining) return;
    const transfer = declining;
    setIsDeclining(true);
    setAcceptError(null);
    try {
      const res = await fetch(`/api/tickets/transfers/${transfer.transfer_id}/decline`, { method: 'POST' });
      let body: { message?: unknown; error?: unknown; code?: unknown } = {};
      try {
        body = await res.json();
      } catch (err) {
        console.error(`[Billets reçus] réponse illisible (HTTP ${res.status}) :`, err instanceof Error ? err.message : String(err));
      }
      setDeclining(null);
      if (!res.ok) {
        setAcceptError(typeof body.error === 'string' && body.error ? body.error : `Le billet n’a pas pu être refusé (erreur ${res.status}).`);
        if (body.code === 'PHONE_NOT_VERIFIED') setIsVerifyOpen(true);
      } else {
        toast.success(typeof body.message === 'string' && body.message ? body.message : 'Billet refusé.');
      }
      onChanged();
    } catch (err) {
      console.error('[Billets reçus] refus injoignable :', err instanceof Error ? err.message : String(err));
      setAcceptError(NETWORK_MESSAGE);
      setDeclining(null);
    } finally {
      setIsDeclining(false);
    }
  };

  const accept = async () => {
    if (!confirming) return;
    const transfer = confirming;
    setIsAccepting(true);
    setAcceptError(null);
    try {
      const res = await fetch(`/api/tickets/transfers/${transfer.transfer_id}/claim`, { method: 'POST' });
      let body: { message?: unknown; error?: unknown; code?: unknown } = {};
      try {
        body = await res.json();
      } catch (err) {
        console.error(`[Billets reçus] réponse illisible (HTTP ${res.status}) :`, err instanceof Error ? err.message : String(err));
      }
      if (!res.ok) {
        const message = typeof body.error === 'string' && body.error ? body.error : `Le billet n’a pas pu être accepté (erreur ${res.status}).`;
        setAcceptError(message);
        setConfirming(null);
        if (body.code === 'PHONE_NOT_VERIFIED') setIsVerifyOpen(true);
        onChanged();
        return;
      }
      toast.success(typeof body.message === 'string' && body.message ? body.message : 'Billet ajouté à vos billets.');
      setConfirming(null);
      onChanged();
    } catch (err) {
      console.error('[Billets reçus] acceptation injoignable :', err instanceof Error ? err.message : String(err));
      setAcceptError(NETWORK_MESSAGE);
      setConfirming(null);
    } finally {
      setIsAccepting(false);
    }
  };

  return (
    <div className="space-y-4">
      {data.phoneVerificationRequired && phase === 'ready' && (
        <StatusBanner
          tone="info"
          title="Un billet vous attend peut-être. Confirmez votre numéro pour le voir."
          action={(
            <Button variant="primary" size="sm" onClick={() => setIsVerifyOpen(true)} leftIcon={<ShieldCheck size={16} aria-hidden="true" />}>
              Confirmer mon numéro
            </Button>
          )}
        >
          Par sécurité, un billet transféré ne s’affiche qu’après la confirmation de votre numéro par un code SMS.
        </StatusBanner>
      )}

      {acceptError && (
        <StatusBanner tone="danger" announce="alert" title="Action non effectuée">
          {acceptError}
        </StatusBanner>
      )}

      {phase === 'loading' ? (
        <div className="space-y-3" aria-busy="true">
          <span className="sr-only">Chargement des billets reçus…</span>
          {[0, 1].map((i) => (
            <div key={i} className="space-y-3 rounded-2xl border border-border bg-card p-5" aria-hidden="true">
              <div className="h-5 w-2/3 rounded-md bg-background motion-safe:animate-pulse" />
              <div className="h-4 w-1/2 rounded-md bg-background motion-safe:animate-pulse" />
              <div className="h-11 w-40 rounded-xl bg-background motion-safe:animate-pulse" />
            </div>
          ))}
        </div>
      ) : phase === 'error' ? (
        <ErrorState
          title="Impossible d’afficher les billets reçus"
          description={error ?? NETWORK_MESSAGE}
          onRetry={onRetry}
          isRetrying={isRetrying}
        />
      ) : data.items.length === 0 ? (
        // Lot UX-B : numéro non confirmé → le bandeau ci-dessus dit déjà « un billet vous attend peut-être » ;
        // l’état vide « aucun billet » ne s’affiche pas en même temps (messages contradictoires).
        data.phoneVerificationRequired ? null : (
          <EmptyState
            icon={<Gift size={28} />}
            title="Aucun billet reçu en attente"
            description="Quand quelqu’un vous transfère un billet ou vous invite, vous recevez un SMS et il apparaît ici."
          />
        )
      ) : (
        <ul className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {data.items.map((t) => {
            const place = [t.event.location, t.event.city].filter(Boolean).join(', ');
            return (
              <li key={t.transfer_id} className="min-w-0">
                <article aria-labelledby={`recu-${t.transfer_id}`} className="space-y-4 rounded-2xl border border-primary-text/30 bg-card p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                      <Ticket size={20} />
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h3 id={`recu-${t.transfer_id}`} className="break-words text-base font-semibold leading-snug text-foreground-strong">{t.event.title}</h3>
                      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <UserRound size={16} aria-hidden="true" />
                        {senderLine(t.kind, t.sender_display)}
                      </p>
                    </div>
                  </div>
                  <dl className="space-y-2 text-sm">
                    <div>
                      <dt className="sr-only">Date</dt>
                      <dd className="flex items-start gap-2 text-foreground-strong">
                        <CalendarClock size={16} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="min-w-0">{formatEventDateTime(t.event.start_date, t.event.start_time)}</span>
                      </dd>
                    </div>
                    {place && (
                      <div>
                        <dt className="sr-only">Lieu</dt>
                        <dd className="flex items-start gap-2 text-foreground-strong">
                          <MapPin size={16} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                          <span className="min-w-0 break-words">{place}</span>
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="sr-only">Billet</dt>
                      <dd className="flex items-start gap-2 text-foreground-strong">
                        <Ticket size={16} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="min-w-0 tabular-nums">
                          {t.ticket.category_name ?? 'Billet'}
                          {t.kind === 'INVITATION' ? ' · Invitation' : t.ticket.price > 0 ? ` · ${formatFcfa(t.ticket.price)}` : ' · Gratuit'}
                        </span>
                      </dd>
                    </div>
                    {t.used ? (
                      <div>
                        <dt className="sr-only">Entrée</dt>
                        <dd className="flex items-start gap-2 font-semibold text-foreground-strong">
                          <DoorOpen size={16} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                          <span className="min-w-0 tabular-nums">
                            {t.checked_in_at
                              ? `Entrée déjà validée à la porte le ${formatDate(t.checked_in_at)} à ${formatTime(t.checked_in_at)}.`
                              : 'Entrée déjà validée à la porte.'}
                          </span>
                        </dd>
                      </div>
                    ) : (
                      <div>
                        <dt className="sr-only">Délai</dt>
                        <dd className="flex items-start gap-2 font-semibold text-warning-text">
                          <Hourglass size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <span className="min-w-0">
                            {t.expires_at ? `À accepter avant le ${formatDateTime(t.expires_at)}` : 'À accepter sous 48 h'}
                          </span>
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => {
                        setAcceptError(null);
                        setConfirming(t);
                      }}
                      leftIcon={<Gift size={18} aria-hidden="true" />}
                    >
                      {t.used ? 'Ajouter à mes billets' : 'Accepter le billet'}
                    </Button>
                    {!t.used && <Button
                      variant="secondary"
                      fullWidth
                      onClick={() => {
                        setAcceptError(null);
                        setDeclining(t);
                      }}
                      leftIcon={<X size={18} aria-hidden="true" />}
                      aria-label={`Refuser ${t.kind === 'INVITATION' ? 'l’invitation' : 'le billet'} pour ${t.event.title}`}
                    >
                      Refuser
                    </Button>}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        isOpen={Boolean(confirming)}
        onClose={() => { if (!isAccepting) setConfirming(null); }}
        onConfirm={() => void accept()}
        title={confirming?.used ? 'Ajouter ce billet à vos billets ?' : 'Accepter ce billet ?'}
        message={!confirming ? undefined : confirming.used
          ? 'Ce billet a déjà servi à l’entrée : il apparaîtra comme utilisé.'
          : confirming.kind === 'INVITATION'
          ? `L’invitation pour « ${confirming.event.title} » rejoint vos billets avec son QR code.`
          : `Le billet pour « ${confirming.event.title} » rejoint vos billets avec un nouveau QR code. L’expéditeur est prévenu et ne peut plus l’utiliser.`}
        confirmLabel={confirming?.used ? 'Ajouter à mes billets' : 'Accepter le billet'}
        variant="default"
        isLoading={isAccepting}
      />

      <ConfirmDialog
        isOpen={Boolean(declining)}
        onClose={() => { if (!isDeclining) setDeclining(null); }}
        onConfirm={() => void decline()}
        title={declining?.kind === 'INVITATION' ? 'Refuser cette invitation ?' : 'Refuser ce billet ?'}
        message={!declining ? undefined : declining.kind === 'INVITATION'
          ? `L’invitation pour « ${declining.event.title} » est annulée et la place rendue à l’organisateur. Vous ne pourrez plus l’accepter.`
          : `Le billet pour « ${declining.event.title} » reste à son expéditeur, qui est prévenu. Vous ne pourrez plus l’accepter.`}
        confirmLabel={declining?.kind === 'INVITATION' ? 'Refuser l’invitation' : 'Refuser le billet'}
        cancelLabel="Revenir"
        variant="danger"
        isLoading={isDeclining}
      />

      <PhoneVerifyDialog
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        phone={phone}
        onVerified={() => {
          toast.success('Numéro confirmé. Les billets qui vous attendent s’affichent maintenant.');
          onChanged();
        }}
      />
    </div>
  );
}
