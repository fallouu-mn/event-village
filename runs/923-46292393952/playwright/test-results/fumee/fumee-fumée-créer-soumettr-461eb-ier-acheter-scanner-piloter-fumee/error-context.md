# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fumee.spec.ts >> fumée : créer, soumettre, valider, publier, acheter, scanner, piloter
- Location: e2e/fumee.spec.ts:99:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: /^notifications$/i })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('dialog', { name: /^notifications$/i }) with timeout 15000ms
  - waiting for getByRole('dialog', { name: /^notifications$/i })

```

```yaml
- banner:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - navigation "Rubriques":
    - link "Accueil":
      - /url: /
    - link "Explorer":
      - /url: /explore
    - link "Mes billets":
      - /url: /tickets
    - link "Portefeuille":
      - /url: /wallet
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications, 4 non lues": "4"
  - button "Awa Client"
- main:
  - region "Vos prochaines sorties au Sénégal":
    - heading "Vos prochaines sorties au Sénégal" [level=1]
    - paragraph: "Concerts, festivals, soirées et rencontres : choisissez votre place, payez avec Wave ou Orange Money et présentez votre billet à l’entrée."
    - search:
      - text: Rechercher un événement
      - searchbox "Rechercher un événement"
      - button "Rechercher"
    - navigation "Raccourcis":
      - list:
        - listitem:
          - link "Aujourd’hui":
            - /url: /explore?quand=aujourdhui
        - listitem:
          - link "Ce week-end":
            - /url: /explore?quand=weekend
        - listitem:
          - link "Cette semaine":
            - /url: /explore?quand=semaine
        - listitem:
          - link "Gratuit":
            - /url: /explore?gratuit=1
  - region "Populaires":
    - heading "Populaires" [level=2]
    - paragraph: Les événements les plus demandés des 7 derniers jours.
    - status: En direct
    - link "Tout voir":
      - /url: /explore
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/17608194-6ad6-49c5-aa10-248620c519a9
          - paragraph: dim. 29 nov. · 18:45
          - paragraph: Dakar · Esplanade de la Corniche Ouest
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival Jazz sur le Fleuve"'
          - paragraph: Festivals
          - heading "Festival Jazz sur le Fleuve" [level=3]:
            - link "Festival Jazz sur le Fleuve":
              - /url: /events/a6330414-adc3-4737-a15a-aa44997d395f
          - paragraph: ven. 11 déc. · 18:00
          - paragraph: Saint-Louis · Quai des Pêcheurs
          - paragraph: Dès 7 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/6b759bb9-ee3e-4dd2-ae6d-dab2215b386d
          - paragraph: ven. 4 déc. · 10:00
          - paragraph: Mbour · Place du Marché Central
          - paragraph: Dès 1 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/df9d3535-87b7-451f-a9b9-5712f86f5ca6
          - paragraph: lun. 30 nov. · 21:00
          - paragraph: Kaolack · Centre culturel régional
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Gala des entrepreneurs du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Gala des entrepreneurs du Saloum" [level=3]:
            - link "Gala des entrepreneurs du Saloum":
              - /url: /events/081d0d5d-e434-497e-a68a-3bb8bf312ea2
          - paragraph: dim. 20 déc. · 19:30
          - paragraph: Kaolack · Salle des Palétuviers
          - paragraph: Dès 10 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/a8c49442-65e2-4153-bad9-9683aac7381f
          - paragraph: lun. 30 nov. · 14:00
          - paragraph: Gorée · Place du Gouvernement
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Dîner-spectacle au bord du Saloum" [level=3]:
            - link "Dîner-spectacle au bord du Saloum":
              - /url: /events/d16800bb-1cf3-441b-8ac2-39523ebdfa2d
          - paragraph: lun. 7 déc. · 20:00
          - paragraph: Foundiougne · Terrasse des Pirogues
          - paragraph: Dès 25 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carnaval des enfants de Saly"'
          - paragraph: Festivals
          - heading "Carnaval des enfants de Saly" [level=3]:
            - link "Carnaval des enfants de Saly":
              - /url: /events/59e03888-5c9c-4bba-9530-efdc81c38d9f
          - paragraph: mar. 29 déc. · 15:00
          - paragraph: Saly · Promenade des Filaos
          - paragraph: Dès 2 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival des rythmes de Casamance"'
          - paragraph: Festivals
          - heading "Festival des rythmes de Casamance" [level=3]:
            - link "Festival des rythmes de Casamance":
              - /url: /events/f579b689-fac9-4d62-95ac-149797b42c16
          - paragraph: ven. 25 déc. · 17:00
          - paragraph: Ziguinchor · Esplanade du Port
          - paragraph: Dès 5 000 F CFA
  - region "Cette semaine":
    - heading "Cette semaine" [level=2]
    - paragraph: Aujourd’hui et les six prochains jours.
    - link "Tout voir (5)":
      - /url: /explore?quand=semaine
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/17608194-6ad6-49c5-aa10-248620c519a9
          - paragraph: dim. 29 nov. · 18:45
          - paragraph: Dakar · Esplanade de la Corniche Ouest
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Fumée — Concert des Parcelles 18.23.22"'
          - paragraph: Concerts & Musique
          - heading "Fumée — Concert des Parcelles 18.23.22" [level=3]:
            - link "Fumée — Concert des Parcelles 18.23.22":
              - /url: /events/4e172047-934c-4102-ac29-b3decb6c9604
          - paragraph: dim. 29 nov. · 20:25
          - paragraph: Dakar · Esplanade des Parcelles Assainies
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/a8c49442-65e2-4153-bad9-9683aac7381f
          - paragraph: lun. 30 nov. · 14:00
          - paragraph: Gorée · Place du Gouvernement
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/df9d3535-87b7-451f-a9b9-5712f86f5ca6
          - paragraph: lun. 30 nov. · 21:00
          - paragraph: Kaolack · Centre culturel régional
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/6b759bb9-ee3e-4dd2-ae6d-dab2215b386d
          - paragraph: ven. 4 déc. · 10:00
          - paragraph: Mbour · Place du Marché Central
          - paragraph: Dès 1 000 F CFA
  - region "Par catégorie":
    - heading "Par catégorie" [level=2]
    - list:
      - listitem:
        - link "Concerts & Musique 7":
          - /url: /explore?categorie=CONCERT
      - listitem:
        - link "Festivals 3":
          - /url: /explore?categorie=FESTIVAL
      - listitem:
        - link "Gastronomie & Tables 1":
          - /url: /explore?categorie=FOOD
      - listitem:
        - link "Salles & Réceptions 2":
          - /url: /explore?categorie=SALLE
    - heading "Concerts & Musique" [level=3]
    - 'link "Tout voir : Concerts & Musique"':
      - /url: /explore?categorie=CONCERT
      - text: Tout voir
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/17608194-6ad6-49c5-aa10-248620c519a9
          - paragraph: dim. 29 nov. · 18:45
          - paragraph: Dakar · Esplanade de la Corniche Ouest
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Fumée — Concert des Parcelles 18.23.22"'
          - paragraph: Concerts & Musique
          - heading "Fumée — Concert des Parcelles 18.23.22" [level=3]:
            - link "Fumée — Concert des Parcelles 18.23.22":
              - /url: /events/4e172047-934c-4102-ac29-b3decb6c9604
          - paragraph: dim. 29 nov. · 20:25
          - paragraph: Dakar · Esplanade des Parcelles Assainies
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/a8c49442-65e2-4153-bad9-9683aac7381f
          - paragraph: lun. 30 nov. · 14:00
          - paragraph: Gorée · Place du Gouvernement
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/df9d3535-87b7-451f-a9b9-5712f86f5ca6
          - paragraph: lun. 30 nov. · 21:00
          - paragraph: Kaolack · Centre culturel régional
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
    - heading "Festivals" [level=3]
    - 'link "Tout voir : Festivals"':
      - /url: /explore?categorie=FESTIVAL
      - text: Tout voir
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival Jazz sur le Fleuve"'
          - paragraph: Festivals
          - heading "Festival Jazz sur le Fleuve" [level=3]:
            - link "Festival Jazz sur le Fleuve":
              - /url: /events/a6330414-adc3-4737-a15a-aa44997d395f
          - paragraph: ven. 11 déc. · 18:00
          - paragraph: Saint-Louis · Quai des Pêcheurs
          - paragraph: Dès 7 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival des rythmes de Casamance"'
          - paragraph: Festivals
          - heading "Festival des rythmes de Casamance" [level=3]:
            - link "Festival des rythmes de Casamance":
              - /url: /events/f579b689-fac9-4d62-95ac-149797b42c16
          - paragraph: ven. 25 déc. · 17:00
          - paragraph: Ziguinchor · Esplanade du Port
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carnaval des enfants de Saly"'
          - paragraph: Festivals
          - heading "Carnaval des enfants de Saly" [level=3]:
            - link "Carnaval des enfants de Saly":
              - /url: /events/59e03888-5c9c-4bba-9530-efdc81c38d9f
          - paragraph: mar. 29 déc. · 15:00
          - paragraph: Saly · Promenade des Filaos
          - paragraph: Dès 2 000 F CFA
    - heading "Gastronomie & Tables" [level=3]
    - 'link "Tout voir : Gastronomie & Tables"':
      - /url: /explore?categorie=FOOD
      - text: Tout voir
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/6b759bb9-ee3e-4dd2-ae6d-dab2215b386d
          - paragraph: ven. 4 déc. · 10:00
          - paragraph: Mbour · Place du Marché Central
          - paragraph: Dès 1 000 F CFA
    - heading "Salles & Réceptions" [level=3]
    - 'link "Tout voir : Salles & Réceptions"':
      - /url: /explore?categorie=SALLE
      - text: Tout voir
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Dîner-spectacle au bord du Saloum" [level=3]:
            - link "Dîner-spectacle au bord du Saloum":
              - /url: /events/d16800bb-1cf3-441b-8ac2-39523ebdfa2d
          - paragraph: lun. 7 déc. · 20:00
          - paragraph: Foundiougne · Terrasse des Pirogues
          - paragraph: Dès 25 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Gala des entrepreneurs du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Gala des entrepreneurs du Saloum" [level=3]:
            - link "Gala des entrepreneurs du Saloum":
              - /url: /events/081d0d5d-e434-497e-a68a-3bb8bf312ea2
          - paragraph: dim. 20 déc. · 19:30
          - paragraph: Kaolack · Salle des Palétuviers
          - paragraph: Dès 10 000 F CFA
  - region "Près de chez vous":
    - heading "Près de chez vous" [level=2]
    - paragraph: Les prochains événements dans votre ville.
    - text: Votre ville
    - combobox "Votre ville":
      - option "Choisir une ville" [disabled] [selected]
      - option "Dakar"
      - option "Foundiougne"
      - option "Gorée"
      - option "Kaolack"
      - option "Mbour"
      - option "Saint-Louis"
      - option "Saly"
      - option "Ziguinchor"
    - heading "Choisissez votre ville" [level=3]
    - paragraph: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
  - region "Partout au Sénégal":
    - heading "Partout au Sénégal" [level=2]
    - paragraph: Les événements à venir, sur la carte du Sénégal.
    - link "Ouvrir la carte":
      - /url: /explore?vue=carte
  - region "Comment ça marche":
    - heading "Comment ça marche" [level=2]
    - list:
      - listitem:
        - paragraph: Wave et Orange Money
        - paragraph: Payez depuis votre téléphone, le billet arrive aussitôt dans « Mes billets ».
      - listitem:
        - paragraph: QR code dynamique
        - paragraph: "Un code renouvelé en continu : une capture d’écran ne passe pas l’entrée."
      - listitem:
        - paragraph: Remboursement automatique
        - paragraph: "Événement annulé : les billets payés en ligne sont remboursés."
  - region "Parrainez vos proches":
    - heading "Parrainez vos proches" [level=2]
    - paragraph:
      - text: "Partagez votre lien de parrainage : vous recevez"
      - strong: 5 %
      - text: de la part d’Event Village sur les achats en ligne de vos filleuls pendant
      - strong: 12 mois
      - text: ", et"
      - strong: 2 %
      - text: sur ceux des personnes qu’ils parrainent.
    - link "Obtenir mon lien":
      - /url: /wallet
  - region "Vous organisez des événements ? Vendez vos billets avec Event Village.":
    - paragraph: Espace organisateur
    - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2]
    - list:
      - listitem: Création et publication de vos événements, validées par notre équipe
      - listitem: Ventes et entrées suivies en direct, contrôleurs et caisses sur place
      - listitem: Fonds versés sur votre compte après l’événement
    - link "Devenir partenaire":
      - /url: /partner/register
  - paragraph: Event Village
  - paragraph: Billetterie et événements au Sénégal.
  - navigation "Liens du pied de page":
    - list:
      - listitem:
        - link "Explorer":
          - /url: /explore
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Devenir partenaire":
          - /url: /partner/register
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
  127 |     return data;
  128 | }
  129 | 
  130 | export function brief(rows: OutboxLine[]): string {
  131 |     return JSON.stringify(rows.map((r) => ({ type: r.type, channel: r.channel, status: r.status, reason: r.reason, user: r.recipient_user_id })));
  132 | }
  133 | 
  134 | /**
  135 |  * Achat par l'interface, comme à l'étape 4, depuis la page publique de l'événement ; renvoie tous les billets émis
  136 |  * (lot 7 : `quantity` billets de la catégorie, pour la fumée prolongée).
  137 |  */
  138 | export async function buyThroughUi(client: Page, eventId: string, category: string, quantity = 1, payerPhone = fumeePayerPhone()): Promise<string[]> {
  139 |     await client.goto(`/events/${eventId}`);
  140 |     for (let i = 0; i < quantity; i++) {
  141 |         await client.getByRole('button', { name: new RegExp(`ajouter un billet ${escapeRe(category)}`, 'i') }).click();
  142 |     }
  143 |     await client.getByRole('button', { name: /^acheter/i }).click();
  144 |     const dialog = client.getByRole('dialog').or(client.getByRole('alertdialog'));
  145 |     await expect(dialog).toBeVisible();
  146 |     // Radio masqué (sr-only) dans son libellé : check({ force: true }) le jugeait parfois hors de l'écran dans la
  147 |     // modale (run 66) ; le clic est envoyé à l'élément, puis la sélection est vérifiée.
  148 |     const wave = dialog.getByRole('radio', { name: /^wave/i });
  149 |     await wave.dispatchEvent('click');
  150 |     await expect(wave).toBeChecked();
  151 |     await dialog.getByLabel(/numéro/i).fill(payerPhone);
  152 |     await dialog.getByRole('button', { name: /payer|confirmer|continuer/i }).last().click();
  153 |     await client.waitForURL(/\/paiement\/[0-9a-f-]{36}/);
  154 |     const succeeded = client.waitForResponse(async (r) => {
  155 |         if (!/\/api\/payments\/[^/]+\/status/.test(r.url()) || !r.ok()) return false;
  156 |         const body = (await r.json()) as { status?: string; ticket_ids?: unknown };
  157 |         return body.status === 'SUCCESS' && Array.isArray(body.ticket_ids) && body.ticket_ids.length > 0;
  158 |     }, { timeout: 45_000 });
  159 |     const done = await fakeServices('/__test/samirpay/complete', { telephone: payerPhone });
  160 |     expect(done.status, `faux SamirPay : ${JSON.stringify(done.json)}`).toBe(200);
  161 |     expect(done.json.webhookStatus, `réponse du webhook réel : ${JSON.stringify(done.json)}`).toBe(200);
  162 |     const status = (await (await succeeded).json()) as { ticket_ids: string[] };
  163 |     await expect(client.getByText('Paiement confirmé')).toBeVisible({ timeout: 45_000 });
  164 |     expect(status.ticket_ids.length, `billets émis par l’achat de ${quantity} billet(s)`).toBe(quantity);
  165 |     return status.ticket_ids;
  166 | }
  167 | 
  168 | // ── Fumée, lot 7 (D81, fumée prolongée) : étapes 8, 10 et 11 à 16 ───────────
  169 | 
  170 | export interface IdentifiedSms { sms: FakeSms; line: SentSmsLine | null }
  171 | 
  172 | /** SMS du faux MTarget identifiés par la boîte d'envoi (provider_message_id = ticket), imprimés [FUMEE-SMS]. */
  173 | export async function identifySms(label: string, received: FakeSms[], names: Record<string, string>): Promise<IdentifiedSms[]> {
  174 |     const lines = await outboxByProviderIds(received.map((m) => m.ticket));
  175 |     const byTicket = new Map(lines.map((l) => [l.provider_message_id, l]));
  176 |     const out = received.map((sms) => ({ sms, line: byTicket.get(sms.ticket) ?? null }));
  177 |     console.log(`[FUMEE-SMS] ${label} : ${out.length} SMS`);
  178 |     for (const { sms, line } of out) {
  179 |         console.log(line
  180 |             ? `[FUMEE-SMS]   ${line.type} · ${line.event_id ? names[line.event_id] ?? `événement ${line.event_id}` : 'sans événement'} · clé ${line.idempotency_key} · ${line.status} · ticket ${sms.ticket} · ${sms.receivedAt}`
  181 |             : `[FUMEE-SMS]   NON IDENTIFIÉ · ticket ${sms.ticket} · ${sms.receivedAt} · « ${sms.message.slice(0, 80)} »`);
  182 |     }
  183 |     return out;
  184 | }
  185 | 
  186 | /** Lot hors ligne d'un billet lu dans IndexedDB (lib/tickets/offline-store.ts : base event-village-offline, magasin lots). */
  187 | export interface StoredLot { ticket_id: string; secret_version: number; prefix: string; step_seconds: number; digits: number; first_counter: number; count: number; codes: string }
  188 | 
  189 | export async function readStoredLots(page: Page, ticketId: string): Promise<StoredLot[]> {
  190 |     return page.evaluate(async (id) => {
  191 |         const db = await new Promise<IDBDatabase>((resolve, reject) => {
  192 |             const r = indexedDB.open('event-village-offline');
  193 |             r.onsuccess = () => resolve(r.result);
  194 |             r.onerror = () => reject(r.error ?? new Error('ouverture de event-village-offline impossible'));
  195 |         });
  196 |         try {
  197 |             if (!db.objectStoreNames.contains('lots')) return [];
  198 |             return await new Promise<StoredLot[]>((resolve, reject) => {
  199 |                 const q = db.transaction('lots', 'readonly').objectStore('lots').index('ticketId').getAll(id);
  200 |                 q.onsuccess = () => resolve((q.result as Array<{ lot: StoredLot }>).map((r) => r.lot));
  201 |                 q.onerror = () => reject(q.error ?? new Error('lecture du magasin lots impossible'));
  202 |             });
  203 |         } finally {
  204 |             db.close();
  205 |         }
  206 |     }, ticketId);
  207 | }
  208 | 
  209 | /** Payload du pas courant calculé depuis un lot (même règle que pickOfflineCode, heure du serveur local ≈ Date.now()). */
  210 | export function payloadFromLot(lot: StoredLot, at = Date.now()): { payload: string; counter: number } {
  211 |     const counter = Math.floor(at / (Number(lot.step_seconds) * 1000));
  212 |     const index = counter - Number(lot.first_counter);
  213 |     if (index < 0 || index >= Number(lot.count)) throw new Error(`pas ${counter} hors du lot du billet ${lot.ticket_id} (premier ${lot.first_counter}, ${lot.count} codes)`);
  214 |     const digits = Number(lot.digits);
  215 |     const code = lot.codes.substr(index * digits, digits);
  216 |     if (!/^\d+$/.test(code)) throw new Error(`code illisible dans le lot du billet ${lot.ticket_id} (pas ${counter})`);
  217 |     return { payload: `${lot.prefix}:${lot.ticket_id}:${code}`, counter };
  218 | }
  219 | 
  220 | export const OFFLINE_CACHE = 'ev-hors-ligne-lot7-1';
  221 | 
  222 | /** Cloche ouverte sur « Mes billets » ; renvoie le panneau (design 1e : fenêtre modale « Notifications », modification signalée). */
  223 | export async function openBell(client: Page): Promise<Locator> {
  224 |     await client.goto('/tickets');
  225 |     await client.getByRole('button', { name: /^notifications/i }).filter({ visible: true }).first().click();
  226 |     const panel = client.getByRole('dialog', { name: /^notifications$/i });
> 227 |     await expect(panel).toBeVisible();
      |                         ^ Error: expect(locator).toBeVisible() failed
  228 |     return panel;
  229 | }
  230 | 
  231 | // ── Scanner : reprise de session (projet terrain, amendement A10) ──────────
  232 | 
  233 | /** Contrôle repris sans repasser par l'écran de choix : même événement, même mode ; caméra : « Reprendre le contrôle ». */
  234 | export async function expectResumed(page: Page, title: string, mode: 'camera' | 'manual', what: string): Promise<void> {
  235 |     await expect(page.getByRole('heading', { level: 1, name: title }), `${what} : même événement repris (barre d'état du scanner)`).toBeVisible({ timeout: 45_000 });
  236 |     await expect(page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i }), `${what} : l'écran de choix n'est pas réaffiché`).toHaveCount(0);
  237 |     const pressed = page.getByRole('button', { name: mode === 'camera' ? /^caméra$/i : /^saisie manuelle$/i });
  238 |     await expect(pressed, `${what} : même mode (${mode === 'camera' ? 'caméra' : 'saisie manuelle'})`).toHaveAttribute('aria-pressed', 'true');
  239 |     if (mode === 'camera') {
  240 |         await expect(page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }), `${what} : écran « Reprendre le contrôle »`).toBeVisible();
  241 |     }
  242 | }
  243 | 
  244 | // ── Recette (contrat 15.5) ─────────────────────────────────────────────────
  245 | 
  246 | /** Onglet d'une page (rôle tab), sélection vérifiée. */
  247 | export async function openTab(page: Page, name: RegExp): Promise<void> {
  248 |     const tab = page.getByRole('tab', { name });
  249 |     await tab.click();
  250 |     await expect(tab).toHaveAttribute('aria-selected', 'true');
  251 | }
  252 | 
  253 | /** Tickets des SMS déjà reçus par ce numéro : repère avant une demande de code. */
  254 | export async function smsSeen(phone: string): Promise<Set<string>> {
  255 |     return new Set((await fakeSmsTo(phone)).map((m) => m.ticket));
  256 | }
  257 | 
  258 | /**
  259 |  * Code à 6 chiffres du dernier SMS reçu par ce numéro depuis le repère. Aucune route de test dans l'application : le code
  260 |  * n'est lu que sur le faux MTarget. Attente plafonnée : l'envoi est synchrone côté application.
  261 |  */
  262 | export async function smsCode(phone: string, seen: ReadonlySet<string>, what: string): Promise<string> {
  263 |     let code = '';
  264 |     await expect.poll(async () => {
  265 |         const fresh = (await fakeSmsTo(phone)).filter((m) => !seen.has(m.ticket));
  266 |         code = fresh.map((m) => /(?<!\d)\d{6}(?!\d)/.exec(m.message)?.[0] ?? '').find(Boolean) ?? '';
  267 |         return code;
  268 |     }, { message: `${what} : code à 6 chiffres reçu par SMS sur le faux MTarget`, timeout: 20_000, intervals: [250, 500, 1000] }).toMatch(/^\d{6}$/);
  269 |     return code;
  270 | }
  271 | 
  272 | /** Code saisi dans OtpInput : le premier champ accepte les 6 chiffres (remplissage automatique du code reçu). */
  273 | export async function fillOtp(page: Page, code: string): Promise<void> {
  274 |     await page.getByRole('textbox', { name: /^chiffre 1 sur 6$/i }).fill(code);
  275 |     await expect(page.getByRole('textbox', { name: /^chiffre 6 sur 6$/i }), 'code réparti sur les 6 champs').toHaveValue(code.slice(-1));
  276 | }
  277 | 
  278 | /** Valeur courante d'un réglage de platform_settings (contrat I1 : { value }). */
  279 | export async function settingValue(key: string): Promise<unknown> {
  280 |     const { data, error } = await serviceClient().from('platform_settings').select('value').eq('key', key).maybeSingle();
  281 |     if (error) throw new Error(`[e2e] réglage ${key} : ${error.message}`);
  282 |     if (!data) throw new Error(`[e2e] réglage ${key} absent de platform_settings`);
  283 |     return (data.value as { value?: unknown } | null)?.value;
  284 | }
  285 | 
  286 | /** Réglage écrit comme la route, par finance_setting_set : remise en état après la recette, jamais une étape du parcours. */
  287 | export async function restoreSetting(key: string, value: unknown, superadminId: string): Promise<void> {
  288 |     const { data, error } = await serviceClient().rpc('finance_setting_set', {
  289 |         p_key: key, p_value: { value }, p_actor: superadminId, p_reason: 'Remise en état après la recette e2e (lot 8).',
  290 |     });
  291 |     if (error) throw new Error(`[e2e] finance_setting_set ${key} : ${error.code ?? ''} ${error.message}`);
  292 |     if ((data as { ok?: boolean } | null)?.ok !== true) throw new Error(`[e2e] finance_setting_set ${key} refusé : ${JSON.stringify(data)}`);
  293 | }
  294 | 
  295 | /**
  296 |  * Boîte d'envoi vidée par la vraie route (Bearer CRON_SECRET, adaptateurs de l'application pointés sur les faux services),
  297 |  * passages répétés jusqu'à ce qu'aucune ligne due ne reste. Même hôte que run-e2e.mjs : le serveur écoute sur 127.0.0.1.
  298 |  */
  299 | export async function drainOutbox(what: string): Promise<number> {
  300 |     const secret = process.env.CRON_SECRET;
  301 |     if (!secret) throw new Error(`CRON_SECRET absente de ${e2eConfig().envFile} : la vraie route de l’envoyeur est protégée`);
  302 |     let total = 0;
  303 |     for (let i = 0; i < 30; i++) {
  304 |         const res = await fetch(`http://127.0.0.1:${new URL(APP_URL).port}/api/cron/notifications-dispatch`, { method: 'GET', headers: { authorization: `Bearer ${secret}` } });
  305 |         const text = await res.text();
  306 |         if (res.status !== 200) throw new Error(`${what} : route de l’envoyeur, HTTP ${res.status} ${text.slice(0, 300)}`);
  307 |         let report: { claimed?: unknown };
  308 |         try {
  309 |             report = JSON.parse(text) as { claimed?: unknown };
  310 |         } catch (err) {
  311 |             throw new Error(`${what} : réponse de l’envoyeur illisible (${err instanceof Error ? err.message : String(err)}) : ${text.slice(0, 300)}`);
  312 |         }
  313 |         const claimed = Number(report.claimed);
  314 |         if (!Number.isInteger(claimed)) throw new Error(`${what} : réponse de l’envoyeur sans « claimed » : ${text.slice(0, 300)}`);
  315 |         if (claimed === 0) {
  316 |             console.log(`[e2e][recette] ${what} : ${total} ligne(s) envoyée(s) par la vraie route`);
  317 |             return total;
  318 |         }
  319 |         total += claimed;
  320 |     }
  321 |     throw new Error(`${what} : lignes encore dues après 30 passages de l’envoyeur (${total} réservées)`);
  322 | }
  323 | 
  324 | const INVARIANTS_SCRIPT = path.join('scripts', 'e2e', 'invariants-run.ts');
  325 | 
  326 | /**
  327 |  * Invariants (a) à (v) sur toute la base locale, boîte d'envoi d'abord vidée par la vraie route (L79) : le script exige de
```