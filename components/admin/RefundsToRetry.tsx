'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Ban, CheckCheck, CheckCircle2, CircleCheckBig, HandCoins, PackageCheck, RotateCcw, Undo2 } from 'lucide-react';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DataList, type DataColumn } from '@/components/ui/DataList';
import { ErrorState } from '@/components/ui/EmptyState';
import { Textarea, TextInput } from '@/components/ui/Field';
import { Skeleton } from '@/components/ui/Skeleton';
import { StatusBanner, type StatusBannerTone } from '@/components/ui/StatusBanner';
import { ApiError, apiErrorOf } from '@/components/partner/fetch-json';
import { isRecord, readJsonBody } from '@/lib/payments/payment-client';
import { formatDateTime, formatFcfa, formatInteger } from '@/lib/format';
import { noticesText } from '@/lib/admin/confirmations';

/**
 * « Versements à reprendre » sur /admin/finance (lot 8, A3 ; lot 9 bis, tâche 1 : B1 à B4, contrat 4.1 et 5.1).
 * Tous les versements bloqués, refusés, incertains ou en retard, retraits compris, lus sur
 * GET /api/admin/refunds?state=to_retry (100 lignes au plus, du plus ancien au plus récent, `total` au-delà).
 * Décisions de l'administrateur (refunds.manage), toujours depuis une confirmation avec justification de 10 à
 * 500 caractères, journalisées par le serveur :
 *  - « Renvoyer » (POST /api/admin/cashouts/<id>/resend) n'existe que sous can_resend : rien n'est parti, ou SamirPay
 *    sera relu avant (AFTER_CHECK) ; un versement incertain sans identifiant n'a jamais ce bouton (B2) ;
 *  - « Marquer versé » (POST /api/admin/cashouts/<id>/mark-paid) n'existe que sous can_mark_paid, avec la référence
 *    SamirPay et, si on les connaît, les frais réels ;
 *  - lot 9 ter (consigne 0.3, contrat A.2.4) : « Constater non versé » (POST /api/admin/cashouts/<id>/not-sent) n'existe
 *    que sous can_mark_not_sent (décidé par le serveur : versement incertain sans identifiant SamirPay, compte
 *    SUPERADMIN), avec la référence du support SamirPay (100 caractères au plus) et un motif. Un refus 403
 *    PASSWORD_CONFIRMATION_REQUIRED ouvre PasswordConfirmDialog (chargé par import(), hors du premier chargement) ; le
 *    mot de passe accepté, le même constat repart une fois, toujours depuis la confirmation ; la boîte fermée, le constat
 *    est interrompu et les saisies sont gardées. Rien ne repart automatiquement après un constat.
 * Lot « Droits admin — A » (Q2, C3) : sur un retrait, les trois décisions sont réservées au super-administrateur (le serveur ne
 * rend plus `can_*` à un administrateur), demandent le mot de passe de la même façon, et le motif est envoyé au partenaire.
 * Lot P1-bis :
 *  - M-2 : un versement visé par un avis (seconde transaction, issue contraire) est dans la liste ; « Marquer vérifié » l'en sort
 *    (can_clear_alert), sans bouger d'argent ; « Renvoyer » dit alors que l'argent est peut-être déjà parti (resend_warning) ;
 *  - I-1 : sur un versement marqué versé, « Marquer vérifié » relit SamirPay et n'accepte que « réussi » (transaction_field :
 *    identifiant de la transaction qui a payé) ; sinon « Remettre à payer » (can_repay, super-administrateur, mot de passe récent,
 *    référence du support) le fait repartir une fois ;
 *  - R-1 : « Constater non versé » avertit qu'un envoi a peut-être eu lieu, demande de regarder le journal du serveur et exige de
 *    retaper « NON PARTI » ;
 *  - point 10 : un paiement reçu dont l'achat n'est pas confirmé se clôt ici (can_close_review, super-administrateur, mot de
 *    passe récent) : « Livrer l'achat » ou « Rembourser », note obligatoire (POST /api/admin/payments/<id>/review).
 * Le refus du serveur (texte `error`, en français) est affiché tel quel. Une réponse perdue est dite « résultat
 * inconnu » et la liste est relue avant toute nouvelle décision.
 */

