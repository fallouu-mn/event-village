# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12d.responsive.spec.ts >> livreur, administration, fermeture, pause, signalement, allergènes · clair (390 et 1 440 px)
- Location: e2e/lot12d.responsive.spec.ts:287:9

# Error details

```
Error: [e2e] order_admin_cancel refusée : {"ok":false,"code":"PAYER_REQUIRED","message":"Choisissez qui prend le remboursement en charge : l’établissement ou Event Village."}
```

# Test source

```ts
  1   | /**
  2   |  * Lot 6 (contrat P3, tâche 6.12) — client service_role du processus Playwright, pour la fumée prolongée
  3   |  * seulement : création du second événement par les RPC (event_create, event_transition), lecture de la
  4   |  * boîte d'envoi. Aucun écran ne l'utilise.
  5   |  *
  6   |  * Garde-fous : `.env.e2e` chargé par e2eConfig(), qui refuse toute URL non locale ; l'URL Supabase est
  7   |  * revérifiée ici (même règle que scripts/e2e/env.mjs:requireLocalUrl) ; la clé vient de `.env.e2e`
  8   |  * (secret aléatoire du run en CI), jamais du code.
  9   |  */
  10  | import { randomInt, randomUUID } from 'node:crypto';
  11  | import { createClient, type SupabaseClient } from '@supabase/supabase-js';
  12  | import { TEST_PASSWORD } from '../../tests/helpers/fixture-data';
  13  | import { e2eConfig, LOCAL_HOSTNAMES } from './env';
  14  | 
  15  | let client: SupabaseClient | null = null;
  16  | 
  17  | export function serviceClient(): SupabaseClient {
  18  |     if (client) return client;
  19  |     const config = e2eConfig();
  20  |     const url = new URL(config.supabaseUrl);
  21  |     if (!LOCAL_HOSTNAMES.has(url.hostname)) {
  22  |         throw new Error(`[e2e] Refus : client service_role vers un hôte non local (${url.hostname}).`);
  23  |     }
  24  |     const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  25  |     if (!key) throw new Error(`[e2e] SUPABASE_SERVICE_ROLE_KEY absente de ${config.envFile} : la fumée prolongée lit la boîte d'envoi par le service_role.`);
  26  |     client = createClient(config.supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } });
  27  |     return client;
  28  | }
  29  | 
  30  | /** RPC `(p jsonb)` attendue `{ ok: true, … }` ; sinon erreur explicite (code et message de la base). */
  31  | export async function rpcOk(fn: string, p: Record<string, unknown>): Promise<Record<string, unknown>> {
  32  |     const { data, error } = await serviceClient().rpc(fn, { p });
  33  |     if (error) throw new Error(`[e2e] ${fn} : ${error.code ?? ''} ${error.message}`);
  34  |     const body = (data ?? null) as Record<string, unknown> | null;
> 35  |     if (!body || body.ok !== true) throw new Error(`[e2e] ${fn} refusée : ${JSON.stringify(data)}`);
      |                                          ^ Error: [e2e] order_admin_cancel refusée : {"ok":false,"code":"PAYER_REQUIRED","message":"Choisissez qui prend le remboursement en charge : l’établissement ou Event Village."}
  36  |     return body;
  37  | }
  38  | 
  39  | /** Identifiant du compte (public.users) d'une adresse du seed de test. */
  40  | export async function userIdByEmail(email: string): Promise<string> {
  41  |     const { data, error } = await serviceClient().from('users').select('id').eq('email', email).maybeSingle();
  42  |     if (error) throw new Error(`[e2e] compte ${email} : ${error.message}`);
  43  |     if (!data?.id) throw new Error(`[e2e] compte ${email} introuvable (seed:test non abouti ?)`);
  44  |     return String(data.id);
  45  | }
  46  | 
  47  | /**
  48  |  * Lot 9 bis (R87, contrat 7.1 acte 2, T10) : identifiant du compte (public.users) d'un numéro, au format +221… ou 221….
  49  |  * Un compte inscrit à l'écran porte l'adresse technique dans users.email : l'adresse saisie attend sa vérification
  50  |  * (users.email_pending), la lecture se fait donc par le numéro, unique.
  51  |  */
  52  | export async function userIdByPhone(phone: string): Promise<string> {
  53  |     const digits = phone.replace(/^\+/, '');
  54  |     const { data, error } = await serviceClient().from('users').select('id').in('phone', [`+${digits}`, digits]);
  55  |     if (error) throw new Error(`[e2e] compte du numéro ${phone} : ${error.message}`);
  56  |     if ((data ?? []).length !== 1) throw new Error(`[e2e] compte du numéro ${phone} : ${(data ?? []).length} compte(s) au lieu d'un`);
  57  |     return String(data![0].id);
  58  | }
  59  | 
  60  | /**
  61  |  * Lot 9 bis (R57, B35) : saisies récentes du mot de passe d'un compte effacées (table password_confirmations, base
  62  |  * LOCALE) : l'action sensible qui suit demande le mot de passe quelle que soit l'heure de la connexion du rôle
  63  |  * (la connexion par mot de passe compte comme une saisie pendant 10 minutes). Préparation, jamais une route.
  64  |  */
  65  | export async function clearPasswordConfirmations(userId: string): Promise<void> {
  66  |     const { error } = await serviceClient().from('password_confirmations').delete().eq('user_id', userId);
  67  |     if (error) throw new Error(`[e2e] saisies récentes du mot de passe de ${userId} : ${error.message}`);
  68  | }
  69  | 
  70  | /**
  71  |  * Lot « Catégories » : saisies vieillies de 11 minutes. L'action sensible qui suit redemande le mot de passe, mais la session
  72  |  * d'administration reste ouverte (12 heures) : les autres tests du même compte, en parallèle, ne sont pas touchés.
  73  |  */
  74  | export async function agePasswordConfirmations(userId: string): Promise<void> {
  75  |     const { error } = await serviceClient().from('password_confirmations').update({ confirmed_at: new Date(Date.now() - 11 * 60_000).toISOString() }).eq('user_id', userId);
  76  |     if (error) throw new Error(`[e2e] saisies du mot de passe de ${userId} : ${error.message}`);
  77  | }
  78  | 
  79  | export interface PublishedEventInput {
  80  |     partnerUserId: string;
  81  |     superadminId: string;
  82  |     title: string;
  83  |     description: string;
  84  |     /** Jour et heure de Dakar (AAAA-MM-JJ, HH:MM:SS). */
  85  |     startDate: string;
  86  |     startTime: string;
  87  |     endDate: string;
  88  |     endTime: string;
  89  |     location: string;
  90  |     city: string;
  91  |     capacity: number;
  92  |     /** Affiche déjà déposée par le partenaire (chemin vérifié par event_poster_path_ok). */
  93  |     imageUrl: string;
  94  |     /** Finition 2a (3) : position du lieu, obligatoire pour soumettre (défaut : Dakar). */
  95  |     latitude?: number;
  96  |     longitude?: number;
  97  |     /** maxPerOrder : limite par compte (défaut 10 ; contrainte 1 à 50). */
  98  |     category?: PublishedCategoryInput;
  99  |     /** Lot 9 ter (D.3.3, amendement 4 de D) : plusieurs catégories, prioritaires sur `category`. */
  100 |     categories?: PublishedCategoryInput[];
  101 | }
  102 | 
  103 | export interface PublishedCategoryInput { name: string; price: number; total: number; maxPerOrder?: number }
  104 | 
  105 | /** Événement créé par event_create au nom du partenaire, soumis, validé par le SUPERADMIN puis publié. */
  106 | export async function createPublishedEvent(input: PublishedEventInput): Promise<string> {
  107 |     const categories = input.categories ?? (input.category ? [input.category] : []);
  108 |     if (categories.length === 0) throw new Error(`[e2e] createPublishedEvent « ${input.title} » : aucune catégorie`);
  109 |     const created = await rpcOk('event_create', {
  110 |         actor_id: input.partnerUserId,
  111 |         event: {
  112 |             title: input.title,
  113 |             category: 'CONCERT',
  114 |             description: input.description,
  115 |             start_date: input.startDate,
  116 |             start_time: input.startTime,
  117 |             end_date: input.endDate,
  118 |             end_time: input.endTime,
  119 |             location: input.location,
  120 |             city: input.city,
  121 |             capacity: input.capacity,
  122 |             image_url: input.imageUrl,
  123 |             latitude: input.latitude ?? 14.6928,
  124 |             longitude: input.longitude ?? -17.4467,
  125 |         },
  126 |         ticket_categories: categories.map((c) => ({ name: c.name, price: c.price, total_quantity: c.total, max_per_order: c.maxPerOrder ?? 10 })),
  127 |     });
  128 |     const eventId = String(created.event_id ?? '');
  129 |     if (!/^[0-9a-f-]{36}$/.test(eventId)) throw new Error(`[e2e] event_create : identifiant absent (${JSON.stringify(created)})`);
  130 |     await rpcOk('event_transition', { event_id: eventId, actor_id: input.partnerUserId, to_status: 'EN_ATTENTE' });
  131 |     await rpcOk('event_transition', { event_id: eventId, actor_id: input.superadminId, to_status: 'VALIDE' });
  132 |     await rpcOk('event_transition', { event_id: eventId, actor_id: input.partnerUserId, to_status: 'PUBLIE' });
  133 |     return eventId;
  134 | }
  135 | 
```