'use client';

/**
 * Lot 13c-1 — invitations du portefeuille de parrainage (app/wallet/page.tsx), données de GET /api/referrals/my-stats.
 *  - deux boutons côte à côte, « Inviter un client » et « Inviter un prestataire » : partage du téléphone (WhatsApp, SMS…)
 *    avec un message déjà écrit et le bon lien ; sans partage possible, message et lien copiés ; chaque lien se copie seul ;
 *  - taux dits tels qu'une invitation d'aujourd'hui les figerait (grille du statut actuel, servie par le serveur) ;
 *  - simulateur, 4 exemples au choix : « Si votre prestataire vend 100 billets à 5 000 F, vous gagnez environ … » (commission par billet
 *    calculée par la base avec les vrais frais ; nombre de billets choisi ici) ;
 *  - filleuls clients et prestataires séparés, prénom et initiale seulement, taux RÉELS de chaque relation.
 * Animations 200 ms (opacité et translation) coupées par « réduire les animations » (motion-reduce).
 */

import React, { useState } from 'react';
import { Calculator, Check, Copy, Share2, Store, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/ui/cn';
import { IconSwap } from '@/components/ui/IconSwap';
import { useToast } from '@/components/ui/Toast';
import { formatFcfa } from '@/lib/format';
import { inviteMessage, type InviteKind } from '@/lib/referrals/invite';
import { lightVibration } from '@/lib/ui/haptics';

/* ─────────────────────────────── Données ─────────────────────────────── */

export interface InviteRate { level1: number; level2: number; months: number }
export interface ReferralPerson { label: string; since: string; rateN1: number; rateN2: number; months: number; active: boolean; validated?: boolean }
export interface ReferralInviteData {
  clientLink: string;
  providerLink: string;
  rates: { client: InviteRate | null; provider: InviteRate | null };
  clients: ReferralPerson[];
  providers: ReferralPerson[];
  clientCount: number;
  providerCount: number;
  simulation: { rateN1: number; prices: Array<{ unitPrice: number; perTicket: number }> } | null;
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v)) ? Number(v) : null);
const str = (v: unknown): string => (typeof v === 'string' ? v : '');

function rateOf(v: unknown): InviteRate | null {
  if (!isRecord(v)) return null;
  const level1 = num(v.level1);
  const level2 = num(v.level2);
  const months = num(v.months);
  return level1 === null || level2 === null || months === null ? null : { level1, level2, months };
}

function peopleOf(v: unknown): ReferralPerson[] {
  return (Array.isArray(v) ? v : []).flatMap((p: unknown) => {
    if (!isRecord(p) || !str(p.label)) return [];
    return [{
      label: str(p.label), since: str(p.since), rateN1: num(p.rateN1) ?? 0, rateN2: num(p.rateN2) ?? 0, months: num(p.months) ?? 0,
      active: p.active === true, ...(typeof p.validated === 'boolean' ? { validated: p.validated } : {}),
    }];
  });
}

/** Lecture prudente de la réponse de my-stats (champs du lot 13c-1). */
export function parseReferralInvite(body: unknown): ReferralInviteData | null {
  if (!isRecord(body) || body.success !== true) return null;
  const rates = isRecord(body.inviteRates) ? body.inviteRates : {};
  const refs = isRecord(body.referrals) ? body.referrals : {};
  const sim = isRecord(body.simulation) ? body.simulation : null;
  const simPrices = sim && Array.isArray(sim.prices) ? sim.prices.flatMap((p: unknown) => {
    const unitPrice = isRecord(p) ? num(p.unitPrice) : null;
    const perTicket = isRecord(p) ? num(p.perTicket) : null;
    return unitPrice === null || perTicket === null ? [] : [{ unitPrice, perTicket }];
  }) : [];
  const clients = peopleOf(refs.clients);
  const providers = peopleOf(refs.providers);
  return {
    clientLink: str(body.referralLink),
    providerLink: str(body.providerLink),
    rates: { client: rateOf(rates.client), provider: rateOf(rates.provider) },
    clients,
    providers,
    clientCount: num(refs.clientCount) ?? clients.length,
    providerCount: num(refs.providerCount) ?? providers.length,
    simulation: sim && simPrices.length > 0 && num(sim.rateN1) !== null ? { rateN1: num(sim.rateN1)!, prices: simPrices } : null,
  };
}