/** Boîte « mot de passe » chargée à la demande (lot 9 ter, A.2.4 ; patron de components/tickets/TransferModal.tsx). */
const PasswordConfirmDialog = dynamic(
  () => import('@/components/auth/PasswordConfirmDialog').then((m) => m.PasswordConfirmDialog),
  { ssr: false },
);

/** Code du refus « mot de passe à saisir » (lib/auth/password-confirm.ts), lu sans importer la boîte. */
const PASSWORD_CONFIRMATION_REQUIRED = 'PASSWORD_CONFIRMATION_REQUIRED';

type CanResend = 'NOW' | 'AFTER_CHECK' | false;
type Action = 'resend' | 'mark-paid' | 'not-sent' | 'clear-alert' | 'repay' | 'deliver' | 'refund';

/** Texte à retaper avant « Constater non versé » (lot P1-bis, R-1). */
const NOT_SENT_TYPED = 'NON PARTI';

/** Conseil de « Marquer versé » (contrat 5.1, chaîne simple lue telle quelle par tests/parcours/admin-remboursements). */
const MARK_PAID_CHECK = 'Vérifiez auprès du support SamirPay que ce versement est bien parti, puis indiquez sa référence. Il sera confirmé sans nouvel envoi.';

interface ResumeItem {
  id: string;
  kind: string;
  kind_label: string;
  state: string;
  state_label: string;
  since: string;
  amount: number;
  beneficiary: string | null;
  event_title: string | null;
  block_label: string | null;
  can_resend: CanResend;
  can_mark_paid: boolean;
  /** Lot 9 ter (A.2.3) : « Constater non versé » permis, décidé par le serveur. */
  can_mark_not_sent: boolean;
  /** Lot P1-bis : « Marquer vérifié » permis (alerte vérifiable à la main). */
  can_clear_alert?: boolean;
  /** Lot P1-bis (I-1) : versement marqué versé ; identifiant de la transaction qui l'a payé, demandé par « Marquer vérifié ». */
  transaction_field?: 'OPTIONAL' | 'REQUIRED';
  /** Lot P1-bis (I-1) : « Remettre à payer » permis (super-administrateur). */
  can_repay?: boolean;
  /** Lot P1-bis : l'argent est peut-être déjà parti une fois ; dit dans la boîte de « Renvoyer ». */
  resend_warning?: string;
  /** Lot P1-bis : paiement reçu à livrer ou à rembourser (super-administrateur). */
  can_close_review?: boolean;
  /** Conseil du serveur ; absent quand l'état et le motif suffisent. */
  advice: string | null;
}

interface Notice {
  tone: StatusBannerTone;
  title: string;
  text: string;
}

/** Refus affiché dans la boîte : saisie refusée (400) ou constat interrompu (mot de passe non saisi). */
interface Refusal {
  title: string;
  text: string;
}

interface Decision {
  item: ResumeItem;
  action: Action;
}

type Phase = 'loading' | 'ready' | 'denied' | 'error';

/** Justification exigée par le serveur (contrat 4.1). */
const REASON_MIN = 10;
const REASON_MAX = 500;

/** Ton du badge par état de la liste ; le libellé vient du serveur (state_label). */
const STATE_VARIANTS: Record<string, BadgeVariant> = {
  ECHOUE: 'danger',
  BLOQUE: 'warning',
  INCERTAIN: 'info',
  EN_ATTENTE: 'warning',
  ENVOYE_NON_CONFIRME: 'info',
  A_VERIFIER: 'warning',
};

function isResumeList(body: unknown): body is { items: ResumeItem[]; total: number } {
  return isRecord(body) && Array.isArray(body.items) && typeof body.total === 'number';
}

