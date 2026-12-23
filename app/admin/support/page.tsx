'use client';

import React, { useState } from 'react';
import { Search, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { TextInput } from '@/components/ui/Field';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useAuth } from '@/components/providers/AuthProvider';
import { permissionMissingMessage } from '@/lib/admin/permission-labels';
import { errorMessage as apiErrorMessage } from '@/components/partner/fetch-json';
import { formatDate, formatDateTime, formatFcfa } from '@/lib/format';
import { ticketStatusLabel } from '@/lib/tickets/ticket-status';
import { OpenDocumentButton, RefundForClientButton } from '@/components/admin/support/ClientHelpActions';

interface SupportUser {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  status: string;
}

interface SupportTicket {
  id: string;
  ticketNumber: string;
  status: string;
  createdAt: string;
  eventTitle: string;
  eventDate: string | null;
  eventCity: string | null;
  categoryName: string | null;
  buyerName: string;
  buyerPhone: string;
}

/** Réservation de salle ou de table du client (lot « Droits admin — A », C6 et Q3). */
interface SupportReservation {
  id: string;
  placeName: string;
  date: string | null;
  stateLabel: string;
  paidAmount: number;
  canCancel: boolean;
}

interface SearchResult {
  users: SupportUser[];
  tickets: SupportTicket[];
  totalTickets: number;
  hallReservations: SupportReservation[];
  tableReservations: SupportReservation[];
}

