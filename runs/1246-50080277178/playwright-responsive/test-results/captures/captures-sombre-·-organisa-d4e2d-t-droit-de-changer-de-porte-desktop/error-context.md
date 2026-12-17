# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-equipe-portes — Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('tab', { name: /^équipe/i })
Expected: "true"
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('tab', { name: /^équipe/i }) with timeout 30000ms
  - waiting for getByRole('tab', { name: /^équipe/i })

```

```yaml
- complementary:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - button "Replier la barre latérale" [expanded]
  - navigation "Navigation principale":
    - paragraph: Gestion
    - link "Tableau de bord":
      - /url: /partner/dashboard
    - link "Événements":
      - /url: /partner/events
    - link "Équipe":
      - /url: /partner/team
    - paragraph: Outils
    - link "Finances":
      - /url: /partner/finance
    - link "Statistiques":
      - /url: /partner/stats
    - link "Écrire à mes clients":
      - /url: /partner/campagnes
    - link "Scanner les billets":
      - /url: /partner/scan
    - link "Calendrier":
      - /url: /partner/calendar
    - link "Abonnement":
      - /url: /partner/subscription
    - link "Ma page publique":
      - /url: /partner/page-publique
    - link "Avis clients":
      - /url: /partner/avis
    - link "Profil partenaire":
      - /url: /partner/profile
    - link "Retour au site":
      - /url: /
  - link "Mariama Ndiaye Partenaire":
    - /url: /profile
  - button "Se déconnecter"
  - 'button "Mode d''affichage : passer en mode clair"'
- banner:
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications, 37 non lues"
  - button "Mariama Ndiaye"
- main:
  - link "Mes événements":
    - /url: /partner/events
  - text: Validé
  - status: Mis à jour à 15:23
  - heading "Grande soirée du Monument de la Renaissance" [level=1]
  - paragraph: dim. 20 déc. 2026 à 20:00 Esplanade du Monument de la Renaissance, Dakar
  - button "Publier"
  - 'button "Plus : Grande soirée du Monument de la Renaissance"'
  - tablist "Rubriques de l’événement":
    - tab "Aperçu"
    - tab "Ventes"
    - tab "Invitations"
    - tab "Entrées" [selected]
    - tab "Caisse"
  - tabpanel "Entrées":
    - radiogroup "Rubriques de l’onglet Entrées":
      - radio "Passages"
      - radio "Équipe" [checked]
    - region "Équipe de cet événement":
      - heading "Équipe de cet événement" [level=2]
      - paragraph: 1 contrôleur · 1 prêt · 0 en attente
      - status: Mis à jour à 15:23
      - button "Inviter un contrôleur"
      - status:
        - paragraph: Porte sans contrôleur
        - text: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
        - link "Modifier les portes et les couleurs":
          - /url: /partner/events/27e654ca-ce08-4efe-9f57-52909d2583e4/edit?etape=controle
      - group:
        - text: Portes et couleurs
        - list "Portes et couleurs des événements":
          - listitem:
            - paragraph: Grande soirée du Monument de la Renaissance · 20 déc. 2026 à 20:00
            - link "Modifier les portes et les couleurs":
              - /url: /partner/events/27e654ca-ce08-4efe-9f57-52909d2583e4/edit?etape=controle
            - list:
              - listitem:
                - paragraph: Porte Nord · Entrée générale
                - text: "Laisse entrer : SIMPLE , pastille blanc VIP , pastille or VVIP , pastille violet"
              - listitem:
                - paragraph: Porte Sud · Entrée générale
                - text: "Laisse entrer : SIMPLE , pastille blanc VIP , pastille or VVIP , pastille violet"
              - listitem:
                - paragraph: Accès carré · Carré VIP
                - text: "Laisse entrer : VIP , pastille or VVIP , pastille violet"
      - paragraph: Vous (organisatrice) — toutes les portes
      - paragraph: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
      - link "Scanner les billets":
        - /url: /partner/scan
      - region "Contrôleurs de l’équipe":
        - table "Contrôleurs de l’équipe":
          - caption: Contrôleurs de l’équipe
          - rowgroup:
            - row "Contrôleur État Porte et espèces":
              - columnheader "Contrôleur"
              - columnheader "État"
              - columnheader "Porte et espèces"
          - rowgroup:
            - 'row "Mamadou Sall 70 000 01 10 Appeler Mamadou Sall Écrire à Mamadou Sall sur WhatsApp Prêt Actif depuis le 17 déc. 2026 Plus : Mamadou Sall Événements de Mamadou Sall"':
              - cell "Mamadou Sall 70 000 01 10 Appeler Mamadou Sall Écrire à Mamadou Sall sur WhatsApp":
                - paragraph: Mamadou Sall
                - paragraph: 70 000 01 10
                - link "Appeler Mamadou Sall":
                  - /url: tel:+221700000110
                  - text: Appeler
                - link "Écrire à Mamadou Sall sur WhatsApp":
                  - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2020%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                  - text: WhatsApp
              - 'cell "Prêt Actif depuis le 17 déc. 2026 Plus : Mamadou Sall"':
                - text: Prêt
                - paragraph: Actif depuis le 17 déc. 2026
                - 'button "Plus : Mamadou Sall"'
              - cell "Événements de Mamadou Sall":
                - list "Événements de Mamadou Sall":
                  - listitem:
                    - paragraph: "Porte : Porte Nord · Entrée générale"
                    - text: "Laisse entrer : SIMPLE , pastille blanc VIP , pastille or VVIP , pastille violet Sans espèces Aucune entrée"
                    - button "Modifier"
