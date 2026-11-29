/**
 * Lot 12e-1 — relevé de la période en fichier tableur (partenaire et administration) : libellés en français, montants en
 * F CFA (format de cellule « 12 500 F CFA », valeurs telles que servies par la base, jamais recalculées), jamais un code,
 * un identifiant ni une donnée de client (la base n'en sert aucun : comptes, sommes, noms de plats, d'établissements, de
 * partenaires et prénom + initiale des livreurs).
 */
import { buildXlsx, type Cell, type Sheet } from '@/lib/orders/xlsx-writer';
import {
    WATCH_FLAG_LABELS, WEEKDAYS, bucketLongLabel, dayLabel, periodLabel, type OrderStats, type StatsFigures,
} from '@/lib/orders/stats-types';

const amount = (v: number | null | undefined): Cell => ({ v: v ?? null, s: 'amount' });
const int = (v: number | null | undefined): Cell => ({ v: v ?? null, s: 'integer' });
const pct = (v: number | null | undefined): Cell => ({ v: v ?? null, s: 'percent' });
const head = (v: string): Cell => ({ v, s: 'header' });
const bold = (v: string): Cell => ({ v, s: 'bold' });
const note = (v: string): Cell => ({ v, s: 'note' });
const minutes = (v: number | null | undefined): Cell => (v === null || v === undefined ? 'pas encore mesuré' : { v, s: 'integer' });

/** Correctifs après contre-vérification (T2, décision du 29/11) : relevé jusqu'à 10 000 lignes par liste ; au-delà, dit en tête. */
export const STATEMENT_MAX_ROWS = 10_000;
export const LIMIT_NOTICE = 'Relevé limité aux 10 000 premières lignes : choisissez une période plus courte.';

/** Une liste du relevé est-elle coupée ? (totaux servis par la base) */
export function isTruncated(s: OrderStats): boolean {
    const d = s.detail;
    return d.products.top.length < d.products.sold
        || d.products.unsold_names.length < d.products.unsold
        || d.couriers.length < (d.couriers_total ?? d.couriers.length)
        || (s.watch !== undefined && s.watch.items.length < s.watch.venues);
}

