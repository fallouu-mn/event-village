# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-finances-retrait-retarde — Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Retardé : l’équipe Event Village s’en occupe.', { exact: true }).visible().first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Retardé : l’équipe Event Village s’en occupe.', { exact: true }).visible().first() with timeout 15000ms
  - waiting for getByText('Retardé : l’équipe Event Village s’en occupe.', { exact: true }).visible().first()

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
  - button "Notifications, 37 non lues": "37"
  - button "Mariama Ndiaye"
- main:
  - heading "Finances" [level=1]
  - paragraph: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
  - link "Statistiques de ventes":
    - /url: /partner/stats
  - button "Actualiser"
  - region "Soldes":
    - heading "Soldes" [level=2]
    - paragraph: Disponible au retrait
    - paragraph: 4 000 F CFA
    - paragraph: Montant que vous pouvez retirer dès maintenant.
    - paragraph: En attente
    - paragraph: 0 F CFA
    - paragraph: Les ventes deviennent disponibles après la fin de l’événement et le délai de garde.
    - paragraph: Retraits en cours
    - paragraph: 6 000 F CFA
    - paragraph: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
    - paragraph: À compenser
    - paragraph: 0 F CFA
    - paragraph: Aucune somme à compenser.
  - region "Demander un retrait":
    - heading "Demander un retrait" [level=2]
    - paragraph: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
    - list "Étapes du retrait":
      - listitem: Demande
      - listitem: Code SMS
      - listitem: Suivi
    - group "Recevoir sur":
      - text: Recevoir sur
      - radio "Wave"
      - text: Wave
      - radio "Orange Money"
      - text: Orange Money
    - text: Numéro Mobile Money qui reçoit le retrait (obligatoire)
    - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)":
      - /placeholder: 77 123 45 67
      - text: 70 000 01 01
    - paragraph: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
    - text: Montant à retirer (F CFA) (obligatoire)
    - textbox "Montant à retirer (F CFA) (obligatoire)":
      - /placeholder: "Ex : 50000"
    - paragraph: "Disponible : 4 000 F CFA. Les frais sont déduits du montant versé."
    - paragraph: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
    - button "Recevoir le code de confirmation"
  - region "Mes retraits":
    - heading "Mes retraits" [level=2]
    - paragraph: Vos 20 dernières demandes.
    - list:
      - listitem:
        - text: Retardé Wave · 77*****67
        - paragraph:
          - text: Demandé le
          - time: dim. 13 déc. 2026 à 15:21
        - paragraph:
          - text: "Retardé : l’équipe Event Village s’en occupe. Vous n’avez rien à faire : un message vous prévient dès le versement."
          - link "Aide et contact":
            - /url: /aide
        - paragraph: 6 000 F CFA
        - paragraph: "Montant que vous recevrez : 5 940 F CFA · frais : 60 F CFA"
  - region "Historique du compte":
    - heading "Historique du compte" [level=2]
    - paragraph: Les 50 dernières écritures, de la plus récente à la plus ancienne.
    - heading "Aucune opération" [level=3]
    - paragraph: Vos ventes en ligne confirmées apparaîtront ici.
