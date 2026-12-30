// Les phrases de la voix, pour synthese.py : node video/voix/phrases.mjs > phrases.json
// « dit » : l'orthographe à donner à la synthèse pour qu'elle prononce les noms comme à Dakar ; le sous-titre garde la vraie orthographe.
import { voix } from '../plans.mjs';
const DIRE = [[/eventvillage\.net/g, 'évènnte viladje point nette'], [/Event Village/g, 'Évènnte Viladje'], [/[Tt]hiéboudienne/g, 'tiéboudjène'], [/choisit Wave/g, 'choisi Ouève'], [/Orange Money/g, 'Orange Monnè'], [/\|/g, ''], [/’/g, "'"]];
// La phrase de marque suit la musique : trois morceaux, chacun posé sur le mot qui s'écrit à l'écran (VERBES et RANGS)
const EN_TROIS = { 6: [0, 1.04, 2.08], 33: [0, 1.04, 2.08] };
console.log(JSON.stringify(voix.map(([plan, debut, fin, , texte], i) => ({ n: i + 1, plan, debut, fin, morceaux: EN_TROIS[plan], texte: texte.replace('|', ''), dit: DIRE.reduce((s, [a, b]) => s.replace(a, b), texte) })), null, 1));
