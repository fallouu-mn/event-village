/**
 * Lot design 2c (idée D, décision de Fallou) — proposer d'installer l'application APRÈS le premier billet, dans Mes billets.
 *
 *  - Une seule fois : « Installer » (accepté ou refusé dans la fenêtre du navigateur) ou une installation faite ailleurs
 *    (`appinstalled`) = plus jamais ; « Plus tard » = pas avant 30 jours.
 *  - Seulement si le navigateur sait installer (événement `beforeinstallprompt`, Chrome et Edge sur Android et ordinateur),
 *    si l'application n'est pas déjà ouverte installée, et si le compte a au moins un billet.
 *  - L'événement part tôt, souvent avant le chargement de la proposition : un script de quelques octets dans <head>
 *    (app/layout.tsx) le garde de côté (`window.__evInstall`) et retient l'installation faite. La proposition elle-même
 *    n'est chargée qu'une fois la page au repos (components/pwa/InstallOffer.tsx) et posée en surimpression : rien ne saute.
 *  - Plus tard (applications des magasins) : STORE_LINKS renseignés, la proposition mènera au Play Store ou à l'App Store.
 * Mémoire sur l'appareil seulement (localStorage), jamais en base. Module sans dépendance (navigateur, serveur, tests).
 */

export const INSTALL_STORAGE_KEY = 'event-village:appareil:installation';
export const INSTALL_LATER_DAYS = 30;
const DAY_MS = 86_400_000;

/** Liens des applications des magasins : vides tant qu'elles n'existent pas (la proposition installe alors la PWA). */
export const STORE_LINKS: Readonly<{ android: string | null; ios: string | null }> = { android: null, ios: null };

export type InstallMemory = { state: 'later'; at: number } | { state: 'done' };

/** Lecture tolérante de la mémoire de l'appareil (valeur absente ou abîmée : rien). */
export function readInstallMemory(raw: string | null): InstallMemory | null {
    if (!raw) return null;
    try {
        const v = JSON.parse(raw) as { state?: unknown; at?: unknown };
        if (v.state === 'done') return { state: 'done' };
        if (v.state === 'later' && typeof v.at === 'number' && Number.isFinite(v.at)) return { state: 'later', at: v.at };
    } catch {
        // valeur abîmée : comme si rien n'était gardé
    }
    return null;
}

/** La proposition peut-elle être montrée maintenant ? */
export function installOfferDue(memory: InstallMemory | null, now: number, ticketCount: number): boolean {
    if (ticketCount < 1) return false;
    if (!memory) return true;
    if (memory.state === 'done') return false;
    return now - memory.at >= INSTALL_LATER_DAYS * DAY_MS;
}

/**
 * Carte « Installer l'application » de l'ACCUEIL (lot design 2c, nouvelle direction) : même mémoire que la
 * proposition de Mes billets, sans la condition « premier billet » (l'accueil public ne connaît pas les billets
 * du compte). Le navigateur doit en plus offrir l'installation (événement gardé dans <head>) : sur ordinateur,
 * la carte n'apparaît donc jamais avec un bouton qui ne ferait rien.
 */
export function installCardDue(memory: InstallMemory | null, now: number): boolean {
    if (!memory) return true;
    if (memory.state === 'done') return false;
    return now - memory.at >= INSTALL_LATER_DAYS * DAY_MS;
}

/**
 * Script de <head> : garde l'événement d'installation (le navigateur ne montre alors pas sa propre bannière : la
 * proposition vient au bon moment, après le premier billet) et retient une installation faite.
 * Lot design 2c (régression Mes billets, comparaison main/branche) : l'enregistrement des écouteurs est différé à
 * l'événement `load` — l'événement `beforeinstallprompt` ne survient qu'avec les critères d'engagement, après le
 * chargement ; rien de ce script ne coûte donc au premier affichage des pages communes (dont /tickets).
 */
export const INSTALL_BOOT_SCRIPT = `(function(){function init(){try{window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__evInstall=e;window.dispatchEvent(new Event('ev-install-ready'))});window.addEventListener('appinstalled',function(){window.__evInstall=null;try{localStorage.setItem('${INSTALL_STORAGE_KEY}','{"state":"done"}')}catch(x){}})}catch(e){}}if(document.readyState==='complete')init();else window.addEventListener('load',init,{once:true});})();`;
