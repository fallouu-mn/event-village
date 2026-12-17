/**
 * Lot « Catégories » — catégories d'événement, gérées par le super-administrateur (table public.event_categories, page
 * /admin/categories). Module pur, partagé par le serveur, les écrans et les tests : formes, liste d'icônes, palette fixe.
 * La lecture de la table est dans lib/events/event-categories.server.ts ; aucune catégorie n'est écrite en dur ici.
 */

export interface EventCategory {
    /** Identifiant stable (« SPORT ») : cité par events.category et par les adresses d'Explorer, jamais modifié. */
    id: string;
    /** Nom complet (Explorer, formulaire, fiche). */
    name: string;
    /** Nom court, sur une ligne sous le rond de l'accueil (12 caractères au plus). */
    shortName: string;
    visible: boolean;
    /** Photo carrée du rond (40 Ko au plus), null : l'icône sur la couleur. */
    photoUrl: string | null;
    icon: string;
    color: string;
}

/** Catégorie vue par le super-administrateur, avec son usage. */
export interface AdminEventCategory extends EventCategory {
    /** Événements de tout statut : au-dessus de 0, la suppression est refusée. */
    eventsTotal: number;
    eventsUpcoming: number;
}

/** Choix d'une liste (puces d'Explorer, raccourcis de la recherche, formulaire). */
export interface CategoryOption {
    id: string;
    label: string;
}

export const CATEGORY_ID_RE = /^[A-Z][A-Z0-9_]{1,39}$/;
export const CATEGORY_NAME_MIN = 2;
export const CATEGORY_NAME_MAX = 40;
export const CATEGORY_SHORT_NAME_MAX = 12;

/** Catégorie absente ou illisible. */
export const UNKNOWN_CATEGORY_LABEL = 'Événement';

export function categoryLabel(name: string | null | undefined): string {
    return name?.trim() || UNKNOWN_CATEGORY_LABEL;
}

/**
 * Icônes proposées (noms Lucide, dessinées par components/events/category-icons.ts), avec leur nom français : celui que lit
 * un lecteur d'écran dans la page du super-administrateur.
 */
export const CATEGORY_ICONS = {
    music: 'Note de musique',
    'mic-vocal': 'Micro',
    guitar: 'Guitare',
    drum: 'Tambour',
    'disc-3': 'Disque, soirée',
    star: 'Étoile',
    'party-popper': 'Fête',
    sparkles: 'Étincelles',
    cake: 'Gâteau',
    utensils: 'Couverts',
    coffee: 'Café',
    trophy: 'Trophée',
    medal: 'Médaille',
    goal: 'But',
    dumbbell: 'Haltère',
    bike: 'Vélo',
    swords: 'Lutte, combat',
    flag: 'Drapeau',
    sailboat: 'Voilier',
    waves: 'Mer',
    palmtree: 'Palmier',
    tent: 'Tente',
    leaf: 'Nature',
    theater: 'Théâtre',
    laugh: 'Humour',
    clapperboard: 'Cinéma',
    palette: 'Art',
    camera: 'Photo',
    shirt: 'Mode',
    'book-open': 'Livre',
    'graduation-cap': 'Formation',
    presentation: 'Conférence',
    briefcase: 'Affaires',
    store: 'Salon, foire',
    'gamepad-2': 'Jeux',
    baby: 'Enfants',
    users: 'Rencontre',
    heart: 'Cœur',
    'hand-heart': 'Solidarité',
    'moon-star': 'Spiritualité',
    landmark: 'Patrimoine',
    ticket: 'Billet',
} as const;

export type CategoryIconId = keyof typeof CATEGORY_ICONS;
export const CATEGORY_ICON_IDS = Object.keys(CATEGORY_ICONS) as CategoryIconId[];

/**
 * Palette fixe : fond du rond sous l'icône blanche (contraste d'au moins 4,5:1, vérifié par tests/schema/categories.test.ts).
 * Les mêmes valeurs sont dans app/_accueil/accueil.css (`data-ton`), le même test compare les deux. Les quatre premières
 * sont celles de l'accueil v3.
 */
export const CATEGORY_COLORS = {
    orange: { label: 'Orange brûlé', hex: '#9A3412' },
    violet: { label: 'Violet', hex: '#5B2A86' },
    rose: { label: 'Rose', hex: '#9D2449' },
    turquoise: { label: 'Turquoise', hex: '#1F6F66' },
    jaune: { label: 'Ocre', hex: '#7A5410' },
    rouge: { label: 'Rouge', hex: '#A12A1E' },
    vert: { label: 'Vert', hex: '#3C6B2F' },
    bleu: { label: 'Bleu', hex: '#1D5C8A' },
    nuit: { label: 'Bleu nuit', hex: '#2F3E8C' },
    ardoise: { label: 'Ardoise', hex: '#4A4F5C' },
} as const;

export type CategoryColorId = keyof typeof CATEGORY_COLORS;
export const CATEGORY_COLOR_IDS = Object.keys(CATEGORY_COLORS) as CategoryColorId[];

/** Icône et couleur de repli : valeur de la base sortie de la liste du code (jamais un rond vide). */
export const FALLBACK_ICON: CategoryIconId = 'ticket';
export const FALLBACK_COLOR: CategoryColorId = 'jaune';

export function isCategoryIcon(v: unknown): v is CategoryIconId {
    return typeof v === 'string' && Object.hasOwn(CATEGORY_ICONS, v);
}

export function isCategoryColor(v: unknown): v is CategoryColorId {
    return typeof v === 'string' && Object.hasOwn(CATEGORY_COLORS, v);
}

/** Nom court proposé d'après le nom : le nom s'il tient, sinon son premier mot s'il tient, sinon vide (à saisir). */
export function suggestedShortName(name: string): string {
    const clean = name.trim().replace(/\s+/g, ' ');
    if (clean.length <= CATEGORY_SHORT_NAME_MAX) return clean;
    const first = clean.split(/[\s,&/]+/)[0] ?? '';
    return first.length >= 3 && first.length <= CATEGORY_SHORT_NAME_MAX ? first : '';
}

/**
 * Choix d'Explorer et de la recherche : catégories visibles qui ont au moins un événement à venir, dans l'ordre du
 * super-administrateur (aucun choix ne mène à une page vide). `keep` : la catégorie déjà choisie reste montrée, même quand
 * son dernier événement vient de finir, pour pouvoir la retirer.
 */
export function browsableCategories(
    categories: readonly EventCategory[],
    catalog: ReadonlyArray<{ category: string | null; endsAt: string }>,
    now: number,
    keep: string | null = null,
): CategoryOption[] {
    const used = new Set(catalog.filter((e) => Date.parse(e.endsAt) > now).map((e) => e.category));
    return categories.filter((c) => c.visible && (used.has(c.id) || c.id === keep)).map((c) => ({ id: c.id, label: c.name }));
}

/** Copie de la liste avec l'élément `from` amené à la place `to` ; la même liste si l'une des places n'existe pas. */
export function moveTo<T>(list: readonly T[], from: number, to: number): T[] {
    const next = [...list];
    if (from < 0 || from >= next.length || to < 0 || to >= next.length || from === to) return next;
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    return next;
}
