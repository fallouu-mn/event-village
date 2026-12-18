/**
 * Lot UX-B (« les écrans », rapport : docs/ux-b-rapport.md) — parcours d'affichage corrigés après l'audit UX,
 * sans base : vérification du numéro avant un transfert, bouton de secours du paiement, total exact dans la
 * barre, panier gardé à la reconnexion, page « Ce service ouvre bientôt », onglets de billets comptés,
 * dates courtes des listes, délai de garde chiffré et liens d'aide. Aucune règle d'argent ni de sécurité ici :
 * seuls des textes, des états d'écran et des branchements d'affichage sont épinglés.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { formatRelativeDayTime } from '../../lib/format';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');

describe('UX-B — transfert de billet vérifié', () => {
    const modal = read('components/tickets/TransferModal.tsx');

    test('la soumission du formulaire n’envoie plus rien : elle ouvre l’écran de vérification', () => {
        assert.match(modal, /setStep\('confirm'\)/, 'étape de confirmation');
        assert.doesNotMatch(modal, /await send\(value\)/, 'l’envoi direct depuis le formulaire a disparu');
        assert.match(modal, /Confirmer et envoyer le billet/, 'bouton de confirmation explicite');
        assert.match(modal, /onClick=\{\(\) => void send\(recipient\.trim\(\)\)\}/, 'la confirmation relance le même envoi');
    });

    test('le numéro destinataire est répété en clair, avec le blocage de 48 h', () => {
        assert.match(modal, /Vous envoyez ce billet au/, 'numéro répété dans le titre');
        assert.match(modal, /sera bloqué 48 h/, 'blocage annoncé avant l’envoi');
        assert.match(modal, /displayRecipient\(recipient\.trim\(\)\)/, 'numéro formaté pour la relecture');
    });

    test('validation alignée sur la règle serveur du transfert, texte unique du glossaire', () => {
        assert.match(modal, /INVALID_SN_PHONE_MESSAGE/, 'texte unique du glossaire §4');
        assert.match(modal, /\/\^\\\+221\\d\{9\}\$\//, 'même règle que le serveur (+221 puis 9 chiffres)');
        assert.doesNotMatch(modal, /8 à 15 chiffres/, 'ancienne forme 8-15 disparue');
    });

    test('onglet renommé « Billets reçus » partout où il est nommé au destinataire', () => {
        assert.match(read('app/tickets/TicketsView.tsx'), /label: 'Billets reçus'/);
        assert.match(read('components/tickets/transfer-whatsapp.ts'), /onglet Billets reçus/);
        assert.match(read('components/tickets/PhoneVerifyDialog.tsx'), /onglet « Billets reçus »/);
    });
});

describe('UX-B — paiement : secours, total exact, panier gardé', () => {
    test('un bouton visible « Confirmer le paiement » appelle la même confirmation que le glissement', () => {
        const bar = read('components/payment/SwipeToPay.tsx');
        assert.match(bar, /Confirmer le paiement/, 'bouton de secours visible');
        assert.match(bar, /onClick=\{confirm\}/, 'même porte que le geste (garde anti-double)');
        assert.match(bar, /disabled=\{blocked\}/, 'grisé avec la même raison de blocage');
        for (const screen of ['components/payment/PaymentModal.tsx', 'components/event-tables/client/PayStep.tsx', 'components/orders/client/tracking/OrderPayPanel.tsx']) {
            assert.match(read(screen), /<SwipeToPay/, `${screen} garde sa barre (le secours vient du composant)`);
        }
    });

    test('le total exact servi par le serveur arrive dans la barre (jamais calculé dans le navigateur)', () => {
        assert.match(read('components/payment/PaymentModal.tsx'), /payableAmount\?: number/, 'prop du montant exact');
        assert.match(read('components/halls/client/HallBookingPanel.tsx'), /payableAmount=\{created\.amount\}/, 'salles : part servie par la réservation');
        assert.match(read('components/halls/client/ReservationDetailView.tsx'), /payableAmount=\{amountOf\(payPart\)\}/, 'salles : parts du détail');
        assert.match(read('components/tables/client/TablePayButton.tsx'), /payableAmount=\{totalAmount\}/, 'tables : total acompte + frais');
        assert.match(read('components/tables/client/BookingConfirmation.tsx'), /totalAmount=\{created\.totalToPay\}/, 'tables : total de la confirmation');
        assert.match(read('components/orders/client/tracking/OrderPayPanel.tsx'), /amountLabel=\{part === 'SOLDE'/, 'solde de commande : reste + frais, jamais présenté comme total exact');
    });

    test('401 : le panier de billets est gardé avant la reconnexion ; les autres services gardent le leur', () => {
        assert.match(read('components/payment/PaymentModal.tsx'), /onReconnectSave/, 'porte de sauvegarde de la modale');
        assert.match(read('components/event-page/EventTicketing.tsx'), /onReconnectSave=\{\(\) => saveCart\(eventId, cart\)\}/, 'billets : sélection gardée 30 min avant reconnexion');
        assert.match(read('components/event-tables/client/PayStep.tsx'), /Se reconnecter — votre choix de table est gardé/, 'tables d’événement : choix gardé sur l’appareil');
        assert.match(read('components/orders/client/tracking/OrderPayPanel.tsx'), /votre commande et votre panier sont gardés/, 'commandes : commande au serveur, panier sur l’appareil');
    });

    test('échec de paiement : bouton « Contacter le support » et référence entière copiable', () => {
        const page = read('app/paiement/[id]/page.tsx');
        assert.match(page, /Contacter le support/, 'bouton support visible');
        assert.match(page, /href="\/aide"/, 'lien vers l’aide');
        assert.match(page, /Copier la référence du paiement/, 'bouton copier libellé');
        assert.match(page, /select-all/, 'référence sélectionnable en entier');
        assert.doesNotMatch(page, /paymentId\.slice\(0, 8\)/, 'référence tronquée disparue');
        assert.doesNotMatch(page, /page Aide : \/aide/, 'adresse à recopier disparue');
    });

    test('conditions : le lien n’est plus dans la case à cocher', () => {
        const terms = read('components/legal/PaymentTerms.tsx');
        assert.match(terms, /J’accepte les conditions générales/, 'case présente');
        assert.doesNotMatch(terms, /<span>J’accepte les <a /, 'lien sorti du libellé de la case');
        assert.match(terms, /Voir les conditions/, 'le lien reste visible juste au-dessus');
    });
});

describe('UX-B — service fermé : vraie page « ouvre bientôt »', () => {
    const LAYOUTS = [
        'app/halls/(catalogue)/layout.tsx',
        'app/tables/(catalogue)/layout.tsx',
        'app/orders/layout.tsx',
        'app/restaurants/[id]/menu/layout.tsx',
        'app/restaurants/[id]/tables/layout.tsx',
        'app/courier/layout.tsx',
        'app/partner/halls/new/layout.tsx',
        'app/partner/halls/[id]/edit/layout.tsx',
        'app/partner/tables/edition/layout.tsx',
        'app/partner/products/layout.tsx',
        'app/partner/orders/layout.tsx',
    ];

    test('les onze layouts gardés rendent la page dédiée au lieu du 404 générique', () => {
        assert.match(read('components/ui/SpecialPage.tsx'), /Ce service ouvre bientôt/);
        for (const file of LAYOUTS) {
            const code = read(file);
            assert.match(code, /return <ServiceSoonContent \/>/, `${file} rend la page dédiée`);
            assert.doesNotMatch(code, /notFound\(\)/, `${file} n’appelle plus notFound()`);
        }
    });

    test('les routes API restent en 404 (le contenu du service reste masqué)', () => {
        assert.match(read('lib/features/flags.ts'), /featureNotFound/);
        assert.match(read('tests/parcours/interrupteurs.test.ts'), /NOT_FOUND_BODY/);
    });

    test('CTA partenaire d’ajout masqués avec mention quand le service est fermé', () => {
        const halls = read('components/halls/partner/HallsListView.tsx');
        assert.match(halls, /Service des salles pas encore ouvert/);
        assert.match(halls, /useFeatureFlags\(\)/);
        const venues = read('components/tables/partner/VenuesListView.tsx');
        assert.match(venues, /Service des tables pas encore ouvert/);
        assert.match(venues, /useFeatureFlags\(\)/);
        const register = read('app/partner/register/page.tsx');
        assert.match(register, /activityServiceClosed\(type, featureFlags\)/, 'inscription : activité fermée signalée, toujours sélectionnable');
    });
});

describe('UX-B — billets et fiche événement', () => {
    test('onglets de Mes billets comptés quand le chiffre est fiable', () => {
        const view = read('app/tickets/TicketsView.tsx');
        assert.match(view, /phase === 'ready' \? \{ count: tickets\.filter\(isActiveUpcoming\)\.length \}/, 'compteur À venir');
        // Lot « Pouce », côté client (modification signalée au rapport) : « Tous » et « Historique » fondus en « Passés »
        assert.doesNotMatch(view, /id: 'tous'/, 'plus d’onglet « Tous »');
        assert.match(view, /id: 'historique', label: 'Passés', \.\.\.\(complete \? \{ count: tickets\.filter\(\(t\) => !isActiveUpcoming\(t\)\)/, 'compteur Passés seulement avec la liste complète');
    });

    test('PDF de la carte : dit qu’il n’a pas de QR (le vrai reçu de paiement reste le lien « Reçu »)', () => {
        const card = read('components/tickets/TicketCard.tsx');
        // Lot « Pouce », côté client (modification signalée au rapport) : ligne du menu « Plus », l'explication est écrite sous le nom (avant : seulement lue)
        assert.match(card, /label: 'Télécharger le billet en PDF',\s*hint: 'Sans QR code : à l’entrée, montrez le numéro du billet/, 'libellé et explication visibles');
        assert.match(card, /href=\{`\/recu\/\$\{receiptPaymentId\}`\}/, 'lien reçu de paiement inchangé');
    });

    test('invitations reçues : plus de messages contradictoires quand le numéro n’est pas confirmé', () => {
        const incoming = read('components/tickets/IncomingTransfers.tsx');
        assert.match(incoming, /data\.phoneVerificationRequired \? null : \(/, 'état vide masqué quand le bandeau « un billet vous attend » est là');
    });

    test('règle hors ligne énoncée de la même façon partout (24 h avant le début)', () => {
        assert.match(read('components/tickets/offline/OfflineStatusBadge.tsx'), /à partir de 24 h avant le début de l’événement/);
        assert.match(read('app/billet/hors-ligne/page.tsx'), /à partir de 24 h avant le début de l’événement/);
        assert.doesNotMatch(read('app/billet/hors-ligne/page.tsx'), /dès la veille de l’événement/);
    });

    test('fiche : frais de service dès le prix, règle de remboursement, suspendu honnête, Signaler à 44 px', () => {
        const ticketing = read('components/event-page/EventTicketing.tsx');
        assert.match(ticketing, /Frais de service en plus/, 'frais visibles dès la fiche');
        assert.match(ticketing, /TICKET_REFUND_LINE/, 'ligne remboursement reprise de la phrase unique');
        assert.match(read('lib/legal/payment-terms.ts'), /export const TICKET_REFUND_LINE/);
        assert.match(read('lib/events/unavailable-event.ts'), /Vos billets ne sont pas annulés/, 'suspendu : sort des billets dit');
        const page = read('app/events/[id]/page.tsx');
        assert.match(page, /min-h-11 items-center font-semibold text-primary-text underline underline-offset-4">Signaler/, 'Signaler en cible de 44 px');
        assert.doesNotMatch(page, /'Proposé par'/, '« Organisateur » est le seul mot');
    });
});

describe('UX-B — devis des services', () => {
    test('salles : estimation du prix de base avant le devis exact, pont vers les conditions générales', () => {
        const panel = read('components/halls/client/HallBookingPanel.tsx');
        assert.match(panel, /Estimation avant frais/, 'estimation honnête (frais en plus, aucun total inventé)');
        assert.match(panel, /Ensuite, au paiement, vous accepterez les conditions générales/);
    });

    test('tables : règle d’annulation et « seul paiement » dans le devis, avant de réserver', () => {
        const panel = read('components/tables/client/BookingPanel.tsx');
        assert.match(panel, /Annulation gratuite jusqu’à \$\{venue\.rules\.cancelFreeHours\} h avant l’heure/, 'règle lue du réglage servi');
        assert.match(panel, /est le seul paiement demandé ici pour réserver/, 'pas de reste à payer caché (le total est l’acompte + frais)');
    });

    test('commandes : un Finaliser sans mode de remise explique pourquoi il est désactivé', () => {
        const cart = read('components/orders/client/menu/CartPanel.tsx');
        assert.match(cart, /menu\.ordering\.modes\.length === 0/, 'branche aucun mode');
        assert.match(cart, /Aucun mode de remise pour le moment/, 'raison écrite près du bouton mort');
    });
});

describe('UX-B — contrôleur et livreur', () => {
    test('activation : message humain, texte de numéro unique, lien d’aide (aucun renvoi possible sans endpoint)', () => {
        const setup = read('app/controller/setup/page.tsx');
        assert.doesNotMatch(setup, /erreur \$\{res\.status\}/, 'plus de code HTTP brut');
        assert.match(setup, /INVALID_SN_PHONE_MESSAGE/, 'texte de numéro du glossaire');
        assert.match(setup, /href="\/aide"/, 'lien d’aide visible');
    });

    test('scanner : onglet Guichet visible mais désactivé avec son motif', () => {
        const scanner = read('app/controller/scanner/page.tsx');
        assert.match(scanner, /\{ id: 'guichet', label: 'Guichet', disabled: !showCounter \}/, 'onglet toujours présent');
        assert.match(scanner, /La vente au guichet est fermée pour le moment sur Event Village\./); // lot « Pouce » (modification signalée au rapport) : mots simples
        assert.match(scanner, /L’organisateur ne vous a pas autorisé à encaisser des espèces/); // lot « Pouce » (modification signalée au rapport)
    });

    test('résultat avec consigne d’entrée : affiché au moins 5 s', () => {
        const scanner = read('app/controller/scanner/page.tsx');
        assert.match(scanner, /entry_instruction \? Math\.max\(autoReturnMs, 5000\)/, 'durée relevée seulement avec une consigne');
    });

    test('saisie manuelle : bouton désactivé lisible ; pas de clavier numérique (numéros alphanumériques)', () => {
        const form = read('components/scan/ManualEntryForm.tsx');
        assert.match(form, /disabled:opacity-75/, 'bouton désactivé moins pâle');
        assert.doesNotMatch(form, /inputMode="numeric"/, 'le numéro TCK-… reste au clavier ordinaire');
    });

    test('caisse et caméra : montants en taille normale, cibles à 44 px', () => {
        assert.match(read('components/scan/ScannerShiftBanner.tsx'), /gap-y-1 text-base/, 'montants de caisse en 16 px');
        assert.match(read('components/shifts/ShiftModals.tsx'), /bg-muted p-4 text-base/, 'montants des modales de caisse en 16 px');
        assert.match(read('components/scan/CameraQrScanner.tsx'), /min-h-11 items-center gap-1\.5 rounded-full bg-scan-tech-bg/, 'pastille d’état à 44 px');
        assert.match(read('components/scan/CameraQrScanner.tsx'), /min-h-11 items-center gap-2 rounded-2xl border border-input bg-scan-tech-bg/, 'torche à 44 px (déjà conforme)');
    });

    test('profil contrôleur : lien « Mes événements » (UX-A) et porte/zone courante', () => {
        const profile = read('app/controller/profile/page.tsx');
        assert.match(profile, />\s*Mes événements\s*</, 'libellé du glossaire (lot UX-A)');
        assert.doesNotMatch(profile, />\s*Mes soirées\s*</, '« soirée » a disparu du lien');
        assert.match(profile, /gateLabels\[a\.id\]/, 'porte/zone affichée par affectation');
        assert.match(read('app/profile/soirees/page.tsx'), /title="Mes événements"/, 'titre de destination cohérent (lot UX-A)');
    });

    test('invitation livreur : date d’invitation dite et confirmation avant de refuser', () => {
        const invite = read('components/orders/courier/CourierInvitation.tsx');
        assert.match(invite, /Invitation reçue le/, 'date servie affichée');
        assert.match(invite, /Refuser cette invitation \?/, 'confirmation sur Refuser');
        assert.match(invite, /onClick=\{\(\) => setDeclineAsk\(true\)\}/, 'Refuser ouvre la confirmation');
        assert.doesNotMatch(invite, /onClick=\{\(\) => void answer\(false\)\}/, 'plus d’envoi direct au clic');
        assert.match(invite, /<ConfirmDialog/, 'confirmation du système de design');
    });
});

describe('UX-B — partenaire', () => {
    test('finances : délai de garde chiffré depuis les réglages du serveur, jamais codé en dur', () => {
        assert.match(read('lib/finance/ledger.ts'), /finance\.payout_delay_hours/, 'réglage du délai lu côté serveur');
        assert.match(read('lib/finance/ledger.ts'), /finance\.payout_hold_enabled/, 'réglage de la garde lu côté serveur');
        const page = read('app/partner/finance/page.tsx');
        assert.match(page, /function holdDelayHint/, 'formulation du délai à l’écran');
        assert.match(page, /après la fin de l’événement/, 'délai relatif à la fin de l’événement');
        assert.match(page, /href="\/aide"/, 'retrait retardé : lien d’aide');
    });

    test('promesse unique sur le téléphone : jamais affiché (profil aligné sur la page publique)', () => {
        assert.match(read('app/partner/profile/page.tsx'), /Il n’est jamais affiché/, 'profil corrigé');
        assert.match(read('app/partner/page-publique/page.tsx'), /ne sont jamais affichés/, 'page publique inchangée (vérité du code)');
    });

    test('abonnement : renouvellement manuel expliqué sur la page', () => {
        assert.match(read('app/partner/subscription/page.tsx'), /Sans renouvellement automatique/, 'renouvellement dit avant de payer');
    });

    test('campagne à 0 destinataire : expliquée dès l’étape des destinataires', () => {
        const composer = read('components/campaigns/PartnerCampaignComposer.tsx');
        const occurrences = composer.match(/reached === 0/g) ?? [];
        assert.ok(occurrences.length >= 2, `au moins l’étape destinataires et l’étape envoi (${occurrences.length})`);
        assert.match(composer, /Aucun client atteint pour le moment/, 'étape 1');
        assert.match(composer, /Aucun destinataire/, 'étape envoi');
    });

    test('tableau des activités : erreur visible avec « Réessayer », jamais un bloc disparu', () => {
        const overview = read('components/partner/ActivitiesOverview.tsx');
        assert.doesNotMatch(overview, /if \(failed\) return null/, 'disparition silencieuse supprimée');
        assert.match(overview, /<ErrorState/, 'état d’erreur affiché');
        assert.match(overview, /onRetry=\{\(\) => void reload\(\)\}/, 'réessai branché');
        assert.match(overview, /useServerData<Overview>\('\/api\/partner\/overview'\)/, 'même lecteur que les autres listes');
    });
});

describe('UX-B — transversal', () => {
    test('dates courtes des listes : aujourd’hui/demain + heure', () => {
        const now = new Date('2026-12-13T10:00:00Z');
        assert.equal(formatRelativeDayTime('2026-12-13T07:15:00Z', now), 'Aujourd’hui 07:15');
        assert.equal(formatRelativeDayTime('2026-12-14T07:15:00Z', now), 'Demain 07:15');
        assert.equal(formatRelativeDayTime('2026-12-12T23:05:00Z', now), 'Hier 23:05');
        assert.equal(formatRelativeDayTime('2026-11-15T20:00:00Z', now), 'dim. 15 nov. 2026 à 20:00');
        assert.equal(formatRelativeDayTime('2026-12-13T09:58:00Z', now), 'Il y a 2 min');
        assert.equal(formatRelativeDayTime('illisible', now), '—');
        assert.match(read('components/layout/NotificationPanel.tsx'), /formatRelativeDayTime/, 'cloche sur le même format');
        assert.match(read('app/notifications/page.tsx'), /formatRelativeDayTime/, 'page notifications sur le même format');
    });

    test('cloche : aperçu non tronqué par un clamp', () => {
        assert.doesNotMatch(read('components/layout/NotificationPanel.tsx'), /line-clamp-3/, 'plus de troncature « …. » dans l’aperçu');
    });

    test('Explorer : tri court et filtres empilés dans la feuille sur petit écran', () => {
        const explore = read('app/explore/ExploreView.tsx');
        assert.match(explore, /\{ value: 'date', label: 'Date' \}/, 'libellé court');
        // Lot « Pouce », côté client (modification signalée) : feuille partagée avec les salles et les tables
        assert.match(explore, /<FiltersSheet\b/, 'ville et tri dans la feuille de filtres (lot design 2b)');
        assert.match(read('components/ui/FiltersSheet.tsx'), /title="Filtres"/);
        assert.match(explore, /<Select\s+label="Ville"/);
        assert.match(explore, /<Select\s+label="Trier par"/);
    });

    test('accueil : étapes visibles aussi sur mobile (segmenté, lot design 2c), formulation vérifiée', () => {
        // Nouvelle direction : la bande de confiance et l'ancien « Comment ça marche » du haut sont retirés ;
        // les étapes vivent dans HowItWorks (segmenté billet), visibles sur mobile comme sur ordinateur.
        const how = read('app/_accueil/HowItWorks.tsx');
        assert.match(how, /Choisissez votre événement et vos billets/, 'formulation UX-A (étape billet)');
        assert.match(how, /Payez par Wave ou Orange Money/, 'paiement Wave ou Orange Money');
        assert.doesNotMatch(how, /type de places/, '« catégorie »/« billets » au lieu de « type de places »');
        const home = read('app/page.tsx');
        assert.doesNotMatch(home, /hidden text-sm leading-snug text-muted-foreground sm:block/, 'phrase de confiance plus masquée sur mobile');
    });

    test('pages d’erreur : lien vers l’aide partout', () => {
        assert.match(read('app/not-found.tsx'), /href="\/aide"/, '404');
        assert.match(read('components/ui/SpecialPage.tsx'), /href="\/aide"/, 'erreur (ErrorContent)');
        assert.match(read('app/global-error.tsx'), /href="\/aide"/, 'erreur racine');
    });

    test('aide contextuelle : refus de scan et lien d’activation', () => {
        assert.match(read('components/scan/ScanResultPanel.tsx'), /tone === 'danger'[\s\S]{0,400}href="\/aide"/, 'refus : lien d’aide dans le résultat');
        assert.match(read('app/activation/page.tsx'), /href="\/aide"/, 'activation : lien d’aide si le lien est refusé');
        assert.match(read('app/activation/page.tsx'), /confirm\.length > 0 && confirm !== password/, 'écart signalé sous « Confirmer »');
    });

    test('wallet, profil, suppression de compte : destination du code dite, « Solde disponible », renvoi du code', () => {
        assert.match(read('app/wallet/page.tsx'), /pas au numéro qui reçoit le retrait/, 'code au numéro du compte, dit avant l’envoi');
        assert.match(read('components/profile/ActivitySummary.tsx'), /label="Solde disponible"/);
        assert.match(read('components/profile/AccountDeletionDialog.tsx'), /Renvoyer le code/, 'renvoi du code pendant la phase SMS');
        assert.match(read('components/profile/AccountDeletionDialog.tsx'), /void sendCode\(\)/, 'renvoi branché sur l’envoi existant');
    });

    test('admin : mots du glossaire (refusé/client, quantités, F CFA) et pilotage « origine »', () => {
        const signals = read('app/admin/signalements/page.tsx');
        assert.match(signals, /label: 'Refusés'/);
        assert.match(signals, /Signalement refusé\./);
        assert.match(signals, /signalées par les clients/);
        assert.match(read('app/admin/events/[id]/page.tsx'), /header: 'Quantité mise en vente'/);
        assert.doesNotMatch(read('lib/admin/support-money.ts'), /\(FCFA\)/, 'exports en F CFA');
        assert.match(read('components/partner/pilotage/SalesTab.tsx'), /title="Par origine"/);
        assert.match(read('components/partner/pilotage/InvitationsTab.tsx'), /INVALID_SN_PHONE_MESSAGE/, 'numéro d’invitation : texte unique');
    });
});
