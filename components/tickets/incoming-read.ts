'use client';

/**
 * Lot design 2b (D6, H2 de l'audit) : la lecture des billets reçus sort du composant « Billets reçus » pour que
 * celui-ci ne soit plus chargé au premier écran de Mes billets (import dynamique). Ce module ne contient que
 * la requête et ses types : rien du rendu, donc rien du poids des fenêtres de confirmation.
 * Source : GET /api/tickets/transfers/incoming (transferts en attente vers le numéro VÉRIFIÉ du compte).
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

export const NETWORK_MESSAGE = 'Connexion impossible : vérifiez votre réseau, puis réessayez.';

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
    return { ok: false, message: 'Vos billets reçus ne peuvent pas être affichés pour le moment. Réessayez dans un instant.' };
  }
  if (!res.ok) {
    const message = isRecord(body) && typeof body.error === 'string' && body.error ? body.error : 'Vos billets reçus ne peuvent pas être affichés pour le moment. Réessayez dans un instant.';
    return { ok: false, message };
  }
  if (!isRecord(body) || !Array.isArray(body.items)) {
    console.error('[Billets reçus] réponse sans liste :', body);
    return { ok: false, message: 'Vos billets reçus ne peuvent pas être affichés pour le moment. Réessayez dans un instant.' };
  }
  return {
    ok: true,
    items: body.items.map(toTransfer).filter((t): t is IncomingTransfer => t !== null),
    phoneVerificationRequired: body.phoneVerificationRequired === true,
  };
}
