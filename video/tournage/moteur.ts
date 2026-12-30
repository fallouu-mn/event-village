/**
 * Moteur de tournage : filme la VRAIE application image par image, sans jamais dépendre de la vitesse de la machine.
 *  - l'horloge de la page est arrêtée (page.clock) et avance de 16 ms par image ; les animations CSS et les transitions de vue sont
 *    gelées (CDP) puis avancées à la main du même pas : le mouvement filmé est celui de l'application, exact et fluide ;
 *  - une « étape » = un geste et ce qu'il produit : images uniques (1560 × 3376), leur instant, la place des éléments utiles. Le
 *    montage joue l'étape à l'instant voulu et tient la dernière image. Une attente du réseau ne laisse donc aucune trace.
 *  - une séquence qui échoue publie son écran, sa structure et l'erreur ; les autres continuent.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, CDPSession, Locator, Page } from '@playwright/test';
import { FR_CONTEXT } from '../../e2e/support/devices';
import { e2eConfig } from '../../e2e/support/env';
import { installNetworkGuard } from '../../e2e/support/network';
import { DOSSIER, type Cle } from '../donnees/graine';

export const IMAGES = path.join(DOSSIER, 'images');
export const JOURNAL = path.join(DOSSIER, 'journal');
export const ECHECS = path.join(DOSSIER, 'echecs');
export const etatDe = (qui: Cle): string => path.join(DOSSIER, 'connexions', `${qui}.json`);
const PAS = 16;
const attendre = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export interface Cadre { x: number; y: number; w: number; h: number }
type Cadres = Record<string, Locator>;
interface Options {
    cadres?: Cadres;
    /** Images sans changement avant de considérer l'étape finie. */
    calme?: number;
    max?: number;
    /** Nombre exact d'images (animation sans fin). */
    compte?: number;
    /** L'étape ne finit pas avant que ceci soit vrai (réseau). */
    jusqua?: () => Promise<boolean>;
    /** Rien n'est gardé avant que ceci soit vrai (écran d'attente animé sans fin). */
    depuis?: () => Promise<boolean>;
    /** Relâche le doigt après n images. */
    relacher?: number;
    /** Gestes à un instant donné (numéro d'image). */
    puis?: Record<number, () => Promise<unknown>>;
    png?: boolean;
    /** Garder les pauses telles quelles (au lieu de les raccourcir à 4 images). */
    pauses?: boolean;
}