function summary(s: OrderStats, audience: 'partner' | 'admin', generatedAt: Date): Sheet {
    const f: StatsFigures = s.figures;
    const p: StatsFigures = s.previous;
    const d = s.detail;
    const o = d.outcomes;
    const scopeVenue = s.scope.venue_name ?? 'Tous les établissements';
    const rows: Cell[][] = [
        [{ v: 'Relevé des commandes', s: 'title' }],
        ...(isTruncated(s) ? [[{ v: LIMIT_NOTICE, s: 'bold' }] as Cell[]] : []),
        [],
        [bold('Partenaire'), s.scope.partner_name ?? 'Toutes les partenaires'],
        [bold('Établissement'), scopeVenue],
        [bold('Période'), `${periodLabel(s.period)} (heure de Dakar)`],
        [bold('Période précédente'), periodLabel({ kind: 'DATES', from: s.period.previous_from, to: s.period.previous_to })],
        [bold('Relevé établi le'), dayLabel(generatedAt.toISOString().slice(0, 10))],
        [],
        [head('Indicateur'), head('Période'), head('Période précédente')],
        ['Commandes reçues', int(f.orders), int(p.orders)],
        ['Commandes remises au client', int(f.handed), int(p.handed)],
        ['Panier moyen (commandes remises)', amount(f.basket), amount(p.basket)],
        ['Ventes en ligne', amount(f.online_sales), amount(p.online_sales)],
        ['Repris sur les ventes pour des remboursements', amount(f.taken_back), amount(p.taken_back)],
        // Correctifs après contre-vérification (T1b, décision du 29/11) : une reprise devenue créance n'est pas déjà reprise
        ['À reprendre sur les prochaines ventes (remboursements)', amount(f.taken_back_debt ?? 0), amount(p.taken_back_debt ?? 0)],
        ['Ventes en ligne nettes', amount(f.online_net), amount(p.online_net)],
        ['Espèces reçues à la remise (hors Event Village)', amount(f.cash), amount(p.cash)],
        ['Remboursements aux clients', amount(f.refunded), amount(p.refunded)],
        ['dont repris sur les ventes de l’établissement', amount(f.refunded_taken_back), amount(p.refunded_taken_back)],
        ['dont à reprendre sur les prochaines ventes', amount(f.refunded_debt ?? 0), amount(p.refunded_debt ?? 0)],
        ['dont pris en charge par Event Village', amount(f.refunded_by_event_village), amount(p.refunded_by_event_village)],
        // T1a : administration seulement (la base ne sert ce chiffre qu'à l'administration)
        ...(audience === 'admin' && s.orphans
            ? [['Paiements remboursés sans commande (payés trop tard ou deux fois)', `${s.orphans.payments} paiement(s)`, null],
               ['Montant de ces paiements, rendu aux clients', amount(s.orphans.refunded), null]] as Cell[][]
            : []),
        [],
        [head('Issue des commandes reçues'), head('Nombre'), head('Part')],
        ['Remises au client', int(o.handed), pct(o.handed_pct)],
        ['En cours', int(o.ongoing), null],
        ['Annulées', int(o.cancelled), pct(o.cancelled_pct)],
        ['dont par le client', int(o.cancelled_client), null],
        ['dont par l’établissement', int(o.cancelled_partner), null],
        ['dont par Event Village', int(o.cancelled_ev), null],
        ['Refusées', int(o.refused), pct(o.refused_pct)],
        ['Sans réponse', int(o.no_response), pct(o.no_response_pct)],
        ['Client absent ou commande non retirée', int(o.absent), pct(o.absent_pct)],
        ['Commandes signalées par le client', int(d.issues.orders), pct(d.issues.orders_pct)],
        [],
        [head('Répartition'), head('Commandes'), head('Part')],
        ['Livraison', int(d.modes.delivery), pct(d.modes.delivery_pct)],
        ['À emporter', int(d.modes.pickup), pct(d.modes.pickup_pct)],
        ['Sur place', int(d.modes.onsite), pct(d.modes.onsite_pct)],
        ['Payées en ligne', int(d.payments.online), pct(d.payments.online_pct)],
        ['Acompte en ligne, reste à la remise', int(d.payments.deposit), pct(d.payments.deposit_pct)],
        ['Payées à la remise', int(d.payments.handover), pct(d.payments.handover_pct)],
        [],
        [head('Temps moyens'), head('Minutes'), head('Commandes mesurées')],
        ['Réponse de l’établissement', minutes(d.times.response_minutes), int(d.times.response_orders)],
        ['Préparation', minutes(d.times.prep_minutes), int(d.times.prep_orders)],
        ['Livraison (départ du livreur → remise)', minutes(d.times.delivery_minutes), int(d.times.delivery_orders)],
        ['Commandes remises plus de 10 minutes après l’heure prévue', int(d.times.late), pct(d.times.late_pct)],
        [],
        [note('Montants en francs CFA. Ventes en ligne : grand livre d’Event Village (paiements des commandes, datés du jour du paiement). '
            + 'Espèces : déclarées à la remise, hors Event Village. Commandes : datées du jour où elles ont été reçues.')],
    ];
    return { name: 'Résumé', widths: [52, 26, 22], rows };
}

function series(s: OrderStats): Sheet {
    const rows: Cell[][] = [[head('Période'), head('Commandes reçues'), head('Commandes remises'), head('Ventes en ligne nettes'), head('Espèces à la remise')]];
    for (const pt of s.detail.series) {
        rows.push([bucketLongLabel(pt.start, s.detail.bucket), int(pt.orders), int(pt.handed), amount(pt.online_net), amount(pt.cash)]);
    }
    return { name: s.detail.bucket === 'HEURE' ? 'Par heure' : 'Par jour', widths: [30, 18, 18, 22, 22], rows };
}

function products(s: OrderStats, audience: 'partner' | 'admin'): Sheet {
    const withVenue = audience === 'admin' && !s.scope.venue_id;
    const rows: Cell[][] = [[head('Plat'), ...(withVenue ? [head('Établissement')] : []), head('Quantité vendue'), head('Montant'), head('Part des quantités')]];
    for (const p of s.detail.products.top) {
        rows.push([p.name, ...(withVenue ? [p.venue_name ?? ''] : []), int(p.quantity), amount(p.amount), pct(p.share_pct)]);
    }
    if (s.detail.products.top.length === 0) rows.push(['Aucun plat remis sur la période.']);
    // Correctifs après contre-vérification (T2) : une liste coupée le dit (totaux servis par la base)
    if (s.detail.products.top.length < s.detail.products.sold) {
        rows.push([note(`${s.detail.products.top.length} premiers plats sur ${s.detail.products.sold} vendus (les plus vendus d’abord).`)]);
    }
    if (s.detail.products.unsold > 0) {
        rows.push([], [head(`Plats jamais commandés sur la période (${s.detail.products.unsold})`)]);
        for (const name of s.detail.products.unsold_names) rows.push([name]);
        if (s.detail.products.unsold_names.length < s.detail.products.unsold) {
            rows.push([note(`${s.detail.products.unsold_names.length} premiers plats jamais commandés sur ${s.detail.products.unsold} (par ordre alphabétique).`)]);
        }
    }
    rows.push([], [note('Plats des commandes remises au client ; montant : prix payé, suppléments compris.')]);
    return { name: 'Plats', widths: withVenue ? [40, 30, 16, 18, 18] : [40, 16, 18, 18], rows };
}

