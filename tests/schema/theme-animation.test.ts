/**
 * Lot « theme/animation » — contrôles sans base ni navigateur (la preuve en navigateur, premier affichage clair et sombre,
 * est e2e/theme-animation.responsive.spec.ts).
 *  A. Bouton « Mode d'affichage » : rendu du serveur identique quel que soit le mode (aucun état lu après le montage, aucune
 *     exception d'hydratation) ; icône d'un seul dessin vecteur à masque ; état de l'icône et nom annoncé portés par la
 *     classe `dark` de <html> (CSS) ; logique et mémorisation du choix inchangées (ThemeProvider) ; « réduire les
 *     animations » respecté ; fondu de page par l'API View Transitions seulement si elle existe ; aucun mot technique.
 *  B. Rappels des favoris : deux avis facultatifs, cloche et notification du téléphone, lien vers la fiche ; sujet
 *     FAVORITES à un seul interrupteur dans la route des réglages ; tâche planifiée existante.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeToggle } from '../../components/ui/ThemeToggle';
import { NOTIFICATION_CATALOG as CATALOG } from '../../lib/notifications/catalog';

const read = (rel: string): string => fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');

describe('lot « theme/animation » — A. bouton « Mode d’affichage »', () => {
    const src = read('components/ui/ThemeToggle.tsx');
    const css = read('app/globals.css');

    test('premier affichage : le rendu du serveur ne dépend pas du mode, l’icône et le nom suivent la classe dark (CSS)', () => {
        const html = renderToStaticMarkup(React.createElement(ThemeToggle));
        // Les deux états sont dans le balisage ; le CSS n'en montre qu'un selon la classe `dark` posée avant l'affichage
        assert.match(html, /Mode d(&#x27;|')affichage : <\/span>/);
        assert.match(html, /class="sr-only ev-theme-when-light">passer en mode sombre</);
        assert.match(html, /class="sr-only ev-theme-when-dark">passer en mode clair</);
        assert.equal((html.match(/<svg/g) ?? []).length, 1, 'un seul dessin vecteur');
        assert.match(html, /<mask id="ev-theme-mask-[A-Za-z0-9_-]+">/, 'masque');
        assert.match(html, /class="ev-theme-shadow"/);
        assert.match(html, /mask="url\(#ev-theme-mask-[A-Za-z0-9_-]+\)"/);
        assert.doesNotMatch(html, /aria-pressed|title=/, 'aucun attribut qui dépendrait du mode');
        assert.doesNotMatch(src, /useState|useEffect|mounted|suppressHydrationWarning|resolvedTheme/, 'aucun état lu après le montage');
        // Clair : ombre hors du soleil ; sombre : ombre posée (croissant), disque agrandi, rayons rentrés
        assert.match(css, /\.ev-theme-shadow \{\s*transform: translate\(10px, -10px\);\s*\}/);
        assert.match(css, /html\.dark \.ev-theme-shadow \{\s*transform: none;\s*\}/);
        assert.match(css, /html\.dark \.ev-theme-core \{\s*transform: scale\(2\);\s*\}/);
        assert.match(css, /html\.dark \.ev-theme-rays \{\s*transform: rotate\(90deg\) scale\(0\.3\);\s*opacity: 0;\s*\}/);
        assert.match(css, /html\.dark \.ev-theme-when-light,\s*html:not\(\.dark\) \.ev-theme-when-dark \{\s*display: none;\s*\}/);
        // Thème posé avant le premier affichage (inchangé)
        assert.match(read('app/layout.tsx'), /THEME_BOOT_SCRIPT/);
    });

    test('animation : 450 ms, transform et opacity, rebond à l’appui, fondu de page de 250 ms, mouvement réduit respecté', () => {
        assert.match(css, /transition: transform 450ms cubic-bezier\(0\.65, 0, 0\.35, 1\), opacity 300ms var\(--ease-standard\);/);
        assert.match(css, /@media \(prefers-reduced-motion: no-preference\) \{\s*\.ev-theme-toggle:active \{\s*transform: scale\(0\.9\);/);
        assert.match(css, /html\.ev-theme-switching::view-transition-old\(root\),\s*html\.ev-theme-switching::view-transition-new\(root\) \{\s*animation-duration: 250ms;/);
        assert.match(css, /::view-transition-old\(ev-theme-icon\) \{\s*display: none;/);
        // Règle générale du lot 5 (transitions à 0 s) toujours présente : l'icône change d'un coup
        assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\*,\s*\*::before,\s*\*::after \{[\s\S]*?transition-duration: 0s !important;/);
        assert.match(src, /typeof doc\.startViewTransition !== 'function' \|\| window\.matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches/);
        assert.match(src, /toggleTheme\(\);\s*return;/, 'sans l’API ou en mouvement réduit : changement d’un coup');
    });

    test('logique et mémorisation inchangées : toggleTheme de ThemeProvider, cookie ev-theme', () => {
        assert.match(src, /const \{ toggleTheme \} = useTheme\(\);/);
        const provider = read('components/providers/ThemeProvider.tsx');
        assert.match(provider, /setTheme\(resolve\(theme\) === 'dark' \? 'light' : 'dark'\);/);
        assert.match(provider, /document\.cookie = themeCookie\(choice, window\.location\.protocol === 'https:'\);/);
        assert.match(src, /h-11 w-11 min-h-11 min-w-11/, 'zone de toucher de 44 px');
        assert.match(src, /type="button"/, 'bouton natif : clavier (Entrée, Espace)');
        assert.match(src, /focus-visible:ring-2/);
    });
});

describe('lot « theme/animation » — B. rappels des favoris', () => {
    test('deux avis facultatifs « Rappels de mes favoris » : cloche et notification du téléphone, ni SMS ni e-mail, lien vers la fiche', () => {
        for (const type of ['FAVORITE_TOMORROW', 'FAVORITE_FEW_LEFT'] as const) {
            const t = CATALOG[type];
            assert.equal(t.family, 'OPTIONAL', type);
            assert.equal(t.topic, 'FAVORITES', type);
            assert.deepEqual([...t.channels].sort(), ['IN_APP', 'PUSH'], type);
            assert.equal(t.sms, undefined, type);
            assert.equal(t.email, undefined, type);
            assert.equal(t.nightPolicy, 'DEFER', type);
            assert.equal(t.link!(t.sample as never), `/events/${(t.sample as { event_id: string }).event_id}`, type);
            const r = t.inApp!(t.sample as never);
            assert.ok(r.content.length <= 160, `${type} : texte court (${r.content.length})`);
            assert.doesNotMatch(r.content, /dépêchez|vite|dernière chance|ne ratez|!/i, `${type} : jamais pressant`);
            assert.match(r.content, /Gala de la Teranga/, `${type} : nom de l'événement`);
        }
        const tomorrow = CATALOG.FAVORITE_TOMORROW.inApp!(CATALOG.FAVORITE_TOMORROW.sample as never);
        assert.equal(tomorrow.content.replace(/[  ]/g, ' '), 'Demain à 20:00 : « Gala de la Teranga », CICAD. Vos billets vous attendent.');
    });

    test('réglages : sujet FAVORITES à un seul interrupteur ; tâche planifiée existante', () => {
        const route = read('app/api/notifications/preferences/route.ts');
        assert.match(route, /const TOPICS = \['REMINDERS', 'FAVORITES', /);
        assert.match(route, /const SINGLE_SWITCH_TOPICS: readonly Topic\[\] = \['FAVORITES'\];/);
        assert.match(route, /label: 'Rappels de mes favoris'/);
        const cron = read('app/api/cron/reminders/route.ts');
        assert.match(cron, /rpc\('favorite_reminders_run', \{ p: \{\} \}\)/, 'aucune heure ni filtre venu de la requête');
        const sql = read('supabase/migrations/20270205000001_ltheme_rappels_favoris.sql');
        assert.match(sql, /PERFORM pg_advisory_xact_lock\(hashtext\('public\.favorite_reminders_run'\)\);/, 'passages parallèles sérialisés');
        assert.match(sql, /PRIMARY KEY \(user_id, event_id, kind\)/, 'une fois par sorte, client et événement');
        assert.match(sql, /WHERE el\.rang <= 2 - \(SELECT count\(\*\) FROM public\.favorite_reminders fr WHERE fr\.user_id = el\.user_id AND fr\.sent_day = v_day\)/, 'deux par jour au plus');
    });
});
