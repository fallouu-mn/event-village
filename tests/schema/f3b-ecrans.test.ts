/**
 * Finition 3b (administration claire) — écrans, contrôle statique (sans base). Grandit avec chaque point de la finition.
 *  1. Accueil (E-29) : « À faire aujourd'hui » en tête, avant « Argent qui attend » (ancre #argent-qui-attend), lu par
 *     GET /api/admin/todo ; textes exacts « Rien d'urgent aujourd'hui. » et « Vous n'avez encore aucun droit : demandez-les
 *     au super-administrateur. » ; une phrase et un bouton par ligne ; « Compteur indisponible », jamais 0 ; plus de bloc
 *     « À traiter » ; onglets des candidatures comptés par GET /api/admin/partners (plus par les indicateurs) ; indicateurs
 *     seulement avec statistics.read, sinon le refus nomme la permission (plus « Vérifiez votre connexion »).
 *  6 bis. Libellés (E-37, revue 5.2) restés ouverts au run complet 277 : « super-administrateur » à l'écran (design 1c,
 *     décision de l'utilisateur ; auparavant « Superadmin ») ; « Partenaire » (journal, historique) ; aucun code HTTP dans un message ; alertes SMS sans « UTC » ;
 *     origine d'un envoi en mots ; parrainage sans « N1 » ni « N2 ».
 * Sans base : aucune écriture, donc aucun appel d'invariants (écart signalé).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { MIGRATED_DESIGN_FILES } from '../helpers/design-files';

const ROOT = process.cwd();
const read = (rel: string): string => {
    const file = path.join(ROOT, rel);
    assert.ok(fs.existsSync(file), `${rel} absent`);
    return fs.readFileSync(file, 'utf8');
};
/** Code sans commentaires (les commentaires peuvent citer d'anciens textes). */
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
/** Texte d'écran normalisé : apostrophe typographique. */
const norm = (s: string): string => s.replace(/'/g, '’');

const DASHBOARD = 'app/admin/dashboard/page.tsx';
const TODO = 'components/admin/TodoToday.tsx';

describe('1. E-29 — « À faire aujourd’hui » en tête de l’accueil', () => {
    test('rendu en tête, sans bloc « Argent qui attend » en double (lot 13g-1), plus de bloc « À traiter »', () => {
        const dash = code(DASHBOARD);
        const todo = dash.indexOf('<TodoToday');
        assert.ok(todo > 0, `${DASHBOARD} ne rend pas <TodoToday>`);
        assert.ok(!dash.includes('<MoneyWaiting'), 'bloc « Argent qui attend » encore rendu en double sur l’accueil');
        assert.ok(!dash.includes('id="argent-qui-attend"'), 'ancre #argent-qui-attend encore présente');
        assert.doesNotMatch(dash, />\s*À traiter\s*</, 'bloc « À traiter » encore rendu');
    });

    test('une seule route serveur, textes exacts de la consigne, jamais 0 pour un compteur illisible', () => {
        const c = code(TODO);
        assert.match(c, /'\/api\/admin\/todo'/, 'GET /api/admin/todo non lu');
        assert.ok(norm(c).includes(norm('Rien à faire pour le moment.')), '« Rien à faire pour le moment. » absent');
        assert.ok(norm(c).includes(norm("Vous n'avez encore aucune permission : demandez-la au super-administrateur.")), 'texte « aucune permission » absent');
        assert.ok(c.includes('Compteur indisponible pour le moment.'), '« Compteur indisponible » absent');
        assert.match(c, /\/admin\/mes-droits/, 'lien « Voir mes droits » absent');
        for (const key of ['to_resume', 'events_to_validate', 'partners_to_validate', 'halls_to_validate', 'venues_to_validate', 'reports_to_handle', 'products_to_verify', 'campaigns_running', 'events_suspended', 'cash_discrepancies', 'failed_sends', 'sms_cap', 'debts']) {
            assert.match(c, new RegExp(`\\b${key}: \\{`), `ligne ${key} sans texte ni bouton`);
        }
        assert.match(c, /\/admin\/finance#versements-a-reprendre/, 'versements à reprendre : lien vers la page Finance absent');
    });

    test('candidatures comptées sans statistics.read ; indicateurs seulement avec statistics.read', () => {
        const dash = code(DASHBOARD);
        assert.doesNotMatch(dash, /count: kpis\?\.(pending|validated|rejected|total)Partners/, 'onglets des candidatures encore comptés par les indicateurs');
        // Lot 13g-1 : les candidatures vivent dans PartnerCandidates (/admin/partners), plus sur le tableau de bord.
        assert.match(code('components/admin/PartnerCandidates.tsx'), /partnerCounts\?\.EN_ATTENTE/, 'onglets des candidatures : nombre lu par GET /api/admin/partners');
        assert.match(dash, /hasPermission\('statistics\.read'\)/, 'indicateurs lus sans tester statistics.read');
        assert.match(dash, /permissionMissingMessage\('statistics\.read'\)/, 'refus des indicateurs sans nommer la permission');
        assert.doesNotMatch(dash, /indicateurs de la plateforme\. Vérifiez votre connexion/, 'refus de droit des indicateurs présenté comme une panne de réseau');
    });

    test('nouveau composant dans la liste du système de design', () => {
        assert.ok(MIGRATED_DESIGN_FILES.includes(TODO), `${TODO} absent de tests/helpers/design-files.ts`);
    });
});

// ── 2. Menu selon les droits et « Mes droits » (E-34) ───────────────────────────────────────────────────────────────

type NavItem = { name: string; href: string; short?: string };
type AdminNav = { groups: Array<{ label: string; items: NavItem[] }>; proItems: NavItem[]; mobile: NavItem[] };
const NAV_MODULE = 'components/layout/admin-nav.ts';

async function navFor(perms: string[], superadmin = false): Promise<AdminNav> {
    // Design 1c bis (point 4) : un chemin absolu Windows (C:\…) n'est pas une URL d'import ; pathToFileURL le convertit
    const mod = (await import(pathToFileURL(path.join(ROOT, NAV_MODULE)).href)) as { buildAdminNav: (can: (p: string) => boolean, isSuperAdmin: boolean) => AdminNav };
    return mod.buildAdminNav((p) => superadmin || perms.includes(p), superadmin);
}
const hrefs = (nav: AdminNav): string[] => nav.groups.flatMap((g) => g.items.map((i) => i.href));

describe('2. E-34 — menu et barre du bas selon les droits ; « Mes droits »', () => {
    test('AppLayout charge le menu de l’administration à la demande (module à part), plus aucune entrée admin en dur', () => {
        const layout = code('components/layout/AppLayout.tsx');
        assert.match(layout, /import\(\s*'\.\/admin-nav'\s*\)/, 'AppLayout ne charge pas ./admin-nav à la demande');
        for (const href of ['/admin/pricing', '/admin/communications', '/admin/referral', '/admin/notifications', '/scan']) {
            assert.ok(!layout.includes(`'${href}'`), `entrée ${href} encore écrite dans AppLayout`);
        }
    });

    test('ADMIN sans aucun droit : seulement l’accueil et « Mes droits »', async () => {
        const nav = await navFor([]);
        assert.deepEqual(hrefs(nav), ['/admin/mes-droits']);
        assert.deepEqual(nav.mobile.map((i) => i.href), ['/admin/dashboard']);
        assert.deepEqual(nav.proItems.map((i) => i.href), ['/admin/dashboard', '/admin/mes-droits']);
    });

    test('ADMIN events.read et events.write : Événements, Catalogues et services, Mes droits, rien d’autre', async () => {
        const nav = await navFor(['events.read', 'events.write']);
        // Lot « Légal A » (modification signalée au rapport) : « Signalements » (/admin/signalements) avec events.write
        assert.deepEqual(hrefs(nav), ['/admin/events', '/admin/services', '/admin/signalements', '/admin/mes-droits']);
        assert.deepEqual(nav.mobile.map((i) => i.href), ['/admin/dashboard', '/admin/events']);
    });

    test('chaque entrée suit son droit ; plus de « Scanner » pour un administrateur (lot 13g-1) ; « Réglages » avec settings.read', async () => {
        const cases: Array<[string[], string[]]> = [
            [['users.read'], ['/admin/users', '/admin/referral']],
            // Lot « Droits admin — A » (Q10, modification signalée au rapport) : « Retraits », « Commissions » et les chiffres de
            // « Finance » au super-administrateur seul ; refunds.manage garde « Finance » pour les remboursements à traiter
            [['referrals.manage'], ['/admin/referral']],
            // Lot 12d puis 13g-1 : « Commandes » avec payments.read ou refunds.manage, « Support billets » avec payments.read
            [['payments.read'], ['/admin/support', '/admin/orders']],
            [['refunds.manage'], ['/admin/orders', '/admin/finance']],
            [['communications.manage'], ['/admin/communications']],
            [['notifications.read'], ['/admin/notifications']],
            // Lot « Légal A » (modification signalée au rapport) : « Informations légales » avec settings.read
            [['settings.read'], ['/admin/finance-settings', '/admin/informations-legales']],
            [['access.operate'], []],
            // Lot 12c (modification signalée au rapport) : « Produits à vérifier » (/admin/products) avec partners.validate
            // Lot 13g-1 : « Partenaires » (/admin/partners) avec partners.read ; statistics.read seul n'ouvre rien au menu.
            [['statistics.read', 'partners.read'], ['/admin/partners']],
            // Lot « Légal A » (modification signalée au rapport) : « Signalements » avec partners.validate (plats) et halls.validate
            // Lot 13e (modification signalée au rapport) : « Avis » (/admin/avis) avec partners.validate
            [['partners.validate'], ['/admin/products', '/admin/signalements', '/admin/avis']],
            // Lot 10b (point 4) : file de validation des salles (test modifié, signalé)
            [['halls.validate'], ['/admin/halls', '/admin/signalements']],
        ];
        for (const [perms, expected] of cases) {
            const got = hrefs(await navFor(perms)).filter((h) => h !== '/admin/mes-droits');
            assert.deepEqual(got, expected, `droits ${perms.join(', ')}`);
        }
    });

    // Finition 3d (point 2) : « Sécurité du compte » (/admin/securite) ajoutée au menu du SUPERADMIN (test existant modifié, signalé)
    // Design 1b (À LA UNE) : « À la une » (/admin/a-la-une) ajoutée au menu du SUPERADMIN, après « Campagnes » (test modifié, signalé)
    test('SUPERADMIN : tout, journal d’audit compris, sans « Mes droits » ni « Tarification »', async () => {
        const nav = await navFor([], true);
        // Lot 10b (point 4) : « Salles à valider » (/admin/halls) après « Catalogues et services » (test modifié, signalé)
        // Lot 12c : « Produits à vérifier » (/admin/products) après « Salles à valider » (test modifié, signalé)
        // Lot 12d (modification signalée au rapport) : « Commandes » (/admin/orders) après « Produits à vérifier »
        // Lot « Légal A » (modification signalée au rapport) : « Signalements » après « Commandes », « Informations légales » après « Réglages »
        // Lot 13a-1 (modification signalée au rapport) : « Abonnements » (/admin/abonnements) après « Finance »
        // Lot 13b (modification signalée au rapport) : « Mise en avant » (/admin/mise-en-avant) après « Abonnements »
        // Lot 13e (modification signalée au rapport) : « Avis » (/admin/avis) après « Signalements »
        // Lot 13g-1 (modification signalée au rapport) : « Partenaires » après « Événements », « Support billets »,
        // « Retraits » après « Finance », « Commissions » après « Parrainage » ; « Scanner » retiré du menu admin.
        // Lot « Catégories » (modification signalée au rapport) : « Catégories » (/admin/categories) après « Événements »
        assert.deepEqual(hrefs(nav), ['/admin/events', '/admin/categories', '/admin/partners', '/admin/support', '/admin/users', '/admin/services', '/admin/halls', '/admin/products', '/admin/orders', '/admin/signalements', '/admin/avis', '/admin/finance', '/admin/retraits', '/admin/abonnements', '/admin/mise-en-avant', '/admin/referral', '/admin/commissions',
            '/admin/communications', '/admin/a-la-une', '/admin/finance-settings', '/admin/informations-legales', '/admin/audit', '/admin/erreurs', '/admin/notifications', '/admin/securite']);
        assert.deepEqual(nav.mobile.map((i) => i.href), ['/admin/dashboard', '/admin/events', '/admin/users', '/admin/finance', '/admin/audit']);
        assert.ok(!JSON.stringify(nav).includes('/admin/pricing'), '« Tarification » encore au menu');
    });

    test('page « Mes droits » : ce que l’admin peut faire et ne pas faire, en phrases ; texte exact sans aucun droit', () => {
        const page = code('app/admin/mes-droits/page.tsx');
        assert.ok(norm(page).includes(norm("Vous n'avez encore aucune permission : demandez-la au super-administrateur.")), 'texte « aucune permission » absent');
        for (const t of ['Vous pouvez', 'Vous ne pouvez pas']) assert.ok(page.includes(t), `rubrique « ${t} » absente`);
        assert.match(page, /permissionDescription\(/, 'chaque droit sans sa phrase');
        assert.ok(MIGRATED_DESIGN_FILES.includes('app/admin/mes-droits/page.tsx'), 'page absente de la liste du système de design');
        const labels = read('lib/admin/permission-labels.ts');
        assert.match(labels, /export function permissionDescription\(/, 'phrases des droits absentes');
    });
});

// ── 3. Réglages de la plateforme (E-35) ──────────────────────────────────────────────────────────────────────────

const SETTINGS_PAGE = 'app/admin/finance-settings/page.tsx';

describe('3. E-35 — réglages groupés, expliqués, bornés à l’écran, confirmés « Avant → Après »', () => {
    test('sommaire des thèmes avec ancres ; une phrase, la valeur par défaut et l’alerte de chaque réglage', () => {
        const page = code(SETTINGS_PAGE);
        assert.match(page, /aria-label="Sommaire des réglages"/, 'sommaire absent');
        for (const anchor of ['finance', 'controle', 'support', 'notifications', 'services']) {
            assert.match(page + code('lib/settings/catalog.ts'), new RegExp(`anchor: '${anchor}'`), `ancre #${anchor} absente`);
        }
        assert.match(page, /Par défaut :/, 'valeur par défaut non affichée');
        assert.match(page, /settingRisk\(/, 'alerte des valeurs risquées absente');
    });

    test('bornes vérifiées à l’écran avant l’envoi (erreur sous le champ) ; confirmation « Avant → Après » avec le motif', () => {
        const page = code(SETTINGS_PAGE);
        assert.match(page, /settingBoundsError\(/, 'bornes non vérifiées à l’écran');
        assert.match(page, /<ConfirmDialog\b/, 'aucune confirmation avant l’enregistrement');
        assert.match(page, /→/, 'confirmation sans « Avant → Après »');
        assert.match(page, /S’applique aux opérations faites à partir de maintenant ; le passé ne change pas\. Personne n’est prévenu\./, 'conséquence du changement absente');
        assert.match(page, /Motif/, 'motif absent de la confirmation');
    });

    test('historique : qui, quoi, quand, pourquoi ; plus de clé technique à l’écran', () => {
        const page = code(SETTINGS_PAGE);
        assert.match(page, /\.author\b/, 'auteur des changements non affiché');
        assert.doesNotMatch(page, />\s*\{\s*h\.key\s*\}\s*</, 'clé technique affichée dans l’historique');
        const catalog = read('lib/settings/catalog.ts');
        assert.match(catalog, /export const SETTING_BOUNDS/, 'catalogue des bornes absent');
        assert.match(catalog, /export function settingBoundsError\(/, 'contrôle des bornes absent');
        assert.match(catalog, /export function settingRisk\(/, 'alertes absentes');
    });
});

describe('3 bis. garde-fou : un seul libellé par réglage (page et catalogue des bornes)', () => {
    test('chaque réglage borné a le même libellé et la même unité sur la page et dans lib/settings/catalog.ts', async () => {
        const page = read(SETTINGS_PAGE);
        const { SETTING_BOUNDS } = (await import(pathToFileURL(path.join(ROOT, 'lib/settings/catalog.ts')).href)) as { SETTING_BOUNDS: Record<string, { label: string; unit?: string }> };
        const faults: string[] = [];
        for (const [key, b] of Object.entries(SETTING_BOUNDS)) {
            const line = page.split(String.fromCharCode(10)).find((l) => l.includes(`'${key}': { label:`));
            if (!line) { faults.push(`${key} : absent de la page`); continue; }
            const label = /label: '([^']*)'/.exec(line)?.[1];
            const unit = /unit: '([^']*)'/.exec(line)?.[1];
            if (label !== b.label) faults.push(`${key} : libellé « ${label} » (page) ≠ « ${b.label} » (catalogue)`);
            if ((unit ?? undefined) !== (b.unit ?? undefined)) faults.push(`${key} : unité ${unit} (page) ≠ ${b.unit} (catalogue)`);
        }
        assert.deepEqual(faults, [], faults.join(String.fromCharCode(10)));
    });
});

// ── 4. Création d'un administrateur et ses droits (E-36) ──────────────────────────────────────────────────────────

const USERS_PAGE = 'app/admin/users/page.tsx';

describe('4. E-36 — créer un administrateur enchaîne sur ses droits ; profils prêts ; dépendances', () => {
    test('après la nomination d’un ADMIN (« Changer le rôle »), la grille de ses droits s’ouvre', () => {
        // Lot « administrateurs par e-mail » (modification signalée au rapport) : un administrateur ne se crée plus
        // directement ; l'enchaînement E-36 part de « Changer le rôle » (client devenu administrateur)
        const page = code(USERS_PAGE);
        assert.match(page, /if \(role === 'ADMIN' && roleLevelOf\(changed\.role\) === 'CLIENT'\) void handleOpenPermissions\(/, 'grille des droits non ouverte après la nomination');
        assert.doesNotMatch(page, /setNewRole\('ADMIN'\)/, 'la création propose encore un administrateur');
    });

    test('profils prêts, dépendances cochées d’office, cases accessibles groupées, phrase de chaque droit', () => {
        const page = code(USERS_PAGE);
        assert.match(page, /PERMISSION_PROFILES\.map\(/, 'profils prêts absents');
        assert.match(page, /withDependencies\(/, 'dépendances non appliquées');
        assert.match(page, /type="checkbox"/, 'cases à cocher absentes');
        assert.match(page, /<fieldset\b/, 'groupes de droits sans fieldset');
        assert.match(page, /<legend\b/, 'groupes de droits sans légende');
        assert.match(page, /permissionDescription\(/, 'droits sans leur phrase');
        assert.match(page, /Permissions de \$\{/, 'titre « Permissions de … » absent');
    });

    test('texte de création réécrit : lien d’activation par SMS valable 24 heures, aucun droit tant qu’on ne lui en donne pas', () => {
        const page = norm(code(USERS_PAGE));
        assert.ok(page.includes(norm('Le titulaire reçoit par SMS un lien d’activation valable 24 heures pour choisir son mot de passe.')), 'phrase du lien d’activation absente');
        // Lot « administrateurs par e-mail » (modification signalée) : la phrase « aucun droit » est dite à la nomination
        assert.ok(norm(code('components/admin/RoleChangeDialog.tsx')).includes(norm('Il ouvre l’administration sans aucune permission : vous lui donnez ses permissions juste après.')), 'phrase « aucune permission » absente');
        for (const jargon of ['Permissions Granulaires', 'Console Superadmin HQ', 'RBAC', 'Accès maître absolu HQ', 'Routage :', 'CLIENT STANDARD', 'Créer un Compte Métier']) {
            assert.ok(!page.includes(jargon), `jargon encore à l’écran : « ${jargon} »`);
        }
    });
});

// ── 6. Libellés : plus de jargon ni de code brut dans l'administration (E-37, E-39) ─────────────────────────────

/** Fichiers .tsx de l'administration (pages et composants), lus sur le disque. */
function adminFiles(): string[] {
    const out: string[] = [];
    const walk = (dir: string) => {
        for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
            const rel = `${dir}/${e.name}`;
            if (e.isDirectory()) walk(rel);
            else if (e.name.endsWith('.tsx')) out.push(rel);
        }
    };
    walk('app/admin');
    walk('components/admin');
    return out.sort();
}

describe('6. E-37, E-39 — français simple, statuts sans capitales, aucun code brut', () => {
    test('aucun jargon de la revue dans les écrans de l’administration', () => {
        const JARGON = ['Console Superadmin HQ', 'RBAC', 'Permissions Granulaires', "'SYSTEM'", 'Old Value', 'New Value', 'Audit Log #',
            'STATUS_CHANGE (', 'SEND_COMMUNICATION (', 'Anonymiser', 'Anonymisé', 'Banni', 'VIP', 'Promouvoir Ambassadeur', 'Rétrograder',
            'Inaltérable & Traçabilité', 'Gestion des Ambassadeurs &'];
        const faults: string[] = [];
        for (const f of adminFiles()) {
            const c = code(f);
            for (const j of JARGON) if (c.includes(j)) faults.push(`${f} : « ${j} »`);
        }
        assert.deepEqual(faults, [], faults.join('\n'));
    });

    test('journal d’audit et parrainage : rôle, action et objet en mots (repli « Autre action », jamais le code)', () => {
        const audit = code('app/admin/audit/page.tsx');
        for (const raw of [/\{\s*log\.action\s*\}/, /\{\s*log\.object_type\s*\}/, /\{\s*log\.user_role\b/, /\{\s*selectedLog\.object_type\s*\}/, /\{\s*selectedLog\.user_role\s*\}/]) {
            assert.doesNotMatch(audit, raw, `code brut affiché : ${raw}`);
        }
        for (const fn of ['auditActionLabel(', 'auditObjectLabel(', 'auditActorRoleLabel(']) assert.ok(audit.includes(fn), `${fn} absent du journal`);
        assert.doesNotMatch(code('app/admin/referral/page.tsx'), /\{\s*user\.role\s*\}/, 'rôle brut affiché dans le parrainage');
    });

    test('libellés d’audit : une action inconnue dit « Autre action », jamais son code', async () => {
        const mod = (await import(pathToFileURL(path.join(ROOT, 'lib/labels/audit.ts')).href)) as {
            auditActionLabel: (a: string | null) => string; auditObjectLabel: (o: string | null) => string; auditActorRoleLabel: (r: string | null) => string;
        };
        assert.equal(mod.auditActionLabel('UPDATE_PERMISSIONS'), 'Droits d’un administrateur changés');
        assert.equal(mod.auditActionLabel('CODE_INCONNU_XYZ'), 'Autre action');
        assert.equal(mod.auditObjectLabel('platform_settings'), 'Réglage');
        assert.equal(mod.auditObjectLabel('table_inconnue'), 'Autre');
        assert.equal(mod.auditActorRoleLabel(null), 'Automatique');
        assert.equal(mod.auditActorRoleLabel('SYSTEM'), 'Automatique');
        assert.equal(mod.auditActorRoleLabel('SUPERADMIN'), 'Super-administrateur');
    });

    test('statuts et rôles sans capitales forcées dans les comptes ; suppression d’un compte dite simplement', () => {
        const users = code('app/admin/users/page.tsx');
        const roleBadge = /className=\{`[^`]*\buppercase\b[^`]*`\}\s*>\s*\{roleLabel\(user\.role\)\}/.test(users);
        assert.equal(roleBadge, false, 'rôle affiché en capitales forcées');
        assert.match(users, /Supprimer définitivement/, '« Supprimer définitivement » absent');
        // Lot « Droits admin — A » (C7, modification signalée au rapport) : un dernier message part (ACCOUNT_ANONYMIZATION_NOTICE)
        assert.ok(norm(users).includes(norm('La personne reçoit un dernier message')), 'la confirmation ne dit pas que la personne reçoit un dernier message');
        assert.ok(!norm(users).includes(norm('La personne n’est pas prévenue.')), 'ancienne phrase, fausse, encore à l’écran');
    });
});

// ── 6 bis. Lignes de la table des libellés de la revue (section 5.2) restées ouvertes après le run complet 277 ────────

/** Fichiers .ts et .tsx de l'application (app/, components/, lib/), lus sur le disque. */
function appFiles(): string[] {
    const out: string[] = [];
    const walk = (dir: string) => {
        for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
            const rel = `${dir}/${e.name}`;
            if (e.isDirectory()) walk(rel);
            else if (/\.tsx?$/.test(e.name)) out.push(rel);
        }
    };
    for (const dir of ['app', 'components', 'lib']) walk(dir);
    return out.sort();
}

// Design 1c (point 3 ; décision de l'utilisateur, qui remplace l'usage « Superadmin » du glossaire) : le rôle s'écrit
// « super-administrateur » partout à l'écran (« Super-administrateur » en tête de phrase et comme libellé). La règle
// s'inverse, à exigence égale : plus aucune autre forme (« Superadmin », « Super admin », « superadministrateur »…), hors
// modèles de messages (lib/notifications/catalog.ts, finition 4) et identifiants de code (isSuperadmin, SUPERADMIN).
// Minuscule « superadmin » : relevée seulement après un article (« un superadmin »), une variable `superadmin` n'étant pas
// un texte. Modification signalée au compte rendu du design 1c.
const ROLE_FORMS = new RegExp('(?<![\\w./@-])(?:Superadmins?(?![\\w-])|SuperAdmin(?![\\w-])|[Ss]uper[ -]admin(?![\\w-])|[Ss]uper ?administrat\\w*)'
    + '|(?<=(?:^|[\\s(«’\'"])(?:[Uu]n|[Ll]es?|[Aa]ux?|[Dd]u|[Dd]es|[Ll]’|[Ll]\') ?)superadmins?(?![\\w-])');
const MESSAGE_TEMPLATES = new Set(['lib/notifications/catalog.ts']);

describe('6 bis. E-37 — table des libellés de la revue (5.2) : rôles, codes HTTP, alertes SMS, origine d’un envoi, parrainage', () => {
    test('rôle SUPERADMIN : « super-administrateur » à l’écran (menu, profil, connexion, réglages), aucune autre forme', () => {
        const faults: string[] = [];
        for (const f of appFiles()) {
            if (MESSAGE_TEMPLATES.has(f)) continue;
            for (const line of code(f).split('\n')) {
                const hit = ROLE_FORMS.exec(norm(line));
                if (hit) faults.push(`${f} : « ${hit[0]} »`);
            }
        }
        assert.deepEqual(faults, [], faults.join('\n'));
        assert.match(code('components/layout/AppLayout.tsx'), /SUPERADMIN: 'Super-administrateur',/, 'menu : rôle SUPERADMIN mal nommé');
        assert.match(code('app/profile/page.tsx'), /SUPERADMIN: 'Super-administrateur',/, 'profil : rôle SUPERADMIN mal nommé');
        assert.match(code('lib/labels/account.ts'), /SUPERADMIN: 'Super-administrateur',/, 'libellés des comptes : rôle SUPERADMIN mal nommé');
        assert.ok(norm(code('components/auth/LoginForm.tsx')).includes(norm("unauthorized_admin: 'Cet espace est réservé aux administrateurs.'")),
            'connexion : message différent de celui des redirections (lib/auth/access-errors.ts)');
    });

    test('rôle PARTENAIRE : « Partenaire » dans le journal d’audit et l’historique d’un événement (plus « Organisateur »)', () => {
        for (const f of ['app/admin/audit/page.tsx', 'app/admin/events/[id]/page.tsx']) {
            const c = code(f);
            assert.doesNotMatch(c, /PARTENAIRE: 'Organisateur'/, `${f} : rôle PARTENAIRE affiché « Organisateur »`);
            assert.match(c, /PARTENAIRE: 'Partenaire'/, `${f} : rôle PARTENAIRE sans libellé « Partenaire »`);
        }
    });

    test('aucun code HTTP dans un message de l’administration : le message du serveur, sinon SERVER_TROUBLE', () => {
        const faults: string[] = [];
        for (const f of adminFiles()) {
            for (const [i, line] of code(f).split('\n').entries()) {
                if (/console\.(error|warn|log|info)\(/.test(line)) continue;
                if (/erreur \$\{[^}]*\}/.test(line)) faults.push(`${f} (ligne de code ${i + 1}) : ${line.trim().slice(0, 140)}`);
            }
        }
        assert.deepEqual(faults, [], faults.join('\n'));
    });

    test('alertes de SMS aux administrateurs : « minuit, heure de Dakar », sans « UTC »', () => {
        const catalog = read('lib/notifications/catalog.ts');
        assert.ok(!catalog.includes('(UTC, heure de Dakar)'), '« minuit (UTC, heure de Dakar) » encore dans les alertes');
        assert.equal((catalog.match(/minuit, heure de Dakar/g) ?? []).length, 3, 'les trois alertes de plafond disent « minuit, heure de Dakar »');
    });

    test('détail d’un envoi : origine en mots simples', () => {
        const page = norm(code('app/admin/notifications/[id]/page.tsx'));
        assert.ok(!page.includes('Envoi immédiat journalisé'), '« Envoi immédiat journalisé » encore affiché');
        assert.ok(page.includes(norm("Envoyé tout de suite (code reçu par SMS ou invitation d'un contrôleur)")), 'origine simple absente');
    });

    test('parrainage : « filleuls directs » et « filleuls de ses filleuls », plus « N1 » ni « N2 »', () => {
        const page = code('app/admin/referral/page.tsx');
        assert.doesNotMatch(page, /\bN[12]\b/, '« N1 » ou « N2 » encore à l’écran');
        assert.ok(page.includes('filleuls directs') && page.includes('filleuls de ses filleuls'), 'niveaux du parrainage non dits en mots');
    });
});
