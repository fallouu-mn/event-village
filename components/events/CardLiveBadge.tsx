'use client';

import { useEffect } from 'react';
import { isLiveAt, nextLiveChange, liveWindowFromIso } from '@/lib/events/live-status';
import { watchLiveDots } from '@/lib/ui/live-dots';
import { cardCountdown } from '@/lib/events/countdown';
import { comingWeekday, nextRelativeChange, relativeDay, relativeWhen } from '@/lib/events/relative-day';
import { CARD_COUNTDOWN_ATTR, CARD_RELATIVE_ATTR, CARD_WEEK_ATTR, CARD_WHEN_ATTR, COUNTDOWN_WITHIN_ATTR, LIVE_BADGE_ATTR } from './card-attrs';

/**
 * Design 1b (point 11) — badges « En cours » des cartes, calculés sur le téléphone par un SEUL îlot par page : chaque carte
 * porte son badge rendu masqué (`hidden`, instants ISO du début et de la fin retenue dans `data-starts` / `data-ends`) ;
 * cet îlot l'affiche entre le début et la fin, et pose une seule minuterie sur le prochain changement de toutes les cartes
 * (le badge apparaît et disparaît à la bonne minute, page ouverte, malgré le cache de 60 s). Cartes ajoutées plus tard
 * (Explorer, « Près de chez vous ») : relues à chaque ajout. Aucune carte n'hydrate de composant pour son badge (run 376).
 * Design 1d (point 4) : la même minuterie remplit le compte à rebours de chaque carte (« Commence dans 2 j 4 h », puis à
 * la minute le dernier jour ; rien à plus de 7 jours ; masqué pendant l'événement, le badge « En cours » le dit déjà).
 * Lot design 2c : un compte à rebours borné (`data-within`, en ms ; héros de l'accueil : 48 h) reste masqué au-delà ; et
 * la date d'une carte devient « Ce soir · 20:00 », « Aujourd’hui · 14:00 » ou « Demain · 20:00 » quand elle est proche
 * (lib/events/relative-day.ts) : texte posé dans un élément vide rendu masqué, la date d'à côté masquée ; rien sinon.
 * Nouvel accueil (lot design 2c) : pastille seule « Ce soir », « Aujourd’hui », « Demain » (CARD_RELATIVE_ATTR), montrée
 * seulement quand c'est vrai. Accueil v3 : avec CARD_WEEK_ATTR (bloc « À la une »), aussi « Ce samedi » sur six jours.
 */
export function CardLiveBadges() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let frame = 0;
    const apply = (): void => {
      frame = 0;
      if (timer) clearTimeout(timer);
      const now = new Date();
      let next: number | null = null;
      document.querySelectorAll<HTMLElement>(`[${LIVE_BADGE_ATTR}]`).forEach((el) => {
        const window = liveWindowFromIso(el.dataset.starts, el.dataset.ends);
        const live = isLiveAt(window, now);
        if (el.hidden === live) el.hidden = !live;
        const change = nextLiveChange(window, now);
        if (change && (next === null || change.getTime() < next)) next = change.getTime();
      });
      document.querySelectorAll<HTMLElement>(`[${CARD_COUNTDOWN_ATTR}]`).forEach((el) => {
        const cd = cardCountdown(now.getTime(), el.dataset.starts, el.dataset.ends);
        const within = Number(el.getAttribute(COUNTDOWN_WITHIN_ATTR));
        const far = within > 0 && Date.parse(el.dataset.starts ?? '') - now.getTime() > within;
        const text = !far && (cd.kind === 'days' || cd.kind === 'clock') ? cd.text : null;
        // Texte posé seulement s'il change : l'observateur ci-dessous ne relance rien pour rien
        if (text === null) {
          if (!el.hidden) el.hidden = true;
        } else {
          if (el.textContent !== text) el.textContent = text;
          if (el.hidden) el.hidden = false;
        }
        if (cd.nextIn !== null) {
          const at = now.getTime() + cd.nextIn;
          if (next === null || at < next) next = at;
        }
      });
      let relative = false;
      document.querySelectorAll<HTMLElement>(`[${CARD_WHEN_ATTR}]`).forEach((el) => {
        relative = true;
        const week = el.hasAttribute(CARD_WEEK_ATTR) ? comingWeekday(now.getTime(), el.dataset.starts) : null;
        const label = relativeDay(now.getTime(), el.dataset.starts) ?? week?.label;
        const date = el.previousElementSibling as HTMLElement | null;
        if (label) {
          const text = relativeWhen(label, el.dataset.time);
          if (el.textContent !== text) el.textContent = text;
          if (el.hidden) el.hidden = false;
          if (date && !date.hidden) date.hidden = true;
        } else {
          if (!el.hidden) el.hidden = true;
          if (date?.hidden) date.hidden = false;
        }
      });
      document.querySelectorAll<HTMLElement>(`[${CARD_RELATIVE_ATTR}]`).forEach((el) => {
        relative = true;
        const week = el.hasAttribute(CARD_WEEK_ATTR) ? comingWeekday(now.getTime(), el.dataset.starts) : null;
        const label = relativeDay(now.getTime(), el.dataset.starts) ?? (week && `${week.label} · dans ${week.inDays} jours`);
        if (label) {
          if (el.textContent !== label) el.textContent = label;
          if (el.hidden) el.hidden = false;
        } else if (!el.hidden) {
          el.hidden = true;
        }
      });
      if (relative) {
        const at = nextRelativeChange(now.getTime());
        if (next === null || at < next) next = at;
      }
      if (next !== null) timer = setTimeout(apply, Math.max(1_000, Math.min(next - now.getTime() + 250, 2_000_000_000)));
    };
    const schedule = (): void => { if (!frame) frame = requestAnimationFrame(apply); };
    apply();
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    const onVisible = (): void => { if (document.visibilityState === 'visible') schedule(); };
    document.addEventListener('visibilitychange', onVisible);
    // Décision du 18/11 : halo des points (3 pulsations) seulement à l'écran (lib/ui/live-dots.ts)
    const stopDots = watchLiveDots();
    return () => {
      stopDots();
      if (timer) clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
  return null;
}