/** Dans la page, avant tout script. */
function preparer(): void {
    const w = window as unknown as Record<string, unknown>;
    w.__name = (f: unknown) => f;
    const film = { connus: new WeakMap<Animation, number>(), vue: 'aucune', glisse: 0, ancre: null as null | { sel: string; y: number } };
    w.__film = film;
    w.__avancer = (ms: number) => {
        for (const a of document.getAnimations()) {
            if (a.timeline !== document.timeline || ['finished', 'idle', 'paused'].includes(a.playState) || !a.effect) continue;
            const fin = Number(a.effect.getComputedTiming().endTime);
            const avant = film.connus.get(a);
            const t = avant === undefined ? Number(a.currentTime ?? 0) : avant + ms * a.playbackRate;
            film.connus.set(a, t);
            if (t >= fin) a.finish(); else a.currentTime = t;
        }
        // Un bloc qui arrive au-dessus ne doit pas pousser l'élément suivi hors de l'écran (ce que fait un doigt qui retient la page)
        const e = film.ancre && document.querySelector(film.ancre.sel);
        if (e && film.ancre) { const d = e.getBoundingClientRect().top - film.ancre.y; if (Math.abs(d) > 0.5) window.scrollBy(0, d); }
        return film.vue === 'aucune' && film.glisse > 0 ? 'glisse' : film.vue;
    };
    // Transition de vue : tant que la nouvelle page n'est pas là, le navigateur fige le rendu : ne rien photographier
    const d = document as unknown as { startViewTransition?: (f: () => unknown) => { ready: Promise<void>; finished: Promise<void> } };
    const origine = d.startViewTransition?.bind(document);
    if (origine) {
        d.startViewTransition = (f) => {
            film.vue = 'attente';
            const v = origine(f);
            v.ready.then(() => { film.vue = 'anime'; }, () => { film.vue = 'aucune'; });
            v.finished.then(() => { film.vue = 'aucune'; }, () => { film.vue = 'aucune'; });
            return v;
        };
    }
    // Défilement « doux » : le navigateur le joue à sa propre vitesse ; ici, la même courbe, image par image
    const courbe = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    const glisser = (cible: Element | Window, axe: 'x' | 'y', vers: number, ms: number): void => {
        const el = cible === window ? document.scrollingElement as HTMLElement : cible as HTMLElement;
        const de = axe === 'y' ? el.scrollTop : el.scrollLeft;
        const accroche = el.style.scrollSnapType;
        el.style.scrollSnapType = 'none';
        const t0 = performance.now();
        film.glisse++;
        const pas = (): void => {
            const p = Math.min(1, (performance.now() - t0) / ms);
            const v = de + (vers - de) * courbe(p);
            if (axe === 'y') el.scrollTop = v; else el.scrollLeft = v;
            if (p < 1) { requestAnimationFrame(pas); return; }
            el.style.scrollSnapType = accroche;
            film.glisse--;
        };
        requestAnimationFrame(pas);
    };
    w.__glisser = glisser;
    const dureeDe = (d2: number) => Math.min(700, 320 + Math.abs(d2) * 0.35);
    const aller = (cible: Element | Window, o: ScrollToOptions): void => {
        const el = cible === window ? document.scrollingElement as HTMLElement : cible as HTMLElement;
        const y = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, o.top ?? el.scrollTop));
        const x = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, o.left ?? el.scrollLeft));
        if (Math.abs(y - el.scrollTop) > 1) glisser(cible, 'y', y, dureeDe(y - el.scrollTop));
        if (Math.abs(x - el.scrollLeft) > 1) glisser(cible, 'x', x, dureeDe(x - el.scrollLeft));
    };
    for (const [porteur, cibleDe] of [[Element.prototype, (t: unknown) => t as Element], [window, () => window]] as unknown as Array<[Record<string, unknown>, (t: unknown) => Element | Window]>) {
        for (const nom of ['scrollTo', 'scroll', 'scrollBy']) {
            const vrai = porteur[nom] as (...a: unknown[]) => void;
            porteur[nom] = function (this: unknown, ...a: unknown[]) {
                const o = a[0] as ScrollToOptions | undefined;
                if (!o || typeof o !== 'object' || o.behavior !== 'smooth') return vrai.apply(this === undefined ? window : this, a);
                const cible = cibleDe(this);
                const el = cible === window ? document.scrollingElement as HTMLElement : cible as HTMLElement;
                aller(cible, nom === 'scrollBy' ? { top: el.scrollTop + (o.top ?? 0), left: el.scrollLeft + (o.left ?? 0) } : o);
            };
        }
    }
    const voir = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (this: Element, o?: boolean | ScrollIntoViewOptions) {
        if (!o || typeof o !== 'object' || o.behavior !== 'smooth') { voir.call(this, o); return; }
        // Place d'arrivée calculée par le navigateur, sans être montrée
        const porteurs: Element[] = [];
        for (let p = this.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1) porteurs.push(p);
        const avant = porteurs.map((p) => [p.scrollLeft, p.scrollTop] as const);
        voir.call(this, { ...o, behavior: 'instant' as ScrollBehavior });
        const apres = porteurs.map((p) => [p.scrollLeft, p.scrollTop] as const);
        porteurs.forEach((p, i) => { p.scrollLeft = avant[i][0]; p.scrollTop = avant[i][1]; });
        porteurs.forEach((p, i) => { if (apres[i][0] !== avant[i][0] || apres[i][1] !== avant[i][1]) aller(p === document.scrollingElement ? window : p, { left: apres[i][0], top: apres[i][1] }); });
    };
    const poser = (): void => {
        const s = document.createElement('style');
        s.textContent = 'html{scroll-behavior:auto!important}*{caret-color:transparent!important}';
        document.documentElement.append(s);
    };
    if (document.documentElement) poser(); else document.addEventListener('DOMContentLoaded', poser);
}

