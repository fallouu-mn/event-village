# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/event-village/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Event Village
**Generated:** 2026-11-01 05:08:58
**Category:** Ticketing / Box Office
**Complété :** lot 5 (contrat Q, décisions de l'utilisateur du 31/10/2026). Les sections « Color Palette », « Typography » et « Component Specs » remplacent les propositions du générateur ; les autres sections sont celles générées par ui-ux-pro-max.

---

## Global Rules

### Color Palette

> **Décision de l'utilisateur (31/10/2026) : orange brûlé accessible.** La palette proposée par le
> générateur (bleu nuit et vert) est **écartée** : Event Village garde son identité orange. Les valeurs
> ci-dessous font foi ; elles vivent dans `app/globals.css` (`:root` et `.dark`, canaux « r g b ») et
> sont branchées dans `tailwind.config.ts` (`bg-surface`, `text-fg`, `bg-brand`, `text-on-brand`…).

| Token (classe Tailwind) | Clair | Sombre | Usage |
|---|---|---|---|
| `background` / `card` | `#FAF8F5` / `#FFFFFF` | `#171412` / `#221E1A` | fond de page (neutre chaud, lot design 2a) et cartes, panneaux |
| `surface` (ancien nom, alias) | `#FFFFFF` | `#221E1A` | alias de `card`, ne pas employer dans un fichier nouveau |
| `surface-raised` | `#FFFFFF` | `#1D1D22` | modales, menus (avec ombre) |
| `muted` | `#F4F0E9` | `#2E2822` | puits, filtres, squelettes (chaud) |
| `foreground` / `foreground-strong` | `#44403C` / `#1C1917` | `#EDE6DD` / `#FAF6F0` | texte courant / titres et montants (chauds) |
| `muted-foreground` | `#6F675F` (5,24:1 sur le fond) | `#B8AEA4` (8,41:1) | texte secondaire (chaud) |
| `border` | `#E6DED2` | `#3B342C` | séparateurs décoratifs (chauds) |
| `input` | `#8B8075` (≥ 3:1) | `#9A8B7B` (≥ 3:1) | bord des champs et des cases (WCAG 1.4.11) |
| `ring` | `#C2410C` | `#FB923C` | anneau de focus |
| `scrim` | `#0F172A` | `#000000` | voile des modales (`bg-scrim/60`) |
| `brand` | `#C2410C` | `#C2410C` | fond des boutons primaires (texte blanc 5,18:1) |
| `brand-hover` | `#9A3412` | `#9A3412` | survol du primaire (7,31:1) |
| `on-brand` | `#FFFFFF` | `#FFFFFF` | texte sur `brand` |
| `brand-fg` | `#C2410C` (5,18:1) | `#FB923C` (7,97:1) | texte et liens couleur marque |
| `brand-bg` | `#FFF7ED` | `#2A160C` | fond teinté (onglet actif, pastille d'icône) |
| `brand-decor` | `#FF5722` | `#FF5722` | **décor seulement** : illustrations, halos, filets. Jamais sous du texte ni comme texte (3,2:1 avec le blanc) |
| `on-tone` | `#FFFFFF` | `#FFFFFF` | texte sur un ton plein |
| `success` / `-bg` / `-fg` / `-border` | `#15803D` / `#F0FDF4` / `#166534` / `#BBF7D0` | (plein inchangé) / `#0B2A17` / `#4ADE80` / `#14532D` | succès, publié |
| `warning` / `-bg` / `-fg` / `-border` | `#B45309` / `#FFFBEB` / `#92400E` / `#FDE68A` | (plein inchangé) / `#2B1D07` / `#FBBF24` / `#78350F` | attente ; suspension (`warning` plein) |
| `danger` / `-bg` / `-fg` / `-border` | `#B91C1C` / `#FEF2F2` / `#991B1B` / `#FECACA` | (plein inchangé) / `#2D0F0F` / `#F87171` / `#7F1D1D` | erreur, annulation |
| `info` / `-bg` / `-fg` / `-border` | `#0369A1` / `#F0F9FF` / `#075985` / `#BAE6FD` | (plein inchangé) / `#0A2233` / `#38BDF8` / `#0C4A6E` | validé, information |

- Rampe `brand-50` à `brand-900` (orange, teintes 15° à 34°, luminosité décroissante) : `#FFF7ED`,
  `#FFEDD5`, `#FED7AA`, `#FDBA74`, `#FB923C`, `#F97316`, `#EA580C`, `#C2410C`, `#9A3412`, `#7C2D12`.
  Préférer les tokens sémantiques ; la rampe sert aux illustrations et aux graphiques.
- Un ton plein (`bg-success`, `bg-warning`…) se lit avec `text-on-tone` ; un fond doux (`bg-success-bg`)
  avec `text-success-fg`. Contrastes vérifiés (WCAG 2.x) : tous ≥ 4,5:1, ≥ 6,8:1 pour `-fg` sur `-bg`.
- La couleur ne porte jamais seule l'information : libellé ou icône en plus (pastilles, bandeaux).
- L'ancien dégradé corail (`#FF6A3D` → `#FF3D68`) et `#FF5722` sous du texte blanc ne sont plus admis
  (contraste 2,9 à 3,4:1) : seulement en décor, via `brand-decor`.

#### Résultat plein écran du scanner (lot 7, tâche 7.2, D51)

Jetons `--scan-<x>-bg` / `--scan-<x>-fg` de `app/globals.css`, classes `bg-scan-<x>-bg` et
`text-scan-<x>-fg`. **Mêmes valeurs en clair et en sombre** (jamais redéfinis par `.dark`) ; texte
**≥ 7:1** sur son fond (WCAG AAA, calculé par `tests/parcours/scanner-interface.test.ts`). Seul
`components/scan/CombatFlashOverlay.tsx` les emploie pour le plein écran ; `scan-tech` sert aussi aux fonds
opaques posés sur l'image de la caméra.

| Catégorie | Résultats | Fond / texte | Contraste | Vibration (D50) |
|---|---|---|---|---|
| `accept` (accepte) | valid | `#4ADE80` / `#000000` | 12,05:1 | `[60]` |
| `used` (deja_utilise) | already_used | `#7C2D12` / `#FFFFFF` | 9,37:1 | `[120, 60, 120, 60, 120]` |
| `refuse` (refuse, evenement_annule) | invalid, cancelled, refunded, wrong_event, qr_expired, dynamic_qr_required, manual_entry_refused, payment_required ; event_cancelled, event_suspended (icône distincte) | `#7F1D1D` / `#FFFFFF` | 10,02:1 | `[120, 60, 120, 60, 120]` |
| `window` (hors_fenetre) | event_not_open, event_ended | `#FBBF24` / `#000000` | 12,58:1 | `[250, 100, 250]` |
| `tech` (technique) | rate_limited, network_error, server_error, hors ligne, délai dépassé | `#27272A` / `#FFFFFF` | 14,89:1 | aucune (D47) |

Règles du plein écran : icône ≥ 96 px, titre ≥ 40 px sur mobile, un seul `role="alert"`, jamais la couleur
seule (icône et titre propres à chaque catégorie) ; ni flou, ni ombre portée, ni zoom, ni rebond, ni texte
atténué ; aucun son. Retour automatique au scan : entrée validée selon le réglage de l'appareil (1 / 1,5 /
2 / 3 s, défaut 1,5 s), refus, hors fenêtre et incident 3 s ; un toucher
ferme tout de suite. Thème sombre forcé sur `/controller/*` (D45).

#### Opérateurs de paiement (lot 7, D59)

| Jeton (classe Tailwind) | Valeur | Texte | Contraste |
|---|---|---|---|
| `op-wave` / `on-op-wave` (`bg-op-wave text-on-op-wave`) | `#1DC8F2` | `#000000` | 10,60:1 |
| `op-orange-money` / `on-op-orange-money` (`bg-op-orange-money text-on-op-orange-money`) | `#FF7900` | `#000000` | 7,99:1 |

Couleurs de marque des opérateurs, mêmes valeurs en clair et en sombre ; elles remplacent `bg-[#1DC8F2]`
et `bg-[#FF7900]`. Le nom de l'opérateur reste écrit sur le bouton (jamais la couleur seule).

### Typography

- **Police :** Plus Jakarta Sans, auto-hébergée (`--font-sans`, `app/layout.tsx`). Les polices proposées
  par le générateur (Inter / Playfair Display) sont écartées : pas de changement d'identité au lot 5.
- **Échelle unique (lot design 2a, direction de Fallou) :** titre de page 24–30 px (`text-2xl`/`text-3xl`,
  un seul `<h1>` par écran, `PageHeader`), titre de section/carte 20 px (`text-xl`), texte et contrôles 16 px
  pour les champs (pas de zoom iOS) et 14 px minimum ailleurs (`text-sm`), légendes 14 px atténuées,
  micro 12 px réservé aux pastilles/badges et `<time>`. Montants et chiffres : `tabular-nums` partout.
- **`text-caption` (12 px)** est la **seule** petite taille admise, et seulement dans les badges
  (`Badge`, `StatusBadge`) ou sur un élément `<time>`, `<small>`, `<figcaption>`, `<caption>`,
  `<legend>`, `<text>` (SVG). `text-xs` et `text-[N px]` < 14 px sont interdits dans les fichiers migrés.
- Chiffres : `tabular-nums` dans les indicateurs et les tableaux ; formats de `lib/format.ts`.
- **Police à chasse fixe (lot 8, tâche 8.2 q).** `font-mono` est réservé aux numéros de billets,
  références de transaction et de commande, et codes (OTP, PIN). Partout ailleurs, police normale.
  Montants, compteurs, comptes à rebours, heures et téléphones : `tabular-nums`. Exception : les blocs
  `<pre>` de JSON du journal d'audit. Aucune police à chasse fixe n'est embarquée : `font-mono` retombe
  sur la pile système, donc sur une police différente selon l'appareil. Le contrôle est dans
  `tests/parcours/design-systeme.test.ts` (`MONO_ALLOWED`, nombre exact par fichier).

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Rayons (lot design 2a)

`rounded-lg` 12 px (champs, petits éléments), `rounded-xl` 16 px (cartes), `rounded-2xl` 20 px (grandes cartes, affiches), `rounded-3xl` 24 px (fenêtres, haut des feuilles), `rounded-full` (boutons, pastilles, puces). Valeurs dans `tailwind.config.ts` ; les jetons `--radius*` de `docs/design/jetons.css` disent la même échelle.

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

> Les composants vivent dans `components/ui` ; le CSS d'exemple du générateur est remplacé par ces
> contrats. Tout écran migré les utilise au lieu de réécrire boutons, modales ou onglets.

| Composant | Règles |
|---|---|
| `Button` | Pilules à toutes les tailles (`min-h-11`, lg 56 px) ; variantes resserrées : `primary` (orange plein, texte sombre en md, blanc gras 19 px en lg), `secondary`, `ghost`, `danger` ; `gradient` n'est plus utilisé sur l'accueil (accueil v3 : orange plein partout) ; ailleurs, un seul par page ; focus anneau double ; `isLoading` → `aria-busy` + `Spinner` partagé |
| `LinkButton` | `next/link` stylé en bouton (classes de `buttonClasses`) ; remplace tout `<Link><Button>` |
| `IconButton` | `aria-label` obligatoire dans le type ; 44 × 44 ; icône `aria-hidden` |
| `Modal` | `role="dialog"`, `aria-modal`, `aria-labelledby`, focus initial, piège de focus, focus restitué, Escape (sauf `busy`), bouton Fermer 44 px toujours présent, verrou de défilement compté (modales imbriquées) ; options `bare` (sans barre de titre : plein écran sous `lg`, recherche) et `dropdownOnDesktop` (dès `lg`, ancrée sous l'en-tête, hauteur bornée) du lot design 2c |
| `ConfirmDialog` | sur `Modal` ; `children` (impact), `requireText` (retaper le titre, comparé après trim), `isLoading` bloque la fermeture |
| `ReasonDialog` | motif obligatoire d'au moins 3 caractères (`MIN_REASON_LENGTH`), `Textarea` étiqueté avec compteur |
| `StatusBadge` | `domain="event"` ; libellé, ton, description lus dans `EVENT_STATUS_META` (`lib/events/event-status.ts`) ; casse de phrase, jamais `uppercase` ; valeur inconnue → « Statut inconnu » |
| `KpiCard` / `KpiCardSkeleton` | `label`, `value` (déjà formatée), `hint`, `tone`, `icon`, `loading` ; aucun calcul dans le navigateur ; `compact` (lot design 2c) : pastille d'icône à gauche, libellé puis valeur en `text-xl`, pour les tableaux de l'administration |
| `Tabs` (+ `TabPanel`, `useTabParam`, `reserveCountSpace`) | `tablist` / `tab`, `aria-selected`, tabulation itinérante, flèches, Début / Fin, compteur ; défilement interne ; `reserveCountSpace` réserve la largeur des compteurs pas encore connus (aucun saut) ; état dans `?tab=` |
| `Checkbox` | Case native de 24 px dans une zone de 44 px, libellé lié, aide/erreur reliées, état indéterminé ; remplace les cases copiées dans les écrans |
| `RadioGroup` | Choix exclusif : lignes à radios natives (flèches natives) ou pilules `radiogroup` à tabulation itinérante ; erreur reliée |
| `SegmentedControl` | Choix segmenté 2–4 valeurs (« Au mois / Au trimestre »), `radiogroup`, flèches |
| `SearchField` | Recherche pilule : icône, bouton effacer 44 px, même contrat que `Field` |
| `DateField` / `DayStrip` | Date native habillée (aide au format français) ; rangée de jours défilante aimantée, jours fermés atténués |
| `Spinner` | Unique indicateur circulaire (16–40 px), rotation bornée par la config d'animation, coupée si « réduire les animations » |
| `CountBadge` | Compteur de non-lues, sur la cloche seulement (lot design 2a) ; pulsation unique à chaque nouveau nombre |
| `ProgressBar` | Barre de progression (`progressbar`, 8 px, tons sur jetons) |
| `Stepper` | Étapes numérotées (coche = finie, plein = courante), libellé de l'étape courante sur téléphone (`caption`), nom de la liste (`label`), retour arrière optionnel ; seul indicateur d'étapes (inscriptions, campagnes, lot design 2c) |
| `CardImage` | Image de carte au format réservé (16/10 photos, 4/5 affiches…), fond tenu pendant le chargement, fondu d'arrivée, `sizes` explicite obligatoire ; `as="span"` dans un texte, `children` pour les badges posés dessus ; pas de fondu sur une image prioritaire (lot design 2c : salles, restaurants, plats, billets, réservations, page publique) |
| `PhotoCard` | Carte-photo (vitrine ; l'accueil v3 a ses propres cartes, `app/_accueil`) : photo de `public/accueil/`, voile de marque, titre gras et aide en blanc dans la moitié basse ; tout est un seul lien ; jamais prioritaire ; zoom 200 ms au toucher ; aucun JavaScript |
| `HapticTouch` | Îlot unique de la page : vibration de 12 ms au toucher d'un élément `data-ev-haptic`, Android seulement, rien en mouvement réduit |
| `Gallery` | Galerie partagée : snap au doigt, flèches/clavier, points, vignettes (≥ sm), plein écran avec zoom (`Modal` en mode plein écran) |
| `BottomNav` | Barre du bas PLATE (< 1024 px) : fond `--nav-bar`, filet supérieur, 64 px + zone sûre, libellés sur une ligne ; client = Accueil · Explorer · Billets · Favoris · Portefeuille ; aucun compteur (la cloche seule) ; absente quand une barre d'action l'occupe (formulaire, achat) |
| `Pagination` | `<nav aria-label>`, Précédent / « Page X sur Y » / Suivant, 44 px |
| `PageHeader` | `<h1>`, description, actions en `flex-wrap`, lien de retour |
| `MoreMenu` (`MoreSheet`) | « Plus » (« Gérer » dans l'administration) : toutes les actions secondaires d'une carte, d'une ligne ou d'un écran ; feuille du bas au téléphone, liste sous le bouton au-delà, lignes de 48 px, flèches et Échap ; `about` = ce que vise le menu (lu après le nom du bouton) ; jamais pour une seule action (bouton direct) |
| `ActionBar` | Action principale en barre fixe en bas (< 1024 px), les mêmes actions dans `PageHeader` au-delà ; `form` : barre d'enregistrement d'un formulaire long, à toutes les largeurs. Elle remplace la barre du bas (`data-form-action-bar`) : une seule barre fixe à la fois |
| `PriceBar` | Réservation ou paiement (< 1024 px) : ce qu'est le montant, le montant, un seul bouton ; posée sur `ActionBar`. Tant qu'il manque un choix, le bouton y mène (`lib/ui/amener.ts`) au lieu d'être grisé |
| `FormBar` | Bouton d'un formulaire dans la page : barre fixe < 1024 px, à sa place au-delà ; `fixed={false}` tant qu'il n'y a rien à enregistrer |
| `BarRoom` | À poser dans toute barre fixe : efface « Navigation rapide », donne à la page la hauteur réelle de la barre (`--ev-barre`), suit le clavier (`--ev-clavier`, `lib/ui/clavier.ts`) |
| `FiltersSheet`, `FiltersButton` (`FilteredSearch`) | Feuille de filtres commune (Explorer, salles, tables) : nombre de filtres actifs sur le bouton, « Tout effacer » et « Voir les résultats » en pied |
| `FloatingAction` | « Créer », « Inviter », « Ajouter » d'une liste : bouton flottant en bas à droite (< 1024 px), au-dessus de la barre du bas ; en tête de page au-delà |
| `FoldSection` | Section repliée (`<details>` natif) : titre et état en une ligne (« Facultatif », « 3 sur 5 »), détail au toucher |
| `Field`, `TextInput`, `Textarea`, `Select` | libellé lié (`htmlFor` / `id`), aide et erreur reliées par `aria-describedby`, `aria-invalid`, erreur sous le champ |
| `DataList` | tableau `hidden md:block`, cartes `md:hidden` ; jamais de `<table>` ailleurs |
| `StatusBanner` | `role="status"` (ou `alert`) ; bandeaux de la page publique, motif de refus ou de suspension |
| `LiveIndicator` | « En direct » / « Connexion… » / « Hors ligne » (discret), `aria-live="polite"`, avec `useRealtimeRefresh` |
| `EmptyState` / `ErrorState` | tokens ; `ErrorState` exige `onRetry` et affiche toujours « Réessayer » |

### Photos de l'accueil (lot design 2c)

- **Une seule famille** : ambiance du Sénégal, lumière chaude du soir. Images générées par IA admises depuis le 16/12/2026
  (décision de Fallou, qui les fournit) ; chacune créditée dans `docs/design/credits-images.md` (« image générée par IA »).
- **Noms stables** dans `public/accueil/` (`porte-evenements`, `porte-salles`, `porte-restaurants` et `categorie-*` en `.webp`,
  `organisateurs` en `.jpg`, en réserve) : remplacer une photo = remplacer le fichier, rien d'autre.
  `<nom>-mobile.webp` : version du téléphone, sous 640 px (`<picture>`).
- **Traitement unique** : voile de marque `--voile-fonce` (#3B1A0C) → `--voile-chaud` (#9A3412), au moins 80 % de
  #9A3412 sous le texte (contraste ≥ 4,5:1 au pire cas, texte blanc sur zone blanche) ; plus dense en sombre. Dosage A
  retenu (la photo respire en haut) ; dosage B (bichrome) montré dans la vitrine.
- **Poids** : AVIF/WebP servis par Next à la taille de la carte, ≤ 40 Ko par carte, `sizes` borné, fond du voile pendant
  le chargement, chargement différé sous le premier écran ; seule exception : sans aucune mise en avant, la photo du
  bandeau de marque (`BrandBanner`) ouvre la page, elle est prioritaire (élément LCP du premier écran).
- **Partage** : `public/images/og-image.png` (1200 × 630) refaite à partir d'une photo de la famille par
  `node --import tsx scripts/og-accueil.tsx [public/accueil/<photo>.jpg]` ; aperçu d'un événement (route
  `/api/events/[id]/apercu`) en JPEG 1200 × 630 ≤ 300 Ko (seuil WhatsApp, décision de Fallou).

### Libellés et formats (contrat B)

- Statuts d'événement : `EVENT_STATUS_META` seulement. Brouillon (neutre), En attente de validation
  (avertissement), Validé (info), Publié (succès), Suspendu (avertissement fort), Terminé (atténué),
  Annulé (danger). Aucun enum dans le JSX.
- `lib/format.ts` : `formatDateTime` (« sam. 15 nov. 2026 à 20:00 », Africa/Dakar), `formatEventDateTime`,
  `formatFcfa` (« 5 000 F CFA »), `formatFcfaPrecise` (« 19,7 F CFA », rapprochements financiers seulement), `formatPercent` (« 42 % »), `formatInteger`. Valeur absente → « — ».
- `lib/scan/scan-result.ts` : `SCAN_REFUSAL_LABELS` (dont `forbidden`), `SCAN_METHOD_LABELS` (QR, Saisie
  manuelle, Guichet).

### Règles des fichiers migrés (test `tests/parcours/design-systeme.test.ts`)

Liste blanche : `tests/helpers/design-files.ts` (elle ne fait que grandir). Dans chaque fichier listé :
- aucune couleur codée en dur : ni `#hex`, ni `rgb()` / `hsl()`, ni palette Tailwind brute (`slate-`,
  `zinc-`, `gray-`, `orange-`…) ; uniquement les tokens ci-dessus ;
- aucun `text-xs` ni `text-[≤ 13 px]` ; `text-caption` dans les seuls cas listés en typographie ;
- aucun « § », aucun emoji, aucun enum de statut ni `{x.status}` affiché ;
- aucun `<Link>` ou `<a>` qui enveloppe un bouton (utiliser `LinkButton`) ;
- accessibilité et mobile : bouton icône avec `aria-label`, champ avec libellé lié, aucune modale écrite
  à la main (`fixed inset-0` hors `Modal`), aucune largeur fixe > 358 px, aucun `<table>` hors `DataList` ;
- une seule gouttière de page, réserve pour la barre du bas sur mobile ; `prefers-reduced-motion`
  respecté (règle globale dans `app/globals.css`, animations en `motion-safe:`).

---

## Règles de mouvement et d'expérience (décision de Fallou, 16/12/2026)

Elles s'appliquent à **tout** l'écran, de chaque lot. Source : `docs/design/maquettes/regles-mouvement.md`.

1. **Un retour qu'on sent.** Après une action (payer, réserver, ajouter un favori, enregistrer), la personne doit *sentir* que ça a marché : l'élément touché réagit lui-même (coche qui se dessine, bouton qui devient « Ajouté ✓ », cœur qui se remplit avec un petit rebond), plus une vibration courte sur Android. Pas seulement un petit « Enregistré » dans un coin.
2. **Transformer plutôt que remplacer.** Quand un élément change d'état (bouton → chargement → succès, carte → détail, onglet actif), il grandit ou se transforme sur place. L'œil le suit et ne le perd jamais. Jamais de disparition/réapparition sèche.
3. **Changement d'icône avec un léger flou.** Passage d'une icône à une autre (soleil ↔ lune, cœur vide ↔ plein, menu ↔ fermer) : fondu croisé avec un flou de 2 à 4 px et une légère mise à l'échelle, 150 à 200 ms. Un changement d'un coup ressemble à un bug.
4. **Rebond en bout de défilement**, là où le web le permet sans risque : carrousels, rangées horizontales, feuilles du bas, listes internes. Résistance douce puis retour. Pas de détournement du défilement de la page entière (on garde le comportement natif du téléphone).
5. **Des entrées qui glissent.** Un élément qui apparaît (feuille, notification, carte, menu) arrive en glissant de 8 à 16 px depuis sa direction logique, avec un fondu. Jamais un simple fondu seul.
6. **Une seule chose en avant à la fois.** Une seule action principale par écran. Quand une fenêtre, une feuille ou un menu s'ouvre, le reste s'assombrit. Rien ne clignote en boucle.
7. **Plus un bouton sert, moins il bouge.** Les actions fréquentes (barre du bas, onglets, retour, quantité +/−) réagissent instantanément, presque sans animation. Les animations marquées sont réservées aux moments rares (paiement réussi, premier billet).
8. **Gros et proche.** Les actions importantes sont grandes (48 px et plus) et à portée du pouce, en bas de l'écran sur téléphone.
9. **Moins de choix.** Chaque option en plus fait hésiter. On retire, on regroupe, on choisit une valeur par défaut intelligente plutôt que d'ajouter un choix.
10. **Réponse en moins d'une seconde.** Tout toucher donne un retour visuel en moins de 100 ms (état appuyé). Tout écran affiche quelque chose d'utile en moins d'une seconde (squelette à la bonne forme, données en cache), même si le chargement complet prend plus longtemps.

**Toujours :** durées de 150 à 300 ms, courbes douces, tout est coupé ou réduit avec « réduire les animations », et aucune animation ne doit faire baisser les mesures de vitesse (on anime uniquement la transformation et l'opacité).

### Une action, le reste sous « Plus » (lot « Pouce », 17/12/2026 ; règles 6, 8 et 9)

- **Une carte** : une action principale (celle qui suit logiquement, choisie selon l'état) et `MoreMenu`. Pour un événement, la
  règle est unique : `lib/events/next-step.ts` (carte et fiche).
- **Une liste** : l'ajout en `FloatingAction`. **Une fiche** : `ActionBar`. **Un formulaire long** : `ActionBar form`.
- **Cinq onglets au plus** ; deux contenus proches partagent un onglet, avec un `SegmentedControl` en tête. Une ancienne
  adresse (`?tab=`) mène toujours au même contenu.
- **Deux réponses de même poids** (accepter, refuser une demande) restent côte à côte ; tout le reste sous « Plus ».
- **L'état se lit sans ouvrir** : une `FoldSection` fermée dit sa valeur.
- **Côté client** (17/12/2026) : sur téléphone, réserver, payer, acheter, commander et s'inscrire sont dans une barre (`PriceBar`,
  `FormBar`) ou au pied de la feuille (`Modal footer`), toujours visibles, clavier ouvert compris ; rien n'est caché dessous.
- **Un bouton qui ne peut pas encore agir dit ce qui manque et y mène** ; il n'est grisé que pendant un calcul ou un envoi.

### Briques partagées (lot « Mouvement et retours », 17/12/2026)

Aucun écran n'écrit sa propre animation : il prend la brique. Toutes se voient et se touchent sur `/vitrine-design`, section « Mouvement et retours », animations normales ou réduites.

| Besoin | Brique | À savoir |
|---|---|---|
| L'action a réussi | `toast.success` après un `Button` ou un `IconButton` | La coche se dessine toute seule sur le bouton touché (1,1 s) avec 12 ms de vibration (Android), **après** la réponse du serveur. Un bouton maison : `data-ev-action=""` et `relative`. Un bouton à exclure : `data-ev-action={undefined}`. Un bouton dont le nom a changé entre-temps (étape suivante, pause devenue reprise) ne reçoit pas de coche : son nouveau nom est déjà le retour. Jamais sur un paiement. |
| Bouton en attente | `isLoading` | L'icône devient l'indicateur au même endroit ; la largeur ne change pas. Dans une liste, seul le bouton touché charge. |
| Coche dans une page | `DrawnCheck` (`components/ui/IconSwap.tsx`) | Se dessine une fois. |
| Une icône en remplace une autre | `IconSwap` | Fondu croisé, flou de 3 px, 180 ms. Jamais `cond ? <A /> : <B />` pour une icône qui change sous le doigt. |
| Une ligne s'ajoute, part ou change de place | `ListMotion` (`as="ul"` par défaut) | Les voisines glissent ; la donnée est déjà à jour. Au-delà de 40 lignes : rien. |
| Un bloc se déplie, une étape change, un message arrive | classe `ev-arrive` (et `key` si l'étape change) | 8 px depuis le haut, 200 ms. |
| Une fenêtre | `Modal`, `ConfirmDialog`, `ReasonDialog` | Feuille de 16 px au téléphone, fond assombri, départ de 150 ms ; focus rendu tout de suite. |
| Une fenêtre native `<dialog>` | classe `ev-fenetre` | Même entrée, même départ. |
| Un menu ouvert | classe `ev-menu-voile` | Assombrit toute la page sans élément en plus. |
| Un choix de deux ou trois cases | `SegmentedControl` | Le fond glisse d'une case à l'autre. |
| Bout d'une rangée ou d'une liste interne | rien à écrire | `lib/ui/rebond.ts` sur Android, natif sur iPhone. Jamais la page. Pour l'éviter : `data-ev-sans-rebond`. |

**Plus un bouton sert, moins il bouge :** barre du bas, onglets, retour, +/− n'ont que l'état appuyé. **Un seul grand moment :** paiement réussi et premier billet (`JoyBurst`) ; rien ne s'y ajoute. Tout nouveau module de mouvement demande `reducedMotion()` (`lib/ui/mouvement.ts`).

## Style Guidelines

**Style:** Vibrant & Block-based

**Keywords:** Bold, energetic, playful, block layout, geometric shapes, high color contrast, duotone, modern, energetic

**Best For:** Startups, creative agencies, gaming, social media, youth-focused, entertainment, consumer

**Key Effects:** Large sections (48px+ gaps), animated patterns, bold hover (color shift), scroll-snap, large type (32px+), 200-300ms

### Page Pattern

**Accueil d'Event Village — version 3 (maquettes validées par Fallou le 16/12, `docs/design/maquettes/`) :** la maquette
est la référence ; rien qui n'y figure pas. Ordre : en-tête ; **À la une** (5 premières mises en avant payées, rotation de
5 s ; aucune : grand **bandeau de marque**) ; **Aussi à la une** (les suivantes, jamais les mêmes) ; **Catégories** en ronds
(option 3) ; plan dessiné « Explorer sur la carte » et « Tout explorer » ; **Cette semaine** (7 prochains jours, 6 au plus ;
semaine vide : « Prochainement » ; rien : absente) ; **Réserver** (Salles de fête, Restaurants et tables, chacune seulement si
son service est ouvert) ; « Vous organisez ? » et « Parrainez vos amis » (offre réglée seulement, aucun taux écrit) ; pied de
page. Une rangée vide n'est jamais affichée.

- **Affiche toujours entière, jamais rognée**, à toutes les largeurs : `app/_accueil/Poster.tsx` (affiche contenue sur sa
  petite image floutée). Aucun badge autre que vrai : « Ce soir », « Demain » (heure du téléphone), « Dernières places ».
- **Halo** d'« À la une » : couleur de l'affiche calculée par le serveur, fondu de 400 ms, coupé par « réduire les animations ».
- **Styles** : `app/_accueil/accueil.css`, chargés par l'accueil seul ; couleurs `--ax-*` relevées dans les maquettes.
- **Catégories** : une seule fonction, `homeCategories` (`lib/events/home-categories.ts`), à remplacer par une lecture quand
  le super-administrateur les gérera.
- **En-tête public** : menu (< `lg`), logo, rubriques (dès `lg`), recherche (loupe < `lg`, champ dès `lg`), thème (360 à
  1 023 px, puis dès 1 280 px ; ailleurs au menu), cloche, compte ; contenu borné à 1 136 px sur l'accueil.

**Pattern Name:** Event/Conference Landing

- **Conversion Strategy:** Early bird pricing with deadline. Social proof (past attendees). Speaker credibility. Multi-ticket discounts. Expose the exact deadline as text; pause decorative countdown motion offscreen/hidden and show a static final state under reduced motion.
- **CTA Placement:** Register CTA sticky + After speakers + Bottom
- **Section Order:** Hero (date/location/countdown) > Speakers grid > Agenda/schedule > Sponsors > Register CTA

---

## Anti-Patterns (Do NOT Use)

- Interdit : No seat-map feedback
- Interdit : hidden fees
- Interdit : weak mobile

### Additional Forbidden Patterns

- Interdit : **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- Interdit : **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- Interdit : **Layout-shifting hovers** — Avoid scale transforms that shift layout
- Interdit : **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- Interdit : **Instant state changes** — Always use transitions (150-300ms)
- Interdit : **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