- alert
```

# Test source

```ts
  871  |         last_reason: { kind: 'SUSPENSION', reason: 'Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date.', at: '2026-11-01T18:00:00.000Z' },
  872  |     },
  873  |     cancellation: null,
  874  | };
  875  | 
  876  | const ENTRIES_URL = /\/api\/partner\/events\/[^/]+\/pilotage\/entries$/;
  877  | const ENTRIES_GATE_NORD = '00000000-0000-4000-8000-000000000951';
  878  | const ENTRIES_GATE_SUD = '00000000-0000-4000-8000-000000000952';
  879  | const ENTRIES_GATE_CARRE = '00000000-0000-4000-8000-000000000953';
  880  | const ENTRIES_ZONE_GENERALE = '00000000-0000-4000-8000-000000000954';
  881  | const ENTRIES_ZONE_CARRE = '00000000-0000-4000-8000-000000000955';
  882  | /** 30 minutes de débit (heure de Dakar), les 5 dernières à 11 entrées : 2,2 par minute. */
  883  | const ENTRIES_BY_MINUTE = Array.from({ length: 30 }, (_, k) => ({
  884  |     start: `2026-11-07T20:${String(30 + k).padStart(2, '0')}:00`,
  885  |     accepted: k >= 25 ? [2, 3, 2, 2, 2][k - 25] : (k * 3) % 5,
  886  | }));
  887  | /**
  888  |  * PilotageEntries complet d'un événement à zones (D.3.1) : réponse imposée de GET …/pilotage/entries, toutes les clés
  889  |  * actuelles gardées (pilotage_entries) et celles du lot 9 ter (F46, D.1.3). Totaux cohérents : 112 entrées (Porte Nord 64,
  890  |  * Porte Sud 48), 17 refus (zones 14 + 3, motifs 8 + 4 + 3 + 2), 180 attendus (catégories et origines).
  891  |  */
  892  | const ENTRIES_ZONES_STUB = {
  893  |     ok: true, event_id: '00000000-0000-4000-8000-000000000950',
  894  |     total: 112, counter: 4, refused: 17, cash_pending: 0,
  895  |     by_scanner: [
  896  |         { scanner_id: '00000000-0000-4000-8000-000000000961', name: 'Moussa Ndiaye', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Nord', assigned: true, active: true, accepted: 64, refused: 2, incidents: 0, last_activity_at: '2026-11-07T20:58:00.000Z', last_incident_at: null },
  897  |         { scanner_id: '00000000-0000-4000-8000-000000000962', name: 'Aminata Sow', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Sud', assigned: true, active: true, accepted: 48, refused: 12, incidents: 0, last_activity_at: '2026-11-07T20:59:00.000Z', last_incident_at: null },
  898  |         { scanner_id: '00000000-0000-4000-8000-000000000963', name: 'Khady Diouf', role: 'CONTROLEUR', entry_point: null, gate: 'Accès carré', assigned: true, active: true, accepted: 0, refused: 3, incidents: 0, last_activity_at: '2026-11-07T20:57:00.000Z', last_incident_at: null },
  899  |         { scanner_id: '00000000-0000-4000-8000-000000000964', name: 'Cheikh Fall', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Sud', assigned: true, active: false, accepted: 0, refused: 0, incidents: 0, last_activity_at: null, last_incident_at: null },
  900  |     ],
  901  |     by_entry_point: [
  902  |         { entry_point: 'Porte Nord', accepted: 64, refused: 2 },
  903  |         { entry_point: 'Porte Sud', accepted: 48, refused: 12 },
  904  |         { entry_point: 'Accès carré', accepted: 0, refused: 3 },
  905  |     ],
  906  |     by_category: [
  907  |         { category_id: '00000000-0000-4000-8000-000000000971', name: 'SIMPLE', expected: 120, accepted: 70 },
  908  |         { category_id: '00000000-0000-4000-8000-000000000972', name: 'VIP', expected: 45, accepted: 30 },
  909  |         { category_id: '00000000-0000-4000-8000-000000000973', name: 'VVIP', expected: 15, accepted: 12 },
  910  |     ],
  911  |     by_quarter: [
  912  |         { start: '2026-11-07T20:00:00', accepted: 30, refused: 3 },
  913  |         { start: '2026-11-07T20:15:00', accepted: 38, refused: 5 },
  914  |         { start: '2026-11-07T20:30:00', accepted: 26, refused: 6 },
  915  |         { start: '2026-11-07T20:45:00', accepted: 18, refused: 3 },
  916  |     ],
  917  |     refusals_by_reason: [
  918  |         { result: 'invalid', label: 'Billet invalide', count: 8 },
  919  |         { result: 'already_used', label: 'Billet déjà utilisé', count: 4 },
  920  |         { result: 'wrong_zone', label: 'Mauvaise zone', count: 3 },
  921  |         { result: 'not_entered', label: 'Pas encore entré', count: 2 },
  922  |     ],
  923  |     repeated_attempts: [],
  924  |     incidents: [],
  925  |     configured: true,
  926  |     zone_checks: 21,
  927  |     by_zone: [
  928  |         { zone_id: ENTRIES_ZONE_GENERALE, name: 'Entrée générale', kind: 'ENTREE', implicit: false, expected: 180, entered: 112, checked: null, refused: 14 },
  929  |         { zone_id: ENTRIES_ZONE_CARRE, name: 'Carré VIP', kind: 'CONTROLE', implicit: false, expected: 30, entered: null, checked: 21, refused: 3 },
  930  |     ],
  931  |     by_gate: [
  932  |         { gate_key: ENTRIES_GATE_NORD, gate_id: ENTRIES_GATE_NORD, name: 'Porte Nord', zone_id: ENTRIES_ZONE_GENERALE, zone_name: 'Entrée générale', accepted: 64, refused: 2, controllers_assigned: 1, rate_per_minute: 1.4, controllers_active: 1 },
  933  |         { gate_key: ENTRIES_GATE_SUD, gate_id: ENTRIES_GATE_SUD, name: 'Porte Sud', zone_id: ENTRIES_ZONE_GENERALE, zone_name: 'Entrée générale', accepted: 48, refused: 12, controllers_assigned: 2, rate_per_minute: 0.8, controllers_active: 1 },
  934  |         { gate_key: ENTRIES_GATE_CARRE, gate_id: ENTRIES_GATE_CARRE, name: 'Accès carré', zone_id: ENTRIES_ZONE_CARRE, zone_name: 'Carré VIP', accepted: 0, refused: 3, controllers_assigned: 1, rate_per_minute: 0, controllers_active: 1 },
  935  |     ],
  936  |     by_origin: [
  937  |         { origin: 'ONLINE', label: 'En ligne', expected: 160, entered: 98 },
  938  |         { origin: 'COUNTER', label: 'Guichet', expected: 6, entered: 4 },
  939  |         { origin: 'FREE', label: 'Gratuit', expected: 4, entered: 0 },
  940  |         { origin: 'INVITATION', label: 'Invitation', expected: 10, entered: 10 },
  941  |     ],
  942  |     guest_list: {
  943  |         count: 1,
  944  |         items: [{
  945  |             scan_id: '00000000-0000-4000-8000-000000000981', at: '2026-11-07T20:12:00.000Z', category: 'VIP', gate: 'Porte Nord',
  946  |             zone: 'Entrée générale', controller: 'Moussa Ndiaye', guest_name: 'Awa Diop',
  947  |         }],
  948  |     },
  949  |     rate: { window_minutes: 5, per_minute: 2.2, by_minute: ENTRIES_BY_MINUTE },
  950  |     controllers: { window_minutes: 10, assigned: 4, active: 3 },
  951  |     alert_settings: { threshold: 10, minutes: 5 },
  952  |     alerts: [{ gate_key: 'porte-sud', name: 'Porte Sud', zone_name: 'Entrée générale', refused: 12, window_minutes: 5, threshold: 10 }],
  953  |     computed_at: '2026-11-07T21:00:00.000Z',
  954  | };
  955  | 
  956  | /** Onglet Équipe de l'événement à zones de la graine v4 (organisateur). */
  957  | function zonesTeamPath(i: DemoIds | null): string {
  958  |     return `/partner/events/${seedEvent(i, 'zones').id}?tab=equipe`;
  959  | }
  960  | 
  961  | /**
  962  |  * Finition 2b (B, E-23) : étape « Contrôle à l'entrée » du formulaire de modification de l'événement à zones de la graine
  963  |  * v4 (cible de « Modifier les portes et les couleurs ») ; l'éditeur des zones a quitté l'onglet Équipe.
  964  |  */
  965  | function zonesStepPath(i: DemoIds | null): string {
  966  |     return `/partner/events/${seedEvent(i, 'zones').id}/edit?etape=controle`;
  967  | }
  968  | 
  969  | /** Onglet Équipe ouvert (?tab=equipe). */
  970  | async function teamTabReady(page: Page): Promise<void> {
> 971  |     await expect(page.getByRole('tab', { name: /^équipe/i })).toHaveAttribute('aria-selected', 'true', { timeout: 30_000 });
       |                                                               ^ Error: expect(locator).toHaveAttribute(expected) failed
  972  | }
  973  | 
  974  | /** Éditeur des zones chargé avec les deux zones et les trois portes de la graine v4 (D.3.2), à l'étape du formulaire. */
  975  | async function zonesEditorReady(page: Page): Promise<Locator> {
  976  |     await expect(page.getByRole('heading', { name: /^contrôle à l.entrée \(facultatif\)$/i }), 'étape « Contrôle à l’entrée » ouverte')
  977  |         .toBeVisible({ timeout: 30_000 });
  978  |     const heading = page.getByRole('heading', { name: /^zones et portes$/i });
  979  |     await expect(heading, 'section « Zones et portes » de l’étape « Contrôle à l’entrée »').toBeVisible({ timeout: 30_000 });
  980  |     const zoneNames = page.getByLabel(/^nom de la zone/i);
  981  |     await expect(zoneNames, 'deux zones de la graine v4').toHaveCount(2);
  982  |     await expect(zoneNames.nth(0)).toHaveValue('Entrée générale');
  983  |     await expect(zoneNames.nth(1)).toHaveValue('Carré VIP');
  984  |     await expect(page.getByLabel(/^nom de la porte/i), 'trois portes de la graine v4').toHaveCount(3);
  985  |     return heading;
  986  | }
  987  | 
  988  | // ── Lot 10b : salles de fête (graine v5, DemoIds.halls) ─────────────────────
  989  | 
  990  | /**
  991  |  * Lot 10b : préchargement (next/link) de « Voir le détail » de la notification « Réservation demandée » du client de
  992  |  * démonstration (graine v5) : la page /halls/reservations/<id> répond 404 tant que l'interrupteur des salles est fermé,
  993  |  * ce qui est le cas de toute capture hors des écrans des salles. 404 attendu sur la liste des notifications du client
  994  |  * (modification signalée : constat produit, un lien de notification mène à un service fermé).
  995  |  */
  996  | export const HALL_RESERVATION_PREFETCH = /\/halls\/reservations\/[0-9a-f-]{36}(\?_rsc=[^/]*)?$/;
  997  | 
  998  | function demoHall(i: DemoIds | null, key: DemoHallKey): DemoHall {
  999  |     const hall = ids(i).halls?.[key];
  1000 |     if (!hall?.id) throw new Error(`[e2e] demo-ids.json : halls.${key} absent (graine v5 du lot 10b)`);
  1001 |     return hall;
  1002 | }
  1003 | 
  1004 | /** Titre de niveau 1 au nom exact d'une salle du seed (fiche, réservation, administration). */
  1005 | async function hallHeading(page: Page, name: string): Promise<void> {
  1006 |     await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible({ timeout: 30_000 });
  1007 | }
  1008 | 
  1009 | /** Fiche d'une salle de la partenaire : titre, puis calendrier des réservations chargé. */
  1010 | async function partnerHallSheetReady(c: ScreenContext): Promise<Locator> {
  1011 |     await hallHeading(c.page, demoHall(c.ids, 'validee').name);
  1012 |     const calendar = c.page.locator('#calendrier');
  1013 |     await expect(calendar.getByRole('heading', { level: 2, name: /^calendrier des réservations$/i })).toBeVisible();
  1014 |     await expect(calendar.locator('[aria-busy="true"]'), 'réservations du mois chargées').toHaveCount(0, { timeout: 30_000 });
  1015 |     return calendar;
  1016 | }
  1017 | 
  1018 | /**
  1019 |  * Calendrier de la salle validée ouvert sur le mois de la réservation du client (J+24 au seed : ce mois-ci ou le suivant).
  1020 |  * Jours de Dakar (UTC toute l'année), comme HallCalendar ; la réservation doit figurer dans la liste du mois.
  1021 |  */
  1022 | async function showReservationMonth(c: ScreenContext): Promise<void> {
  1023 |     const calendar = await partnerHallSheetReady(c);
  1024 |     const { id, startDate } = ids(c.ids).halls.reservation;
  1025 |     const now = new Date();
  1026 |     const months = (Number(startDate.slice(0, 4)) - now.getUTCFullYear()) * 12 + (Number(startDate.slice(5, 7)) - 1 - now.getUTCMonth());
  1027 |     for (let k = 0; k < months; k++) await calendar.getByRole('button', { name: /^mois suivant$/i }).click();
  1028 |     await expect(calendar.locator(`a[href="/partner/halls/reservations/${id}"]`), `réservation du ${startDate} dans la liste du mois`).toBeVisible({ timeout: 30_000 });
  1029 |     await expect(calendar.locator('[aria-busy="true"]')).toHaveCount(0);
  1030 |     // Haut du calendrier en haut de la fenêtre (scroll-mt-24 : sous l'en-tête fixe)
  1031 |     await calendar.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  1032 | }
  1033 | 
  1034 | // ── Lot 11b : tables (graine v6, DemoIds.tables) ────────────────────────────
  1035 | 
  1036 | function demoVenue(i: DemoIds | null, key: DemoVenueKey): DemoVenue {
  1037 |     const venue = ids(i).tables?.[key];
  1038 |     if (!venue?.id) throw new Error(`[e2e] demo-ids.json : tables.${key} absent (graine v6 du lot 11b)`);
  1039 |     return venue;
  1040 | }
  1041 | 
  1042 | function demoTableReservation(i: DemoIds | null, key: DemoTableReservationKey): DemoTableReservation {
  1043 |     const r = ids(i).tables?.reservations?.[key];
  1044 |     if (!r?.id) throw new Error(`[e2e] demo-ids.json : tables.reservations.${key} absent (graine v6 du lot 11b)`);
  1045 |     return r;
  1046 | }
  1047 | 
  1048 | /** « 20:00 » → « 20 h », « 19:30 » → « 19 h 30 » (comme hmText de lib/tables/views.ts). */
  1049 | function hmLabel(time: string): string {
  1050 |     const [h, m] = time.split(':');
  1051 |     return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`;
  1052 | }
  1053 | 
  1054 | /** Fiche d'un établissement, choix gardé dans l'adresse (components/tables/client/booking-choice.ts). */
  1055 | function venueSheetPath(i: DemoIds | null, key: DemoVenueKey, choice: Record<string, string>): string {
  1056 |     return `/tables/${demoVenue(i, key).id}?${new URLSearchParams(choice).toString()}`;
  1057 | }
  1058 | 
  1059 | /** Fiche du restaurant : titre, panneau « Réserver une table », pastilles du jour choisi et devis de la base. */
  1060 | async function venueSheetReady(c: ScreenContext): Promise<void> {
  1061 |     await hallHeading(c.page, demoVenue(c.ids, 'restaurant').name);
  1062 |     await expect(c.page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible();
  1063 |     await expect(c.page.getByRole('button', { name: '20 h', exact: true }), 'pastille de 20 h libre').toBeVisible({ timeout: 30_000 });
  1064 |     await expect(c.page.getByText(/^total à payer$/i).first(), 'devis de la base (acompte de 4 personnes)').toBeVisible({ timeout: 30_000 });
  1065 | }
  1066 | 
  1067 | /** Planning du jour d'un établissement : titre, frise du jour chargée. */
  1068 | async function planningReady(c: ScreenContext, key: DemoVenueKey): Promise<void> {
  1069 |     await hallHeading(c.page, demoVenue(c.ids, key).name);
  1070 |     await expect(c.page.locator('#planning-frise'), 'frise du jour').toBeVisible({ timeout: 30_000 });
  1071 | }
```