export class Plateau {
    private gele = false;
    private perdue = false;
    private constructor(readonly contexte: BrowserContext, readonly page: Page, private readonly cdp: CDPSession, private readonly horloge: boolean) {}

    static async ouvrir(navigateur: Browser, qui: Cle | null, theme: 'light' | 'dark', o: { horloge?: boolean; avant?: (c: BrowserContext) => Promise<void> } = {}): Promise<Plateau> {
        const horloge = o.horloge !== false;
        const contexte = await navigateur.newContext({
            baseURL: e2eConfig().appUrl, ...FR_CONTEXT, viewport: { width: 390, height: 844 }, deviceScaleFactor: 4, isMobile: true, hasTouch: true,
            userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36',
            colorScheme: theme, reducedMotion: 'no-preference', serviceWorkers: 'block', ...(qui ? { storageState: etatDe(qui) } : {}),
        });
        contexte.setDefaultTimeout(20_000);
        await installNetworkGuard(contexte, e2eConfig().allowedHosts);
        await contexte.addInitScript(preparer);
        await contexte.addInitScript((t: string) => { try { window.localStorage.setItem('ev-theme', t); } catch { /* document opaque */ } }, theme);
        await contexte.addCookies([{ name: 'ev-theme', value: theme, url: e2eConfig().appUrl, sameSite: 'Lax' }]);
        if (o.avant) await o.avant(contexte);
        if (horloge) await contexte.clock.install({ time: new Date() });
        const page = await contexte.newPage();
        const cdp = await contexte.newCDPSession(page);
        await cdp.send('Animation.enable');
        return new Plateau(contexte, page, cdp, horloge);
    }
    async fermer(): Promise<void> { await this.contexte.close(); }