/** Réservations de salle ou de table : justificatif (salle) et annulation à la demande du client. */
function ReservationList({ id, title, kind, items, canRefund, onDone }: {
  id: string; title: string; kind: 'halls' | 'tables'; items: SupportReservation[]; canRefund: boolean; onDone: () => Promise<void>;
}) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-lg font-bold tracking-tight text-foreground-strong">{title} ({items.length})</h2>
      <ul className="flex flex-col gap-2">
        {items.map((r) => {
          const about = `${r.placeName}${r.date ? `, le ${formatDate(r.date)}` : ''}`;
          return (
            <li key={r.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="break-words font-semibold text-foreground-strong">{r.placeName}</p>
                <p className="mt-0.5 tabular-nums text-muted-foreground">{[r.date ? formatDate(r.date) : null, r.stateLabel, `payé ${formatFcfa(r.paidAmount)}`].filter(Boolean).join(' · ')}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {kind === 'halls' && (
                  <OpenDocumentButton url={`/api/admin/halls/reservations/${r.id}/pdf`} label="Ouvrir le justificatif" about={about} fallbackName="justificatif-salle.pdf" />
                )}
                {canRefund && r.canCancel && (
                  <RefundForClientButton
                    url={`/api/admin/${kind}/reservations/${r.id}/cancel`}
                    label="Annuler"
                    title="Annuler cette réservation ?"
                    message={r.paidAmount > 0
                      ? `${about}. Le client est remboursé de ${formatFcfa(r.paidAmount)}. Le client et le partenaire sont prévenus que l’administration a annulé, avec votre raison.`
                      : `${about}. Rien n’a été payé. Le client et le partenaire sont prévenus que l’administration a annulé, avec votre raison.`}
                    about={about}
                    confirmLabel={r.paidAmount > 0 ? `Annuler et rembourser ${formatFcfa(r.paidAmount)}` : 'Annuler la réservation'}
                    onDone={onDone}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/**
 * Lot 13g-1 (décision 6) — retrouver les billets d'un client par son téléphone, pour le support.
 * Permission payments.read (la route revérifie) ; chaque recherche est journalisée côté serveur.
 * Lot « Droits admin — A » : ouvrir le billet ou le justificatif du client (C6, motif), rembourser ou annuler à sa demande
 * (Q3, droit refunds.manage, raison fermée et commentaire).
 */
export default function AdminSupportPage() {
  const { hasPermission, isLoading: authLoading } = useAuth();
  const canSearch = !authLoading && hasPermission('payments.read');
  const canRefund = hasPermission('refunds.manage');
  const [phone, setPhone] = useState('');
  const [phase, setPhase] = useState<'idle' | 'loading' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [searchedPhone, setSearchedPhone] = useState('');

  const runSearch = async (wanted: string) => {
    setPhase('loading');
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/support/tickets-by-phone?phone=${encodeURIComponent(wanted)}`, { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(typeof body?.error === 'string' ? body.error : 'Recherche impossible pour le moment.');
      }
      setResult(body as SearchResult);
      setSearchedPhone(wanted);
    } catch (err) {
      setResult(null);
      setErrorMessage(apiErrorMessage(err, 'Recherche impossible pour le moment.'));
    } finally {
      setPhase('idle');
    }
  };

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    void runSearch(phone.trim());
  };
  // Après un remboursement ou une annulation : même recherche relue, statuts à jour
  const refresh = () => runSearch(searchedPhone);

  return (
    <div className="flex flex-col gap-6 pb-16">
      <PageHeader
        title="Support : billets par téléphone"
        description="Retrouvez les billets et les réservations d'un client à partir de son numéro. Chaque recherche est journalisée."
      />

      {!authLoading && !canSearch ? (
        <p className="text-sm text-muted-foreground">{permissionMissingMessage('payments.read')}</p>
      ) : (
        <>
          <Card className="p-4 sm:p-5">
            <form onSubmit={search} className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <TextInput
                label="Numéro de téléphone du client"
                type="tel"
                inputMode="tel"
                autoComplete="off"
                placeholder="77 123 45 67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                fieldClassName="sm:max-w-xs"
              />
              <Button type="submit" variant="primary" leftIcon={<Search size={16} aria-hidden="true" />} isLoading={phase === 'loading'} disabled={phase === 'loading'}>
                Rechercher les billets
              </Button>
            </form>
            <p className="mt-3 text-sm text-muted-foreground">
              Sans le droit « Lire les comptes », les noms sont raccourcis et les numéros masqués.
            </p>
          </Card>

          {errorMessage && (
            <StatusBanner tone="danger" title="Recherche impossible">{errorMessage}</StatusBanner>
          )}

          {result && result.users.length === 0 && (
            <EmptyState
              icon={<Ticket size={28} />}
              title="Aucun compte pour ce numéro"
              description={`Aucun billet ne correspond au numéro recherché${searchedPhone ? ` (${searchedPhone})` : ''}. Vérifiez le numéro avec le client, puis réessayez.`}
            />
          )}

          {result && result.users.length > 0 && (
            <>
              <section aria-labelledby="support-comptes" className="flex flex-col gap-3">
                <h2 id="support-comptes" className="text-lg font-bold tracking-tight text-foreground-strong">
                  Compte{result.users.length > 1 ? 's' : ''} trouvé{result.users.length > 1 ? 's' : ''}
                </h2>
                <ul className="flex flex-col gap-2">
                  {result.users.map((u) => (
                    <li key={u.id} className="rounded-xl border border-border bg-card p-4 text-sm">
                      <p className="font-semibold text-foreground-strong">{u.name} <span className="font-normal text-muted-foreground">· {u.phone}</span></p>
                      {(u.email || u.status) && (
                        <p className="mt-0.5 text-muted-foreground">{[u.email, u.status === 'ACTIF' ? 'Compte actif' : u.status].filter(Boolean).join(' · ')}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="support-billets" className="flex flex-col gap-3">
                <h2 id="support-billets" className="text-lg font-bold tracking-tight text-foreground-strong">
                  Billets ({result.totalTickets})
                </h2>
                {result.tickets.length === 0 ? (
                  <EmptyState icon={<Ticket size={28} />} title="Aucun billet" description="Ce compte n'a encore acheté aucun billet." />
                ) : (
                  <ul className="flex flex-col gap-2">
                    {result.tickets.map((t) => {
                      const statusLabel = ticketStatusLabel(t.status);
                      const about = `billet ${t.ticketNumber || 'sans numéro'}, ${t.eventTitle}`;
                      const refundable = t.status === 'VALIDE';
                      return (
                        <li key={t.id} className="rounded-xl border border-border bg-card p-4 text-sm">
                          <p className="font-semibold text-foreground-strong">{t.eventTitle}</p>
                          <p className="mt-0.5 text-muted-foreground">
                            {[t.eventDate, t.eventCity, t.categoryName].filter(Boolean).join(' · ')}
                          </p>
                          <p className="mt-1 tabular-nums text-muted-foreground">
                            Billet {t.ticketNumber || '—'} · {statusLabel} · acheté le {formatDateTime(t.createdAt)}
                          </p>
                          <p className="text-muted-foreground">{t.buyerName} · {t.buyerPhone}</p>
                          {(t.status === 'VALIDE' || t.status === 'UTILISE') && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              <OpenDocumentButton url={`/api/admin/tickets/${t.id}/pdf`} label="Ouvrir le billet" about={about} fallbackName="billet.pdf" />
                              {canRefund && refundable && (
                                <RefundForClientButton
                                  url={`/api/admin/tickets/${t.id}/refund`}
                                  label="Rembourser"
                                  title="Rembourser ce billet ?"
                                  message={`Le ${about} n’est plus valable. Payé en ligne, il est remboursé sur le compte de paiement du client ; payé en espèces, l’organisatrice rend l’argent. Elle est prévenue que l’administration a agi, avec votre raison.`}
                                  about={about}
                                  confirmLabel="Rembourser le billet"
                                  onDone={refresh}
                                />
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
                {result.totalTickets > result.tickets.length && (
                  <p className="text-sm text-muted-foreground">Affichage des 100 billets les plus récents sur {result.totalTickets}.</p>
                )}
              </section>

              <ReservationList id="support-salles" title="Réservations de salle" kind="halls" items={result.hallReservations} canRefund={canRefund} onDone={refresh} />
              <ReservationList id="support-tables" title="Réservations de table" kind="tables" items={result.tableReservations} canRefund={canRefund} onDone={refresh} />
            </>
          )}

          {phase === 'idle' && !result && !errorMessage && (
            <EmptyState
              icon={<Search size={28} />}
              title="Rechercher un numéro"
              description="Saisissez le numéro du client ci-dessus : ses billets s'afficheront ici."
            />
          )}
        </>
      )}
    </div>
  );
}