/* ─────────────────────────────── Affichage ─────────────────────────────── */

const pct = (n: number): string => `${n.toLocaleString('fr-FR')} %`;
const plural = (n: number, one: string, many: string): string => `${n.toLocaleString('fr-FR')} ${n > 1 ? many : one}`;
/** Lot « Pouce », côté client (décision 8) : 4 exemples tout faits (billets vendus et prix servi par le serveur), pas deux réglages. */
const EXAMPLES = [
  { name: 'Petite soirée', count: 50, unitPrice: 2_000 },
  { name: 'Soirée', count: 100, unitPrice: 5_000 },
  { name: 'Concert', count: 500, unitPrice: 5_000 },
  { name: 'Gala', count: 200, unitPrice: 20_000 },
] as const;
const dateFr = (iso: string): string => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Africa/Dakar' });
};

function InviteTile({ kind, link, rate }: { kind: InviteKind; link: string; rate: InviteRate | null }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const provider = kind === 'provider';
  const label = provider ? 'Inviter un prestataire' : 'Inviter un client';
  const Icon = provider ? Store : UserPlus;
  const message = inviteMessage(kind);

  const copy = async (text: string, done: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      lightVibration();
      toast.success(done);
      setTimeout(() => setCopied(false), 2000);
      return true;
    } catch (err) {
      console.error('[portefeuille] copie impossible :', err);
      toast.error('Copie impossible : appuyez longuement sur le lien pour le copier.');
      return false;
    }
  };

  const share = async () => {
    if (!link) return;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Event Village', text: message, url: link });
        return;
      } catch (err) {
        // Partage fermé par la personne : rien à dire ; autre échec : message et lien copiés à la place
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error('[portefeuille] partage impossible :', err);
      }
    }
    await copy(`${message} ${link}`, 'Message et lien copiés : collez-les dans WhatsApp ou un SMS.');
  };

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-muted p-3 sm:p-4" data-invitation={kind}>
      <span className={cn('flex h-10 w-10 items-center justify-center rounded-2xl', provider ? 'bg-warning-soft text-warning-text' : 'bg-primary-soft text-primary-text')} aria-hidden="true">
        <Icon size={20} />
      </span>
      <Button variant={provider ? 'secondary' : 'primary'} fullWidth onClick={() => void share()} disabled={!link}
        leftIcon={<Share2 size={16} aria-hidden="true" />} className="px-2 text-sm sm:text-base">
        {label}
      </Button>
      <p className="text-sm text-muted-foreground">
        {rate
          ? provider
            ? `${pct(rate.level1)} de la part d’Event Village sur ses ventes en ligne, pendant ${plural(rate.months, 'mois', 'mois')}.`
            : `${pct(rate.level1)} de la part d’Event Village sur ses achats en ligne, pendant ${plural(rate.months, 'mois', 'mois')}.`
          : provider ? 'Commission sur ses ventes en ligne.' : 'Commission sur ses achats en ligne.'}
      </p>
      <button type="button" onClick={() => void copy(link, 'Lien copié.')} disabled={!link}
        aria-label={provider ? 'Copier le lien pour inviter un prestataire' : 'Copier le lien pour inviter un client'}
        className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-xl px-2 text-sm font-semibold text-primary-text transition-colors duration-200 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none disabled:opacity-50">
        <IconSwap on={copied} off={<Copy size={16} />} onIcon={<Check size={16} />} />
        {copied ? 'Lien copié' : 'Copier le lien'}
      </button>
    </div>
  );
}