    /** Ouvre une page et attend qu'elle soit vraiment prête : réseau, polices, images visibles, animations d'arrivée finies. */
    async aller(url: string): Promise<void> {
        await this.vivre();
        await this.page.goto(url, { waitUntil: 'load' });
        await this.prete();
    }
    async prete(ms = 900): Promise<void> {
        await this.vivre();
        await this.page.waitForLoadState('networkidle', { timeout: 4_000 }).catch(() => undefined);
        await this.page.evaluate(async () => {
            await document.fonts.ready;
            const vues = Array.from(document.images).filter((i) => { const r = i.getBoundingClientRect(); return r.bottom > -200 && r.top < window.innerHeight + 200 && r.width > 0; });
            await Promise.race([Promise.all(vues.map((i) => i.complete ? i.decode().catch(() => undefined) : new Promise((r) => { i.onload = i.onerror = r; }))), new Promise((r) => { setTimeout(r, 6_000); })]);
        }).catch(() => undefined);
        await attendre(ms);
    }
    /** Charge toutes les images de la page (chargement différé), puis revient en haut. */
    async parcourir(): Promise<void> {
        await this.vivre();
        const h = await this.page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < Math.min(h, 5000); y += 600) { await this.page.evaluate((v) => window.scrollTo(0, v), y); await attendre(180); }
        await this.page.evaluate(() => window.scrollTo(0, 0));
        await this.prete();
    }

    private async figer(): Promise<void> {
        if (this.gele || !this.horloge) return;
        // L'horloge continue pendant l'aller-retour : l'arrêt vise un instant un peu plus tard, et recommence s'il est déjà passé
        for (let marge = 60; ; marge *= 3) {
            const t = await this.page.evaluate(() => Date.now());
            try { await this.page.clock.pauseAt(t + marge); break; } catch (e) { if (marge > 5_000 || !/to the past/.test(String(e))) throw e; }
        }
        await this.cdp.send('Animation.setPlaybackRate', { playbackRate: 0 });
        await this.page.evaluate(() => { (window as unknown as { __film: { connus: WeakMap<Animation, number> } }).__film.connus = new WeakMap(); });
        this.gele = true;
    }
    /** Rend la page à la vitesse normale (réseau, saisies hors champ). */
    async vivre(): Promise<void> {
        if (!this.gele) return;
        this.gele = false;
        await this.cdp.send('Animation.setPlaybackRate', { playbackRate: 1 });
        const retard = Date.now() - await this.page.evaluate(() => Date.now()).catch(() => Date.now());
        if (retard > 50) await this.page.clock.fastForward(retard);
        await this.page.clock.resume();
    }

    private async prise(png: boolean): Promise<Buffer> {
        // Le cadre se compte depuis le haut du document : il suit donc le défilement
        const [x, y] = await this.page.evaluate(() => [window.scrollX, window.scrollY]);
        const r = await this.cdp.send('Page.captureScreenshot', {
            ...(png ? { format: 'png' as const, optimizeForSpeed: true } : { format: 'jpeg' as const, quality: 93 }),
            clip: { x, y, width: 390, height: 844, scale: 4 },
        });
        return Buffer.from(r.data, 'base64');
    }
    private async mesurer(cadres: Cadres = {}): Promise<Record<string, Cadre>> {
        const out: Record<string, Cadre> = {};
        for (const [nom, l] of Object.entries(cadres)) {
            const b = await l.first().boundingBox({ timeout: 1_500 }).catch(() => null);
            if (b) out[nom] = { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) };
            else console.warn(`[film] cadre « ${nom} » introuvable`);
        }
        return out;
    }

    /** Filme un geste et tout ce qu'il produit. */
    async etape(nom: string, declencher: () => Promise<unknown>, o: Options = {}): Promise<void> {
        const t0 = Date.now();
        await this.figer();
        const dossier = path.join(IMAGES, nom);
        fs.rmSync(dossier, { recursive: true, force: true });
        fs.mkdirSync(dossier, { recursive: true });
        const ext = o.png ? 'png' : 'jpg';
        const images: Array<{ f: string; t: number }> = [];
        let temps = 0, calmes = 0, dernier: Buffer | null = null, doigt = false;
        const garder = (b: Buffer): void => {
            const f = `${String(images.length).padStart(3, '0')}.${ext}`;
            fs.writeFileSync(path.join(dossier, f), b);
            images.push({ f, t: temps });
            dernier = b;
        };
        const avant = await this.mesurer(o.cadres);
        garder(await this.prise(o.png === true));
        await declencher();
        doigt = o.relacher !== undefined;
        const max = o.compte ?? o.max ?? 90, calme = o.calme ?? 12;
        let attentes = 0, tours = 0;
        for (; o.depuis && !(await o.depuis().catch(() => false)); attentes++) {
            if (attentes > 400) throw new Error(`étape ${nom} : le changement attendu n’est pas arrivé`);
            if (doigt && attentes === 3) { await this.page.mouse.up(); doigt = false; }
            await this.pas();
            await attendre(50);
        }
        attentes = 0;
        for (let i = 0; i < max;) {
            // Chaque tour compte, même si l'écran ne change pas sous le doigt : l'appui dure toujours le même temps
            if (doigt && tours >= (o.relacher ?? 0)) { await this.page.mouse.up(); doigt = false; calmes = 0; }
            if (++tours > 1_500) throw new Error(`étape ${nom} : l’écran ne se stabilise jamais`);
            const geste = o.puis?.[i];
            if (geste) { delete o.puis![i]; await geste(); }
            const vue = await this.pas();
            if (vue === 'perdue') { await attendre(40); if (++attentes > 400) throw new Error(`étape ${nom} : page perdue`); continue; }
            if (vue === 'attente') { await attendre(20); if (++attentes > 600) throw new Error(`étape ${nom} : transition bloquée`); continue; }
            const b = await this.prise(o.png === true).catch(() => null);
            if (!b) { await attendre(40); if (++attentes > 400) throw new Error(`étape ${nom} : image impossible`); continue; }
            const pareille = dernier !== null && b.equals(dernier as Buffer);
            if (!pareille) { temps += PAS; garder(b); calmes = 0; i++; continue; }
            // Un défilement en cours garde sa durée, même si l'image ne change pas (zone unie, première image de la courbe)
            if (vue === 'glisse') { temps += PAS; calmes = 0; if (o.compte !== undefined) i++; continue; }
            calmes++;
            if (o.compte !== undefined || o.pauses) { temps += PAS; i++; } else if (calmes <= 4) temps += PAS;
            if (o.compte === undefined && calmes >= calme && !doigt) {
                if (Object.keys(o.puis ?? {}).length > 0) { if (!o.pauses) i++; continue; }
                if (!o.jusqua || await o.jusqua().catch(() => false)) break;
                await attendre(60);
                if (++attentes > 500) throw new Error(`étape ${nom} : rien de nouveau à l’écran (attente dépassée)`);
            }
        }
        if (doigt) await this.page.mouse.up();
        // Une animation d'attente peut remplir toute la durée : le résultat, lui, doit être là
        for (let n = 0; o.jusqua && !(await o.jusqua().catch(() => false)); n++) { if (n > 400) throw new Error(`étape ${nom} : résultat jamais arrivé`); await this.pas(); await attendre(40); }
        const apres = await this.mesurer(o.cadres);
        this.noter(nom, { images, avant, apres });
        console.log(`[film] ${nom} : ${images.length} images, ${temps} ms, tourné en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    }
    private async pas(): Promise<string> {
        try {
            if (this.horloge) await this.page.clock.runFor(PAS);
            if (this.perdue && this.horloge) { await this.cdp.send('Animation.setPlaybackRate', { playbackRate: 0 }); this.perdue = false; }
            return await this.page.evaluate((ms) => (window as unknown as { __avancer: (ms: number) => string }).__avancer(ms), PAS);
        } catch (e) {
            if (/context was destroyed|navigat|Cannot find context/i.test(String(e))) { this.perdue = true; return 'perdue'; }
            throw e;
        }
    }
    /** Garde un élément à sa place à l'écran pendant les étapes suivantes ; null pour arrêter. */
    async ancrer(sel: string | null): Promise<void> {
        await this.page.evaluate((s) => {
            const f = (window as unknown as { __film: { ancre: null | { sel: string; y: number } } }).__film, e = s && document.querySelector(s);
            f.ancre = s && e ? { sel: s, y: e.getBoundingClientRect().top } : null;
        }, sel);
    }
    noter(nom: string, contenu: Record<string, unknown>): void {
        fs.mkdirSync(JOURNAL, { recursive: true });
        fs.writeFileSync(path.join(JOURNAL, `${nom}.json`), JSON.stringify({ etape: nom, ...contenu }));
    }

    /** Une seule image, écran au repos. */
    async photo(nom: string, cadres: Cadres = {}, png = false): Promise<void> {
        await this.figer();
        const dossier = path.join(IMAGES, nom);
        fs.rmSync(dossier, { recursive: true, force: true });
        fs.mkdirSync(dossier, { recursive: true });
        const f = png ? '000.png' : '000.jpg';
        const c = await this.mesurer(cadres);
        fs.writeFileSync(path.join(dossier, f), await this.prise(png));
        this.noter(nom, { images: [{ f, t: 0 }], avant: c, apres: c });
        console.log(`[film] ${nom} : photo`);
    }
    /** Appui du doigt : l'état appuyé de l'application dure 6 images, puis on relâche. */
    async appui(nom: string, cible: Locator, o: Options = {}): Promise<void> {
        const b = await cible.first().boundingBox();
        if (!b) throw new Error(`étape ${nom} : élément à toucher invisible`);
        await this.etape(nom, async () => { await this.page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await this.page.mouse.down(); }, { relacher: 6, ...o, cadres: { touche: cible, ...o.cadres } });
    }
    /** Fait défiler jusqu'à une hauteur (ou un élément placé à `marge` px du haut). */
    async defiler(nom: string, cible: Locator | number, ms = 700, marge = 90, o: Options = {}): Promise<void> {
        const y = typeof cible === 'number' ? cible : await cible.first().evaluate((e, m) => e.getBoundingClientRect().top + window.scrollY - m, marge);
        await this.etape(nom, () => this.page.evaluate(([v, d]) => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            (window as unknown as { __glisser: (c: Window, a: string, v: number, ms: number) => void }).__glisser(window, 'y', Math.max(0, Math.min(max, v)), d);
        }, [y, ms] as const), { max: 120, ...o });
    }
    /** La vraie barre « Glisser pour payer » : le doigt parcourt toute la course, une image par position. Le doigt reste posé. */
    async glisserPourPayer(nom: string, portee: Locator, positions = 44): Promise<{ lacher: () => Promise<void> }> {
        const barre = portee.getByTestId('glisser-payer');
        const poignee = barre.getByRole('button').first();
        await poignee.waitFor();
        await this.prete(500);
        await this.figer();
        const p = await poignee.boundingBox(), piste = await poignee.evaluate((e) => { const r = e.parentElement!.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
        if (!p) throw new Error(`étape ${nom} : poignée invisible`);
        const course = piste.w - p.width - 2 * (p.x - piste.x);
        const dossier = path.join(IMAGES, nom);
        fs.rmSync(dossier, { recursive: true, force: true });
        fs.mkdirSync(dossier, { recursive: true });
        const images: Array<{ f: string; t: number; p: number }> = [];
        const x0 = p.x + p.width / 2, y0 = p.y + p.height / 2;
        await this.page.mouse.move(x0, y0);
        const garder = async (part: number): Promise<void> => {
            const f = `${String(images.length).padStart(3, '0')}.png`;
            fs.writeFileSync(path.join(dossier, f), await this.prise(true));
            images.push({ f, t: images.length * PAS, p: +part.toFixed(4) });
        };
        await garder(0);
        await this.page.mouse.down();
        for (let i = 1; i <= positions; i++) {
            const part = i / positions;
            await this.page.mouse.move(x0 + course * part, y0);
            await this.pas(); await this.pas();
            await garder(part);
        }
        this.noter(nom, { images, avant: { piste, poignee: { x: p.x, y: p.y, w: p.width, h: p.height } }, course });
        console.log(`[film] ${nom} : ${images.length} positions, course ${course.toFixed(0)} px`);
        return { lacher: async () => { await this.page.mouse.up(); } };
    }

    /** Écran, structure et erreur d'une séquence qui n'a pas abouti. */
    async constat(sequence: string, erreur: unknown): Promise<void> {
        fs.mkdirSync(ECHECS, { recursive: true });
        const base = path.join(ECHECS, sequence);
        fs.writeFileSync(`${base}.txt`, `${this.page.url()}\n\n${erreur instanceof Error ? erreur.stack ?? erreur.message : String(erreur)}\n\n${await this.page.locator('body').ariaSnapshot({ timeout: 5_000 }).catch((e: unknown) => `structure illisible : ${String(e)}`)}`);
        const b = await this.prise(false).catch(() => null);
        if (b) fs.writeFileSync(`${base}.jpg`, b);
    }
}