- alert
```

# Test source

```ts
  730 |             await extra(c);
  731 |         },
  732 |     };
  733 | }
  734 | 
  735 | /** Requêtes déjà parties vers un chemin d'API, lues dans le minutage des ressources de la page. */
  736 | async function requestsTo(page: Page, pathname: string): Promise<number> {
  737 |     return page.evaluate((p) => performance.getEntriesByType('resource').filter((e) => new URL(e.name).pathname === p).length, pathname);
  738 | }
  739 | 
  740 | // ── Lot 9 ter : zones, portes, liste des invités, stock, versements (contrat 7.1 à 7.4) ──
  741 | 
  742 | /** Clés de la graine v4 (D.3.2, fix(9t.seed), vague F). */
  743 | type Lot9terEventKey = Extract<DemoEventKey, 'zones' | 'dernieresPlaces'>;
  744 | 
  745 | /** Événement de la graine v4 lu par sa clé ; erreur explicite si le seed ne l'a pas écrit (capture rouge). */
  746 | function seedEvent(i: DemoIds | null, key: Lot9terEventKey): DemoEvent {
  747 |     const event: DemoEvent | undefined = ids(i).events[key];
  748 |     if (!event?.id) throw new Error(`[e2e] demo-ids.json : events.${key} absent (graine v4 du lot 9 ter, fix(9t.seed))`);
  749 |     return event;
  750 | }
  751 | 
  752 | /** Plein écran du résultat (CombatFlashOverlay). */
  753 | function scanOverlay(page: Page): Locator {
  754 |     return page.locator('[data-scan-state="result"]');
  755 | }
  756 | 
  757 | /** Jeton scan-used du lot 9 ter (#991B1B, C.2.4), tel que getComputedStyle le rend. */
  758 | const SCAN_USED_RED = 'rgb(153, 27, 27)';
  759 | 
  760 | /** Zones et portes des réponses imposées du scanner : identifiants inconnus de la base (C.6). */
  761 | const ZONE_ENTREE_VIP = { id: '00000000-0000-4000-8000-000000000911', name: 'Entrée VIP', kind: 'ENTREE', implicit: false };
  762 | const ZONE_ENTREE_GENERALE = { id: '00000000-0000-4000-8000-000000000912', name: 'Entrée générale', kind: 'ENTREE', implicit: false };
  763 | const ZONE_CARRE_VIP = { id: '00000000-0000-4000-8000-000000000913', name: 'Carré VIP', kind: 'CONTROLE', implicit: false };
  764 | const GATE_VIP = { id: '00000000-0000-4000-8000-000000000921', name: 'Porte VIP' };
  765 | const GATE_NORD = { id: '00000000-0000-4000-8000-000000000922', name: 'Porte Nord' };
  766 | const GATE_ACCES_CARRE = { id: '00000000-0000-4000-8000-000000000923', name: 'Accès carré' };
  767 | const SCAN_TICKET_VIP = { ...SCAN_TICKET, category: 'VIP' };
  768 | /** Consigne d'entrée de la capture scanner-accepte-consigne (C.6, mot pour mot). */
  769 | const ENTRY_INSTRUCTION_VIP = 'Remettre bracelet doré — orienter vers le carré VVIP';
  770 | 
  771 | /** Texte exact de GATE_REQUIRED au scan (contrat 11.3). */
  772 | const GATE_REQUIRED_MESSAGE = 'Aucune porte ne vous est attribuée : demandez à l’organisateur de vous en attribuer une. Rien n’a été validé.';
  773 | 
  774 | /** Plein écran attendu : résultat, famille de couleur (data-scan-category) et textes exacts de C.2.4. */
  775 | async function expectScanLines(page: Page, category: string, lines: readonly string[]): Promise<void> {
  776 |     const overlay = scanOverlay(page);
  777 |     await expect(overlay, `famille du résultat (C.2.4) : ${category}`).toHaveAttribute('data-scan-category', category);
  778 |     for (const line of lines) {
  779 |         await expect(overlay.getByText(line, { exact: true }).first(), `texte exact du plein écran (C.2.4) : « ${line} »`).toBeVisible();
  780 |     }
  781 | }
  782 | 
  783 | const GUESTS_URL = /\/api\/controller\/scan\/guests$/;
  784 | /** Réponse imposée de POST /api/controller/scan/guests (C.6) : deux billets d'un même invité, identifiants inconnus de la base. */
  785 | const GUEST_SEARCH_STUB = {
  786 |     items: [{
  787 |         guest_name: 'Awa Diop', category: 'VIP', ticket_count: 2,
  788 |         ticket_ids: ['00000000-0000-4000-8000-000000000941', '00000000-0000-4000-8000-000000000942'],
  789 |     }],
  790 |     truncated: false,
  791 | };
  792 | 
  793 | /**
  794 |  * Liste des invités du scanner (C.3.5) : ouverture hors du groupe « Mode de contrôle », saisie des 4 derniers chiffres,
  795 |  * recherche envoyée avec `query` (corps de la route, C.3.4), carte de l'invité de la réponse imposée.
  796 |  */
  797 | async function searchGuestList(page: Page): Promise<void> {
  798 |     await page.getByRole('button', { name: /^liste des invités$/i }).click();
  799 |     await expect(page.getByRole('heading', { name: /^liste des invités$/i })).toBeVisible();
  800 |     await page.getByLabel(/^numéro de l.invité/i).fill('4567');
  801 |     const sent = page.waitForRequest((r) => GUESTS_URL.test(new URL(r.url()).pathname) && r.method() === 'POST');
  802 |     await page.getByRole('button', { name: /^rechercher$/i }).click();
  803 |     const body = (await sent).postDataJSON() as { query?: unknown } | null;
  804 |     expect(body?.query, 'recherche envoyée avec les 4 chiffres saisis (C.3.4)').toBe('4567');
  805 |     await expect(page.getByText('Awa Diop', { exact: true }).first()).toBeVisible();
  806 |     await expect(page.getByText('2 billets', { exact: true }).first()).toBeVisible();
  807 |     await expect(page.getByRole('button', { name: /^choisir/i }), 'un bouton « Choisir » par invité trouvé').toHaveCount(1);
  808 | }
  809 | 
  810 | /** Lot 9 ter (B.6) : retrait en cours depuis 2 h, marqué retardé par le serveur. */
  811 | const TWO_HOURS_AGO = new Date(Date.now() - 2 * 3_600_000).toISOString();
  812 | 
  813 | /** Réponse imposée de GET /api/finance/balance (B.6) : un retrait PROCESSING retardé, identifiant inconnu de la base. */
  814 | function delayedWithdrawalBalance(account: 'ORGANISATEUR' | 'PARRAINAGE'): Record<string, unknown> {
  815 |     return {
  816 |         account_kind: account, available: 4000, pending: 0, next_available_at: null, in_progress: 6000, debt: 0, frozen: 0,
  817 |         withdrawable: 4000, withdrawal_min_amount: 5000, withdrawal_fee_rate: 1, history: [],
  818 |         withdrawals: [{
  819 |             id: '00000000-0000-4000-8000-000000000901', gross_amount: 6000, fee_amount: 60, net_amount: 5940, status: 'PROCESSING',
  820 |             operator: 'WAVE', phone_number: '771234567', withdrawal_method: 'MOBILE_MONEY', created_at: TWO_HOURS_AGO, processed_at: null,
  821 |             rejection_reason: null, effective_status: 'PROCESSING', delayed: true,
  822 |         }],
  823 |     };
  824 | }
  825 | 
  826 | /** Badge « Retardé » et phrase des deux écrans de retraits (0.9). */
  827 | async function delayedWithdrawalReady(page: Page): Promise<void> {
  828 |     await expect(page.getByText('Retardé', { exact: true }).filter({ visible: true }).first(), 'badge « Retardé » (delayed servi par le serveur)').toBeVisible();
  829 |     const phrase = page.getByText('Retardé : l’équipe Event Village s’en occupe.', { exact: true }).filter({ visible: true }).first();
> 830 |     await expect(phrase).toBeVisible();
      |                          ^ Error: expect(locator).toBeVisible() failed
  831 |     // Design 1c (E-03, N-02) + lot UX-B : un retrait retardé n'est jamais dit « Versé » ni « envoyé » ; son montant est « Montant que vous recevrez : … »
  832 |     await expect(page.getByText(/^Montant que vous recevrez : 5\s940\sF\sCFA · frais : 60\sF\sCFA$/).filter({ visible: true }).first(), 'retrait retardé : « Montant que vous recevrez »').toBeVisible();
  833 |     await expect(page.getByText(/^Versé/).filter({ visible: true }), 'retrait retardé : aucun « Versé »').toHaveCount(0);
  834 |     await revealCenter(phrase);
  835 | }
  836 | 
  837 | /**
  838 |  * Fiche admin imposée (B.6) au format d'AdminEventsService.getEventSheet : événement SUSPENDU dont la fin est passée,
  839 |  * seule action « Clore l’événement » avec motif. Identifiants inconnus de la base : une clôture envoyée par erreur ne
  840 |  * toucherait aucun événement réel.
  841 |  */
  842 | const CLOSING_SHEET = {
  843 |     event: {
  844 |         id: '00000000-0000-4000-8000-000000000931', title: 'Festival des Lumières de Saint-Louis', status: 'SUSPENDU',
  845 |         description: 'Trois scènes sur les quais, musiques mandingues et mbalax jusqu’à l’aube.', category: 'FESTIVAL', image_url: null,
  846 |         start_date: '2026-11-01', start_time: '20:00', end_date: '2026-11-02', end_time: '02:00', location: 'Quai Henri Jay', city: 'Saint-Louis',
  847 |         capacity: 800, program: [], practical_info: null, created_at: '2026-10-10T09:00:00.000Z', updated_at: '2026-11-01T18:00:00.000Z',
  848 |     },
  849 |     categories: [{
  850 |         id: '00000000-0000-4000-8000-000000000932', name: 'Standard', description: null, price: 5000, total_quantity: 600,
  851 |         sale_start: null, sale_end: null, max_per_order: 10, sale_online: true, sale_counter: true, is_active: true,
  852 |     }],
  853 |     organizer: {
  854 |         id: '00000000-0000-4000-8000-000000000933', company_name: 'Ndar Événements', commercial_name: null, phone: '+221771234567', email: null,
  855 |         city: 'Saint-Louis', status: 'VALIDE', contact_name: 'Mariama Sall', contact_phone: '+221771234567', contact_email: null,
  856 |     },
  857 |     history: [
  858 |         {
  859 |             id: '00000000-0000-4000-8000-000000000934', old_status: 'PUBLIE', new_status: 'SUSPENDU', actor_role: 'ADMIN', actor_name: 'Ousmane Diallo',
  860 |             reason: 'Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date.', channel: 'TRANSITION', created_at: '2026-11-01T18:00:00.000Z',
  861 |         },
  862 |         {
  863 |             id: '00000000-0000-4000-8000-000000000935', old_status: null, new_status: 'BROUILLON', actor_role: 'PARTENAIRE', actor_name: 'Mariama Sall',
  864 |             reason: null, channel: 'CREATION', created_at: '2026-10-10T09:00:00.000Z',
  865 |         },
  866 |     ],
  867 |     actions: {
  868 |         status: 'SUSPENDU', actions: [{ to: 'TERMINE', label: 'Clore l’événement', reason_required: true }], can_edit: false, can_cancel: false,
  869 |         last_reason: { kind: 'SUSPENSION', reason: 'Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date.', at: '2026-11-01T18:00:00.000Z' },
  870 |     },
  871 |     cancellation: null,
  872 | };
  873 | 
  874 | const ENTRIES_URL = /\/api\/partner\/events\/[^/]+\/pilotage\/entries$/;
  875 | const ENTRIES_GATE_NORD = '00000000-0000-4000-8000-000000000951';
  876 | const ENTRIES_GATE_SUD = '00000000-0000-4000-8000-000000000952';
  877 | const ENTRIES_GATE_CARRE = '00000000-0000-4000-8000-000000000953';
  878 | const ENTRIES_ZONE_GENERALE = '00000000-0000-4000-8000-000000000954';
  879 | const ENTRIES_ZONE_CARRE = '00000000-0000-4000-8000-000000000955';
  880 | /** 30 minutes de débit (heure de Dakar), les 5 dernières à 11 entrées : 2,2 par minute. */
  881 | const ENTRIES_BY_MINUTE = Array.from({ length: 30 }, (_, k) => ({
  882 |     start: `2026-11-07T20:${String(30 + k).padStart(2, '0')}:00`,
  883 |     accepted: k >= 25 ? [2, 3, 2, 2, 2][k - 25] : (k * 3) % 5,
  884 | }));
  885 | /**
  886 |  * PilotageEntries complet d'un événement à zones (D.3.1) : réponse imposée de GET …/pilotage/entries, toutes les clés
  887 |  * actuelles gardées (pilotage_entries) et celles du lot 9 ter (F46, D.1.3). Totaux cohérents : 112 entrées (Porte Nord 64,
  888 |  * Porte Sud 48), 17 refus (zones 14 + 3, motifs 8 + 4 + 3 + 2), 180 attendus (catégories et origines).
  889 |  */
  890 | const ENTRIES_ZONES_STUB = {
  891 |     ok: true, event_id: '00000000-0000-4000-8000-000000000950',
  892 |     total: 112, counter: 4, refused: 17, cash_pending: 0,
  893 |     by_scanner: [
  894 |         { scanner_id: '00000000-0000-4000-8000-000000000961', name: 'Moussa Ndiaye', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Nord', assigned: true, active: true, accepted: 64, refused: 2, incidents: 0, last_activity_at: '2026-11-07T20:58:00.000Z', last_incident_at: null },
  895 |         { scanner_id: '00000000-0000-4000-8000-000000000962', name: 'Aminata Sow', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Sud', assigned: true, active: true, accepted: 48, refused: 12, incidents: 0, last_activity_at: '2026-11-07T20:59:00.000Z', last_incident_at: null },
  896 |         { scanner_id: '00000000-0000-4000-8000-000000000963', name: 'Khady Diouf', role: 'CONTROLEUR', entry_point: null, gate: 'Accès carré', assigned: true, active: true, accepted: 0, refused: 3, incidents: 0, last_activity_at: '2026-11-07T20:57:00.000Z', last_incident_at: null },
  897 |         { scanner_id: '00000000-0000-4000-8000-000000000964', name: 'Cheikh Fall', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Sud', assigned: true, active: false, accepted: 0, refused: 0, incidents: 0, last_activity_at: null, last_incident_at: null },
  898 |     ],
  899 |     by_entry_point: [
  900 |         { entry_point: 'Porte Nord', accepted: 64, refused: 2 },
  901 |         { entry_point: 'Porte Sud', accepted: 48, refused: 12 },
  902 |         { entry_point: 'Accès carré', accepted: 0, refused: 3 },
  903 |     ],
  904 |     by_category: [
  905 |         { category_id: '00000000-0000-4000-8000-000000000971', name: 'SIMPLE', expected: 120, accepted: 70 },
  906 |         { category_id: '00000000-0000-4000-8000-000000000972', name: 'VIP', expected: 45, accepted: 30 },
  907 |         { category_id: '00000000-0000-4000-8000-000000000973', name: 'VVIP', expected: 15, accepted: 12 },
  908 |     ],
  909 |     by_quarter: [
  910 |         { start: '2026-11-07T20:00:00', accepted: 30, refused: 3 },
  911 |         { start: '2026-11-07T20:15:00', accepted: 38, refused: 5 },
  912 |         { start: '2026-11-07T20:30:00', accepted: 26, refused: 6 },
  913 |         { start: '2026-11-07T20:45:00', accepted: 18, refused: 3 },
  914 |     ],
  915 |     refusals_by_reason: [
  916 |         { result: 'invalid', label: 'Billet invalide', count: 8 },
  917 |         { result: 'already_used', label: 'Billet déjà utilisé', count: 4 },
  918 |         { result: 'wrong_zone', label: 'Mauvaise zone', count: 3 },
  919 |         { result: 'not_entered', label: 'Pas encore entré', count: 2 },
  920 |     ],
  921 |     repeated_attempts: [],
  922 |     incidents: [],
  923 |     configured: true,
  924 |     zone_checks: 21,
  925 |     by_zone: [
  926 |         { zone_id: ENTRIES_ZONE_GENERALE, name: 'Entrée générale', kind: 'ENTREE', implicit: false, expected: 180, entered: 112, checked: null, refused: 14 },
  927 |         { zone_id: ENTRIES_ZONE_CARRE, name: 'Carré VIP', kind: 'CONTROLE', implicit: false, expected: 30, entered: null, checked: 21, refused: 3 },
  928 |     ],
  929 |     by_gate: [
  930 |         { gate_key: ENTRIES_GATE_NORD, gate_id: ENTRIES_GATE_NORD, name: 'Porte Nord', zone_id: ENTRIES_ZONE_GENERALE, zone_name: 'Entrée générale', accepted: 64, refused: 2, controllers_assigned: 1, rate_per_minute: 1.4, controllers_active: 1 },
```