function Simulator({ simulation }: { simulation: NonNullable<ReferralInviteData['simulation']> }) {
  const examples = EXAMPLES.flatMap((e) => {
    const perTicket = simulation.prices.find((p) => p.unitPrice === e.unitPrice)?.perTicket;
    return perTicket === undefined ? [] : [{ ...e, perTicket }];
  });
  const [name, setName] = useState<string>('Soirée');
  const example = examples.find((e) => e.name === name) ?? examples[0];
  if (!example) return null;
  const { count, unitPrice: price } = example;
  const total = Math.round(example.perTicket * count);
  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-4" data-simulateur>
      <div className="flex items-center gap-2">
        <Calculator size={18} className="text-primary-text" aria-hidden="true" />
        <h3 className="text-base font-bold text-foreground-strong">Combien rapporte un prestataire&nbsp;?</h3>
      </div>
      <div role="group" aria-label="Choisir un exemple" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {examples.map((choice) => (
          <button
            key={choice.name}
            type="button"
            aria-pressed={choice === example}
            onClick={() => setName(choice.name)}
            className={cn(
              'ev-press min-h-14 rounded-xl border px-3 py-2 text-left transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              choice === example ? 'border-primary bg-primary-soft text-primary-text' : 'border-border bg-card text-foreground-strong hover:bg-muted',
            )}
          >
            <span className="block text-base font-semibold">{choice.name}</span>
            <span className="block text-sm tabular-nums text-muted-foreground">{choice.count.toLocaleString('fr-FR')} billets à {formatFcfa(choice.unitPrice)}</span>
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-muted p-3 text-base text-foreground-strong" aria-live="polite">
        Si votre prestataire vend {count.toLocaleString('fr-FR')} billets à <span className="tabular-nums">{formatFcfa(price)}</span>, vous gagnez environ{' '}
        <strong key={example.name} className="ev-count-pop inline-block font-bold tabular-nums text-success-text">
          {formatFcfa(total)}
        </strong>.
      </p>
      <p className="text-sm text-muted-foreground">
        Estimation avec les frais d’aujourd’hui : votre commission ({pct(simulation.rateN1)}) porte sur la part d’Event Village, pas sur le prix du billet.
      </p>
    </div>
  );
}

function PeopleList({ title, people, count, provider }: { title: string; people: ReferralPerson[]; count: number; provider: boolean }) {
  return (
    <div className="space-y-2" data-filleuls={provider ? 'prestataires' : 'clients'}>
      <h3 className="text-base font-bold text-foreground-strong">{title} <span className="font-semibold tabular-nums text-muted-foreground">({count.toLocaleString('fr-FR')})</span></h3>
      {people.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-3 text-sm text-muted-foreground">
          {provider ? 'Aucun prestataire invité pour l’instant.' : 'Aucun client invité pour l’instant.'}
        </p>
      ) : (
        <ul className="space-y-2">
          {people.map((p, i) => (
            <li key={`${p.label}-${p.since}-${i}`} className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-muted p-3 text-sm">
              <div className="flex min-w-0 items-center gap-3">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft font-bold text-primary-text">
                  {p.label.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <span className="block truncate font-semibold text-foreground-strong">{p.label}</span>
                  <span className="text-muted-foreground">
                    {dateFr(p.since) ? `Depuis le ${dateFr(p.since)} · ` : ''}{pct(p.rateN1)} pendant {plural(p.months, 'mois', 'mois')}
                  </span>
                </div>
              </div>
              {!p.active ? (
                <Badge variant="neutral" size="sm">Terminé</Badge>
              ) : provider ? (
                <Badge variant={p.validated ? 'success' : 'warning'} size="sm">{p.validated ? 'Dossier validé' : 'Dossier en vérification'}</Badge>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReferralInvite({ data }: { data: ReferralInviteData }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <InviteTile kind="client" link={data.clientLink} rate={data.rates.client} />
        <InviteTile kind="provider" link={data.providerLink} rate={data.rates.provider} />
      </div>
      <p className="text-sm text-muted-foreground">
        Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où
        chaque filleul s’inscrit et ne changent plus ensuite.
      </p>
      {data.simulation && <Simulator simulation={data.simulation} />}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PeopleList title="Clients invités" people={data.clients} count={data.clientCount} provider={false} />
        <PeopleList title="Prestataires invités" people={data.providers} count={data.providerCount} provider />
      </div>
    </div>
  );
}
