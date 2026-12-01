/**
 * Lot « Next 16 » — configuration ESLint « plate » (ESLint 9), qui remplace .eslintrc.json ({ "extends": "next/core-web-vitals" }).
 *
 * Next 16 retire `next lint` : `npm run lint` lance la CLI ESLint sur les dossiers que `next lint` lisait par défaut (app,
 * pages, components, lib, src ; seuls app, components et lib existent ici), et eslint-config-next 16 ne fournit plus que
 * cette forme de configuration.
 *
 * Règles coupées : celles du React Compiler, que eslint-plugin-react-hooks 7 (tiré par eslint-config-next 16) ajoute à sa
 * configuration « recommended » ; elles n'existaient pas avec eslint-config-next 15 (react-hooks 5 : rules-of-hooks et
 * exhaustive-deps seulement, gardées telles quelles). Elles vérifient qu'un composant se prête à la mémoïsation
 * automatique du React Compiler, que ce dépôt n'active pas (reactCompiler absent de next.config.mjs). Elles relèvent 283
 * erreurs dans du code que la montée ne touche pas (set-state-in-effect 190, refs 65, purity 11, immutability 8,
 * preserve-manual-memoization 5, static-components 4) : y répondre réécrirait des écrans, hors du périmètre de ce lot
 * (aucun changement fonctionnel). À reprendre avec l'éventuelle activation du React Compiler (docs/next16-rapport.md).
 */
import nextVitals from 'eslint-config-next/core-web-vitals';

const REGLES_REACT_COMPILER = [
    'static-components',
    'use-memo',
    'preserve-manual-memoization',
    'incompatible-library',
    'immutability',
    'globals',
    'refs',
    'set-state-in-effect',
    'error-boundaries',
    'purity',
    'set-state-in-render',
    'unsupported-syntax',
    'config',
    'gating',
];

export default [
    ...nextVitals,
    {
        name: 'event-village/react-compiler-non-active',
        rules: Object.fromEntries(REGLES_REACT_COMPILER.map((r) => [`react-hooks/${r}`, 'off'])),
    },
];