/** Frais facultatifs : vide → absent ; sinon montant positif ou nul, null s'il est illisible. */
function parseFees(raw: string): number | undefined | null {
  const text = raw.trim().replace(/\s/g, '').replace(',', '.');
  if (text === '') return undefined;
  const value = Number(text);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

/** Résultat d'un « Renvoyer » accepté (réponse `{ ok, status }`). */
function resendNotice(reply: unknown): Notice {
  const status = isRecord(reply) && typeof reply.status === 'string' ? reply.status : null;
  if (isRecord(reply) && reply.ok === true) {
    return status === 'CONFIRME'
      ? { tone: 'success', title: 'Versement confirmé', text: 'SamirPay a confirmé le versement : il quitte la liste.' }
      : { tone: 'success', title: 'Versement envoyé', text: 'Le versement est parti : la confirmation de SamirPay est attendue.' };
  }
  return { tone: 'warning', title: 'Versement non parti', text: 'Le renvoi est enregistré, mais le versement n’est pas parti : son nouvel état est affiché dans la liste.' };
}

/** Résultat d'un « Constater non versé » accepté (réponse `{ ok, status, kind }`) : un retrait est annulé. */
function notSentNotice(reply: unknown, item: ResumeItem): Notice {
  const kind = isRecord(reply) && typeof reply.kind === 'string' ? reply.kind : item.kind;
  return kind === 'WITHDRAWAL'
    ? { tone: 'success', title: 'Retrait annulé', text: 'Le montant est revenu sur le solde du bénéficiaire, qui peut refaire sa demande.' }
    : { tone: 'success', title: 'Versement constaté non versé', text: 'Il reste dans la liste : renvoyez-le quand vous le souhaitez.' };
}

/** Résultat d'un « Rembourser » accepté (réponse `{ ok, decision, refund_sent }`). */
function refundNotice(reply: unknown): Notice {
  return isRecord(reply) && reply.refund_sent === true
    ? { tone: 'success', title: 'Remboursement envoyé', text: 'L’argent est en route vers le client : le paiement quitte la liste.' }
    : { tone: 'warning', title: 'Remboursement enregistré', text: 'Il n’est pas encore parti : il part tout seul, ou apparaît dans cette liste s’il est bloqué.' };
}

/** Titre et bouton de la boîte, titre du bandeau d'un refus du serveur (403, 404, 409, panne), par décision. */
const ACTION_TEXTS: Record<Action, { title: string; confirm: string; refused: string }> = {
  resend: { title: 'Renvoyer ce versement ?', confirm: 'Renvoyer', refused: 'Renvoi refusé' },
  'mark-paid': { title: 'Marquer ce versement versé ?', confirm: 'Marquer versé', refused: 'Marquage refusé' },
  'not-sent': { title: 'Constater que ce versement n’est pas parti ?', confirm: 'Constater non versé', refused: 'Constat refusé' },
  'clear-alert': { title: 'Marquer ce versement vérifié ?', confirm: 'Marquer vérifié', refused: 'Vérification refusée' },
  repay: { title: 'Remettre ce versement à payer ?', confirm: 'Remettre à payer', refused: 'Remise à payer refusée' },
  deliver: { title: 'Livrer cet achat ?', confirm: 'Livrer l’achat', refused: 'Achat non livré' },
  refund: { title: 'Rembourser ce paiement ?', confirm: 'Rembourser', refused: 'Remboursement refusé' },
};

export interface RefundsToRetryProps {
  /** Change quand l'écran est actualisé : la liste est relue avec lui. */
  refreshToken?: number;
}

export function RefundsToRetry({ refreshToken = 0 }: RefundsToRetryProps) {
  const headingId = useId();
  const fieldId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const seq = useRef(0);
  const [items, setItems] = useState<ResumeItem[]>([]);
  const [total, setTotal] = useState(0);
  const [phase, setPhase] = useState<Phase>('loading');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const [decision, setDecision] = useState<Decision | null>(null);
  const [reason, setReason] = useState('');
  const [reference, setReference] = useState('');
  const [fees, setFees] = useState('');
  const [refusal, setRefusal] = useState<Refusal | null>(null);
  const [isSending, setIsSending] = useState(false);
  /** Boîte « mot de passe » ouverte pendant un constat ; sa réponse reprend le constat en attente. */
  const [askPassword, setAskPassword] = useState(false);
  const passwordAnswer = useRef<((confirmed: boolean) => void) | null>(null);

  const load = useCallback(async () => {
    const mine = ++seq.current;
    setIsRefreshing(true);
    setPhase((current) => (current === 'ready' ? current : 'loading'));
    try {
      const res = await fetch('/api/admin/refunds?state=to_retry', { cache: 'no-store' });
      if (mine !== seq.current) return;
      if (res.status === 403) {
        setPhase('denied');
        return;
      }
      if (!res.ok) throw await apiErrorOf(res);
      const body: unknown = await res.json();
      if (mine !== seq.current) return;
      if (!isResumeList(body)) throw new Error('réponse inattendue de /api/admin/refunds');
      setItems(body.items);
      setTotal(body.total);
      setLoadError(null);
      setPhase('ready');
    } catch (err) {
      if (mine !== seq.current) return;
      console.error('[versements à reprendre] lecture impossible :', err);
      setLoadError(err instanceof ApiError ? err.message : 'Connexion impossible : vérifiez votre réseau, puis réessayez.');
      setPhase('error');
    } finally {
      if (mine === seq.current) setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load, refreshToken]);

  const openDecision = (item: ResumeItem, action: Action) => {
    setReason('');
    setReference('');
    setFees('');
    setRefusal(null);
    setDecision({ item, action });
  };

  const closeDecision = () => {
    if (!isSending) setDecision(null);
  };

  /** Attend la réponse de la boîte « mot de passe » : vrai si le mot de passe est accepté, faux si elle est fermée. */
  const waitForPassword = () => new Promise<boolean>((resolve) => {
    passwordAnswer.current = resolve;
    setAskPassword(true);
  });

  const answerPassword = (confirmed: boolean) => {
    setAskPassword(false);
    const answer = passwordAnswer.current;
    passwordAnswer.current = null;
    answer?.(confirmed);
  };

  const feesValue = parseFees(fees);
  const reasonReady = reason.trim().length >= REASON_MIN;
  const needsReference = decision?.action === 'mark-paid' || decision?.action === 'not-sent' || decision?.action === 'repay'
    || (decision?.action === 'clear-alert' && decision.item.transaction_field === 'REQUIRED');
  const referenceReady = !needsReference || reference.trim() !== '';
  const feesReady = decision?.action !== 'mark-paid' || feesValue !== null;

  /**
   * Décision envoyée au serveur ; un refus de saisie (400) reste dans la boîte, tout autre résultat la ferme.
   * Constat : un refus « mot de passe à saisir » ouvre la boîte du mot de passe et, s'il est accepté, le même constat
   * repart une seule fois ; la boîte fermée, le constat est interrompu, la boîte de décision reste ouverte avec ses saisies.
   */
  const decide = async () => {
    if (!decision || isSending) return;
    const { item, action } = decision;
    setIsSending(true);
    setRefusal(null);
    let result: Notice | null = null;
    try {
      const text = reason.trim();
      const payloads: Record<Action, Record<string, unknown>> = {
        resend: { reason: text },
        'not-sent': { reference: reference.trim(), reason: text },
        'mark-paid': { reason: text, reference: reference.trim(), fees: feesValue ?? undefined },
        'clear-alert': { note: text, transaction_id: reference.trim() || undefined },
        repay: { reason: text, reference: reference.trim() },
        deliver: { decision: 'DELIVER', note: text },
        refund: { decision: 'REFUND', note: text },
      };
      const payload = payloads[action];
      const id = encodeURIComponent(item.id);
      const urls: Record<Action, string> = {
        resend: `/api/admin/cashouts/${id}/resend`,
        'mark-paid': `/api/admin/cashouts/${id}/mark-paid`,
        'not-sent': `/api/admin/cashouts/${id}/not-sent`,
        'clear-alert': `/api/admin/cashouts/${id}/clear-alert`,
        repay: `/api/admin/cashouts/${id}/repay`,
        deliver: `/api/admin/payments/${id}/review`,
        refund: `/api/admin/payments/${id}/review`,
      };
      const url = urls[action];
      const send = () => fetch(url, {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      let res = await send();
      let body = await readJsonBody(res, `versement ${item.id} / ${action}`);
      if (res.status === 403 && isRecord(body) && body.code === PASSWORD_CONFIRMATION_REQUIRED) {
        if (!(await waitForPassword())) {
          setRefusal({ title: 'Mot de passe non saisi', text: action === 'not-sent' ? 'Constat interrompu : votre mot de passe est demandé pour continuer.' : 'Décision interrompue : votre mot de passe est demandé pour continuer.' });
          return;
        }
        res = await send();
        body = await readJsonBody(res, `versement ${item.id} / ${action} (après le mot de passe)`);
      }
      if (res.ok) {
        const notices: Record<Action, () => Notice> = {
          resend: () => resendNotice(body),
          repay: () => resendNotice(body),
          'not-sent': () => notSentNotice(body, item),
          'mark-paid': () => ({ tone: 'success', title: 'Versement marqué versé', text: 'Le versement est confirmé avec la référence indiquée : il quitte la liste.' }),
          'clear-alert': () => ({ tone: 'success', title: 'Versement vérifié', text: 'Votre note est gardée au journal : l’alerte est close.' }),
          deliver: () => ({ tone: 'success', title: 'Achat livré', text: 'Le client reçoit son achat et la confirmation : le paiement quitte la liste.' }),
          refund: () => refundNotice(body),
        };
        result = notices[action]();
      } else {
        const message = isRecord(body) && typeof body.error === 'string' && body.error.trim() !== ''
          ? body.error
          : 'Décision refusée par le serveur. Relisez la liste avant de recommencer ; si cela continue, prévenez l’équipe technique.';
        if (res.status === 400) {
          setRefusal({ title: 'Décision refusée', text: message });
          return;
        }
        result = { tone: 'danger', title: ACTION_TEXTS[action].refused, text: message };
      }
    } catch (err) {
      console.error(`[versements à reprendre] décision ${action} sur ${item.id} sans réponse lisible :`, err);
      result = { tone: 'warning', title: 'Résultat inconnu', text: 'La réponse du serveur n’est pas arrivée : la décision a pu être prise. Relisez la liste avant de recommencer.' };
    } finally {
      setIsSending(false);
    }
    setDecision(null);
    setNotice(result);
    await load();
    headingRef.current?.focus();
  };

  const actionsOf = (item: ResumeItem) => (
    <div className="flex flex-col items-stretch gap-2 md:items-start">
      {item.advice && <p className="text-sm leading-relaxed text-muted-foreground">{item.advice}</p>}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {item.can_resend !== false && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RotateCcw size={16} aria-hidden="true" />}
            disabled={isRefreshing}
            aria-label={`Renvoyer le versement de ${formatFcfa(item.amount)}`}
            onClick={() => openDecision(item, 'resend')}
            className="w-full sm:w-auto"
          >
            Renvoyer
          </Button>
        )}
        {item.can_mark_paid && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<CircleCheckBig size={16} aria-hidden="true" />}
            disabled={isRefreshing}
            aria-label={`Marquer versé le versement de ${formatFcfa(item.amount)}`}
            onClick={() => openDecision(item, 'mark-paid')}
            className="w-full sm:w-auto"
          >
            Marquer versé
          </Button>
        )}
        {item.can_mark_not_sent && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<Ban size={16} aria-hidden="true" />}
            disabled={isRefreshing}
            aria-label={`Constater non versé le versement de ${formatFcfa(item.amount)}`}
            onClick={() => openDecision(item, 'not-sent')}
            className="w-full sm:w-auto"
          >
            Constater non versé
          </Button>
        )}
        {item.can_clear_alert && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<CheckCheck size={16} aria-hidden="true" />}
            disabled={isRefreshing}
            aria-label={`Marquer vérifié le versement de ${formatFcfa(item.amount)}`}
            onClick={() => openDecision(item, 'clear-alert')}
            className="w-full sm:w-auto"
          >
            Marquer vérifié
          </Button>
        )}
        {item.can_repay && (
          <Button
            variant="ghost"
            leftIcon={<HandCoins size={16} aria-hidden="true" />}
            disabled={isRefreshing}
            aria-label={`Remettre à payer le versement de ${formatFcfa(item.amount)}`}
            onClick={() => openDecision(item, 'repay')}
            className="min-h-12 w-full sm:w-auto"
          >
            Remettre à payer
          </Button>
        )}
        {item.can_close_review && (
          <>
            <Button
              variant="secondary"
              leftIcon={<PackageCheck size={16} aria-hidden="true" />}
              disabled={isRefreshing}
              aria-label={`Livrer l’achat payé ${formatFcfa(item.amount)}`}
              onClick={() => openDecision(item, 'deliver')}
              className="min-h-12 w-full sm:w-auto"
            >
              Livrer l’achat
            </Button>
            <Button
              variant="ghost"
              leftIcon={<Undo2 size={16} aria-hidden="true" />}
              disabled={isRefreshing}
              aria-label={`Rembourser le paiement de ${formatFcfa(item.amount)}`}
              onClick={() => openDecision(item, 'refund')}
              className="min-h-12 w-full sm:w-auto"
            >
              Rembourser
            </Button>
          </>
        )}
      </div>
    </div>
  );

  const stateCell = (item: ResumeItem) => (
    <div className="flex flex-col items-start gap-1">
      <Badge variant={STATE_VARIANTS[item.state] ?? 'neutral'} size="sm">{item.state_label}</Badge>
      {item.block_label && <span className="text-sm text-muted-foreground">{item.block_label}</span>}
    </div>
  );

  const sinceCell = (item: ResumeItem) => (
    <time dateTime={item.since} className="whitespace-nowrap text-sm tabular-nums text-muted-foreground">{formatDateTime(item.since)}</time>
  );

  const whatCell = (item: ResumeItem) => (
    <div className="min-w-0 break-words">
      <p className="text-foreground-strong">{item.kind_label}</p>
      {item.event_title && <p className="text-muted-foreground">{item.event_title}</p>}
    </div>
  );

  const beneficiaryOf = (item: ResumeItem) => item.beneficiary ?? 'Bénéficiaire inconnu';

  const columns: DataColumn<ResumeItem>[] = [
    { key: 'amount', header: 'Montant', align: 'right', render: (item) => <span className="whitespace-nowrap font-semibold tabular-nums">{formatFcfa(item.amount)}</span> },
    { key: 'what', header: 'Versement', render: whatCell },
    { key: 'beneficiary', header: 'Bénéficiaire', render: (item) => <span className="tabular-nums">{beneficiaryOf(item)}</span> },
    { key: 'state', header: 'État', render: stateCell },
    { key: 'since', header: 'Depuis le', render: sinceCell },
    { key: 'action', header: 'Reprise', render: actionsOf, className: 'min-w-[16rem]' },
  ];

  const renderCard = (item: ResumeItem) => (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <p className="text-base font-semibold tabular-nums text-foreground-strong">{formatFcfa(item.amount)}</p>
        <div className="min-w-0 max-w-full">
          <Badge variant={STATE_VARIANTS[item.state] ?? 'neutral'} size="sm">{item.state_label}</Badge>
        </div>
      </div>
      <div className="text-sm">{whatCell(item)}</div>
      {item.block_label && <p className="text-sm text-muted-foreground">{item.block_label}</p>}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="text-sm tabular-nums text-foreground-strong">{beneficiaryOf(item)}</span>
        {sinceCell(item)}
      </div>
      {actionsOf(item)}
    </div>
  );

  const target = decision?.item ?? null;
  const isMarkPaid = decision?.action === 'mark-paid';
  const isNotSent = decision?.action === 'not-sent';
  const isRepay = decision?.action === 'repay';
  const transactionField = decision?.action === 'clear-alert' ? decision.item.transaction_field : undefined;
  const isReview = decision?.action === 'deliver' || decision?.action === 'refund';
  const isNote = isReview || decision?.action === 'clear-alert';
  const texts = ACTION_TEXTS[decision?.action ?? 'resend'];
  const dialogMessage = !decision
    ? undefined
    : isRepay
      ? `Le versement repart une fois vers ${decision.item.beneficiary ?? 'ce bénéficiaire'}. SamirPay est relu d’abord : s’il dit que l’argent est arrivé, ou encore en cours, rien ne part.`
    : transactionField
      ? 'SamirPay est relu d’abord. L’alerte n’est close que s’il dit que ce versement a réussi ; sinon, la ligne reste dans la liste. Aucun argent ne bouge.'
    : decision.action === 'clear-alert'
      ? 'À faire après avoir vérifié ce versement dans le tableau de bord SamirPay. Aucun argent ne bouge : l’alerte est close et votre note est gardée.'
    : decision.action === 'deliver'
      ? 'Le client reçoit son achat comme si le paiement venait d’être confirmé, et il est prévenu. SamirPay est relu d’abord. Si l’achat n’est plus possible (événement annulé, plus de place), rien ne change et l’écran vous dit pourquoi.'
    : decision.action === 'refund'
      ? `Le client récupère le prix demandé pour son achat, moins ce qui est déjà remboursé (${formatFcfa(decision.item.amount)} au plus), sur le compte Mobile Money du paiement. SamirPay dit si le paiement a réussi, mais pas le montant reçu : comparez-le d’abord dans son tableau de bord. L’achat n’est pas livré et cette décision ne s’annule pas.`
    : isNotSent
      ? 'À faire seulement si le support SamirPay confirme que ce versement n’est jamais parti. Il passera « Non versé » : un remboursement pourra ensuite être renvoyé, par un nouvel envoi ; un retrait sera annulé et son montant rendu au bénéficiaire. Rien ne repart automatiquement.'
      : isMarkPaid
      // Finition 3b (E-32) : le passage à « versé » met tout de suite en file l'avis « versé » au bénéficiaire (SMS compris)
      ? `Un SMS part tout de suite à ${decision.item.beneficiary ?? 'son bénéficiaire'} : ne le faites qu’après avoir vérifié le versement. ${MARK_PAID_CHECK} ${decision.item.kind === 'WITHDRAWAL' ? noticesText('cashout_mark_paid_withdrawal') : noticesText('cashout_mark_paid_refund')}`
      : decision.item.resend_warning
        ? 'SamirPay est relu d’abord : le versement ne repart que si aucun envoi précédent n’est en cours ou réussi.'
      : decision.item.can_resend === 'AFTER_CHECK'
        ? 'Le statut SamirPay est relu d’abord : le versement ne repart que s’il a échoué.'
        : 'Le versement repart vers ce bénéficiaire dès votre confirmation.';

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-foreground-strong focus:outline-none">Versements à reprendre</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Remboursements et retraits refusés, bloqués, à l’issue incertaine ou en attente depuis plus de 30 minutes, du plus ancien au plus récent, puis les versements et les paiements à vérifier.
        </p>
      </div>

      {notice && (
        <StatusBanner tone={notice.tone} title={notice.title} announce={notice.tone === 'success' ? 'status' : 'alert'}>
          {notice.text}
        </StatusBanner>
      )}

      {phase === 'loading' && (
        <div role="status" aria-busy="true" aria-label="Chargement des versements à reprendre" className="flex flex-col gap-2">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      )}

      {phase === 'denied' && (
        <StatusBanner tone="neutral" title="Reprise des versements réservée">
          Votre compte n’a pas la permission de gérer les remboursements et les versements.
        </StatusBanner>
      )}

      {phase === 'error' && (
        <ErrorState title="Liste indisponible" description={loadError ?? undefined} onRetry={() => void load()} isRetrying={isRefreshing} />
      )}

      {phase === 'ready' && (items.length === 0 ? (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2 size={18} className="flex-shrink-0 text-success-text" aria-hidden="true" />
          Aucun versement à reprendre.
        </p>
      ) : (
        <DataList items={items} columns={columns} breakpoint="xl" getKey={(item) => item.id} caption="Versements à reprendre" renderCard={renderCard} />
      ))}

      {phase === 'ready' && total > items.length && (
        <StatusBanner tone="info" title="Liste incomplète">
          Seuls les <span className="tabular-nums">{formatInteger(items.length)}</span> versements les plus anciens sur <span className="tabular-nums">{formatInteger(total)}</span> sont affichés. Traitez-les pour voir les suivants.
        </StatusBanner>
      )}

      <ConfirmDialog
        isOpen={decision !== null}
        onClose={closeDecision}
        onConfirm={() => void decide()}
        title={texts.title}
        message={dialogMessage}
        confirmLabel={texts.confirm}
        requireText={isNotSent ? NOT_SENT_TYPED : undefined}
        requireTextLabel={isNotSent ? `Pour confirmer, écrivez « ${NOT_SENT_TYPED} »` : undefined}
        variant="warning"
        maxWidth="md"
        isLoading={isSending}
        confirmDisabled={!reasonReady || !referenceReady || !feesReady}
      >
        {target && (
          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-3 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Montant</dt>
              <dd className="font-semibold tabular-nums text-foreground-strong">{formatFcfa(target.amount)}</dd>
              <dt className="text-muted-foreground">{isReview ? 'Paiement' : 'Versement'}</dt>
              <dd className="min-w-0 break-words text-foreground-strong">{target.kind_label}{target.event_title ? ` · ${target.event_title}` : ''}</dd>
              <dt className="text-muted-foreground">{isReview ? 'Client' : 'Bénéficiaire'}</dt>
              <dd className="min-w-0 break-words tabular-nums text-foreground-strong">{beneficiaryOf(target)}</dd>
              <dt className="text-muted-foreground">État</dt>
              <dd className="min-w-0 break-words text-foreground-strong">{target.block_label ? `${target.state_label} : ${target.block_label}` : target.state_label}</dd>
            </dl>
            {isNotSent && (
              // Lecture commencée ici, pas dans le champ « Motif » : sur un petit téléphone, il ferait défiler l'avertissement hors de vue
              <div tabIndex={-1} data-autofocus="true" className="focus:outline-none">
                <StatusBanner tone="danger" title="Un envoi a peut-être eu lieu">
                  L’application a demandé ce versement à SamirPay et n’a pas reçu de réponse claire. Avant de continuer, faites chercher ce versement dans le journal du serveur : si un identifiant de transaction y figure, l’argent est parti. Le constater « non versé » ferait payer deux fois.
                </StatusBanner>
              </div>
            )}
            {decision?.action === 'resend' && target.resend_warning && (
              <StatusBanner tone="danger" title="Risque de payer deux fois">{target.resend_warning}</StatusBanner>
            )}
            {isRepay && (
              // Lecture commencée ici : l'avertissement reste en vue sur un petit téléphone
              <div tabIndex={-1} data-autofocus="true" className="focus:outline-none">
                <StatusBanner tone="danger" title="Risque de payer deux fois">
                  Ce versement est marqué versé. Ne le remettez à payer qu’après avoir fait confirmer par le support SamirPay que le bénéficiaire n’a rien reçu.
                </StatusBanner>
              </div>
            )}
            {transactionField && (
              <TextInput
                id={`${fieldId}-transaction`}
                label={transactionField === 'REQUIRED' ? 'Identifiant de la transaction SamirPay' : 'Identifiant de la transaction SamirPay, facultatif'}
                required={transactionField === 'REQUIRED'}
                maxLength={36}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                disabled={isSending}
                autoComplete="off"
                spellCheck={false}
                hint={transactionField === 'REQUIRED'
                  ? 'Identifiant complet (36 caractères) de la transaction qui a payé ce versement, lu dans le tableau de bord SamirPay.'
                  : 'À remplir si une autre transaction a payé ce versement : identifiant complet (36 caractères), lu dans le tableau de bord SamirPay.'}
              />
            )}
            {(isNotSent || isRepay) && (
              <TextInput
                id={`${fieldId}-support`}
                label="Référence du support SamirPay"
                required
                maxLength={100}
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                disabled={isSending}
                autoComplete="off"
                spellCheck={false}
                hint="Numéro du ticket ou de l’échange avec le support SamirPay, 100 caractères au plus."
              />
            )}
            <Textarea
              id={`${fieldId}-raison`}
              label={isNote ? 'Note' : isNotSent ? 'Motif' : 'Justification'}
              required
              rows={3}
              maxLength={REASON_MAX}
              showCount
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={isSending}
              hint={isNote
                ? `${REASON_MIN} caractères au moins : ce que vous avez vérifié. Gardée au journal des décisions.`
                : target.kind === 'WITHDRAWAL'
                ? `${REASON_MIN} caractères au moins. Envoyé au partenaire, au nom de l’administration, et gardé au journal des décisions.`
                : isNotSent ? `${REASON_MIN} caractères au moins, gardé au journal des décisions.` : `${REASON_MIN} caractères au moins, gardée au journal des décisions.`}
              data-autofocus={isRepay ? undefined : 'true'}
            />
            {isMarkPaid && (
              <>
                <TextInput
                  id={`${fieldId}-reference`}
                  label="Référence SamirPay"
                  required
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  disabled={isSending}
                  autoComplete="off"
                  spellCheck={false}
                  hint="Référence de la transaction (TX suivi de 8 caractères) ou son identifiant, lue dans le tableau de bord SamirPay."
                />
                <TextInput
                  id={`${fieldId}-frais`}
                  label="Frais SamirPay (F CFA), facultatif"
                  value={fees}
                  onChange={(e) => setFees(e.target.value)}
                  disabled={isSending}
                  inputMode="decimal"
                  autoComplete="off"
                  className="tabular-nums"
                  hint="Frais réellement prélevés, s’ils sont connus."
                  error={feesValue === null ? 'Indiquez un montant positif ou nul, ou laissez vide.' : undefined}
                />
              </>
            )}
            {refusal && (
              <StatusBanner tone="danger" title={refusal.title} announce="alert">
                {refusal.text}
              </StatusBanner>
            )}
          </div>
        )}
      </ConfirmDialog>

      {askPassword && (
        <PasswordConfirmDialog
          isOpen
          onClose={() => answerPassword(false)}
          onConfirmed={() => answerPassword(true)}
          actionHint={isNotSent ? 'Le constat sera enregistré juste après.' : 'La décision sera enregistrée juste après.'}
        />
      )}
    </section>
  );
}