function hours(s: OrderStats): Sheet {
    const header: Cell[] = [head('Jour')];
    for (let h = 0; h < 24; h += 1) header.push(head(`${h} h`));
    const rows: Cell[][] = [header];
    s.detail.heatmap.forEach((line, i) => rows.push([WEEKDAYS[i], ...line.map((n) => int(n))]));
    rows.push([], [note('Commandes reçues par jour de la semaine et par heure, heure de Dakar.')]);
    return { name: 'Heures', widths: [12, ...Array.from({ length: 24 }, () => 6)], rows };
}

function couriers(s: OrderStats): Sheet {
    const rows: Cell[][] = [[head('Livreur'), head('Livraisons'), head('En retard'), head('Part en retard'), head('Clients absents'),
        head('Temps moyen (minutes)'), head('Espèces encaissées'), head('Espèces remises'), head('Espèces à remettre')]];
    for (const c of s.detail.couriers) {
        rows.push([c.name, int(c.deliveries), int(c.late), pct(c.late_pct), int(c.absents), minutes(c.minutes), amount(c.cash), amount(c.remitted), amount(c.to_remit)]);
    }
    if (s.detail.couriers.length === 0) rows.push(['Aucune livraison sur la période.']);
    const couriersTotal = s.detail.couriers_total ?? s.detail.couriers.length;
    if (s.detail.couriers.length < couriersTotal) {
        rows.push([note(`${s.detail.couriers.length} premiers livreurs sur ${couriersTotal} (le plus de livraisons d’abord).`)]);
    }
    rows.push([], [note('En retard : remise plus de 10 minutes après l’heure prévue. Espèces : reste payé à la remise, encaissé par le livreur.')]);
    return { name: 'Livreurs', widths: [24, 12, 12, 14, 14, 18, 18, 18, 18], rows };
}

function venues(s: OrderStats): Sheet | null {
    const w = s.watch;
    if (!w) return null;
    const rows: Cell[][] = [[head('Établissement'), head('Partenaire'), head('Commandes'), head('Refusées ou annulées par l’établissement'),
        head('Sans réponse'), head('Client absent ou non retirée'), head('Signalées'), head('Avec un problème'), head('À surveiller')]];
    for (const v of w.items) {
        rows.push([v.venue_name, v.partner_name, int(v.orders), pct(v.cancelled_pct), pct(v.no_response_pct), pct(v.absent_pct), pct(v.issues_pct),
            pct(v.problems_pct), v.flags.length > 0 ? v.flags.map((f) => WATCH_FLAG_LABELS[f]).join(' ; ') : '']);
    }
    if (w.items.length === 0) rows.push(['Aucune commande sur la période.']);
    if (w.items.length < w.venues) {
        rows.push([note(`${w.items.length} premiers établissements sur ${w.venues} (ceux qui posent problème d’abord).`)]);
    }
    rows.push([], [note(`À surveiller à partir de ${w.min_orders} commandes : refus ou annulations ${w.thresholds.cancelled_pct} % et plus, `
        + `sans réponse ${w.thresholds.no_response_pct} % et plus, absences ${w.thresholds.absent_pct} % et plus, signalements ${w.thresholds.issues_pct} % et plus.`)]);
    return { name: 'Établissements', widths: [32, 28, 12, 18, 14, 16, 12, 16, 44], rows };
}

/** Nom du fichier : releve-commandes-2026-11-01-au-2026-11-28.xlsx */
export function statementFileName(s: OrderStats): string {
    return s.period.from === s.period.to
        ? `releve-commandes-${s.period.from}.xlsx`
        : `releve-commandes-${s.period.from}-au-${s.period.to}.xlsx`;
}

export function statementWorkbook(s: OrderStats, audience: 'partner' | 'admin', generatedAt = new Date()): Buffer {
    const sheets: Sheet[] = [summary(s, audience, generatedAt), series(s), products(s, audience), hours(s), couriers(s)];
    const v = audience === 'admin' ? venues(s) : null;
    if (v) sheets.push(v);
    return buildXlsx(sheets, generatedAt);
}
