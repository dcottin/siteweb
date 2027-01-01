/**
 * Lecteur des explications animées. Les étapes s'enchaînent seules, avec le temps de lire chaque légende ;
 * les boutons permettent de faire une pause, de revenir en arrière ou de passer à la suite.
 * Dans le calcul, un nombre repris glisse jusqu'à sa nouvelle place et un résultat naît des nombres qui le donnent.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FILMS } from '../engine/registre';
import { jetons, visible } from '../engine/mathText';
import MathText from './MathText';

const lisse = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const sansMouvement = () => typeof matchMedia === 'undefined' || matchMedia('(prefers-reduced-motion:reduce)').matches;
/** temps laissé pour lire une étape, selon la longueur de sa légende ; une image d'entrée immobile reste moins longtemps */
const pause = (texte: string, entree: boolean) => (entree ? 700 + visible(texte).length * 25 : Math.min(5500, 1200 + visible(texte).length * 40));
interface Place {
  x: number;
  y: number;
}
const places = (el: HTMLElement): Map<string, Place> => {
  const o = el.getBoundingClientRect(), M = new Map<string, Place>();
  el.querySelectorAll<HTMLElement>('.tk[data-k]').forEach((t) => {
    const r = t.getBoundingClientRect();
    M.set(t.dataset.k!, { x: r.left + r.width / 2 - o.left, y: r.top + r.height / 2 - o.top });
  });
  return M;
};
/** déplace les nombres du calcul depuis leur place à l'étape précédente */
function glisse(el: HTMLElement, avant: Map<string, Place>): void {
  const apres = places(el);
  el.querySelectorAll<HTMLElement>('.tk[data-k]').forEach((t) => {
    if (!t.animate) return;
    const ici = apres.get(t.dataset.k!)!, meme = avant.get(t.dataset.k!);
    if (meme) {
      if (Math.hypot(meme.x - ici.x, meme.y - ici.y) > 2) t.animate([{ transform: `translate(${meme.x - ici.x}px,${meme.y - ici.y}px)` }, { transform: 'none' }], { duration: 800, easing: 'ease-in-out' });
      return;
    }
    const sources = (t.dataset.f || '').split(',').map((k) => avant.get(k) || apres.get(k)).filter((z): z is Place => !!z);
    if (!sources.length) return void t.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'ease-out', fill: 'backwards' });
    const x = sources.reduce((s, z) => s + z.x, 0) / sources.length, y = sources.reduce((s, z) => s + z.y, 0) / sources.length;
    t.animate([{ opacity: 0, transform: `translate(${x - ici.x}px,${y - ici.y}px)` }, { opacity: 1, transform: `translate(${x - ici.x}px,${y - ici.y}px)`, offset: 0.3 }, { opacity: 1, transform: 'none' }], { duration: 1100, easing: 'ease-in-out', fill: 'backwards' });
  });
}

export default function Film({ id }: { id: string }) {
  const def = FILMS[id];
  const film = useMemo(() => def?.film(), [def]);
  const [i, setI] = useState(0);
  const [lecture, setLecture] = useState(false);
  const cadre = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const calc = useRef<HTMLDivElement>(null);
  const avant = useRef<Map<string, Place> | null>(null);
  const raf = useRef(0);
  const minuteur = useRef(0);
  const n = film?.s.length || 0;

  const dessine = useCallback(
    (e: number, t: number) => {
      if (svg.current && film?.d) svg.current.innerHTML = film.d((k, a = 0, b = 1) => (e > k ? 1 : e < k ? 0 : lisse((t - a) / (b - a))), e, t);
    },
    [film]
  );
  const arreter = useCallback(() => {
    cancelAnimationFrame(raf.current);
    clearTimeout(minuteur.current);
  }, []);
  /** joue le dessin d'une étape, puis appelle `fin` */
  const joue = useCallback(
    (e: number, fin?: (immobile: boolean) => void) => {
      arreter();
      if (!film) return;
      const duree = film.s[e][2] || film.ms || 2300;
      // une étape sans mouvement ne fait pas attendre : on passe directement au temps de lecture
      const d = film.d, a = (t: number) => d?.((k, x = 0, y = 1) => (e > k ? 1 : e < k ? 0 : lisse((t - x) / (y - x))), e, t);
      if (!d || (a(0) === a(1) && a(0) === a(0.5))) {
        dessine(e, 1);
        return fin?.(true);
      }
      let t0 = 0;
      const pas = (h: number) => {
        t0 = t0 || h;
        const t = Math.min(1, (h - t0) / duree);
        dessine(e, t);
        if (t < 1) raf.current = requestAnimationFrame(pas);
        else fin?.(false);
      };
      dessine(e, 0);
      raf.current = requestAnimationFrame(pas);
    },
    [film, dessine, arreter]
  );
  const montrer = useCallback((e: number) => {
    avant.current = calc.current ? places(calc.current) : null;
    setI(e);
  }, []);
  /** lit le film à partir de l'étape e, sans intervention */
  const lire = useCallback(
    (e: number) => {
      if (!film) return;
      setLecture(true);
      montrer(e);
      joue(e, (immobile) => {
        if (e >= n - 1) return setLecture(false);
        minuteur.current = window.setTimeout(() => lire(e + 1), pause(film.s[e][0] + film.s[e][1], !e && immobile));
      });
    },
    [film, joue, montrer, n]
  );
  useLayoutEffect(() => {
    if (calc.current && avant.current) glisse(calc.current, avant.current);
    avant.current = null;
  }, [i]);
  useEffect(() => {
    dessine(0, 0);
    const el = cadre.current;
    // départ automatique, sauf si l'appareil limite les animations : le bouton « Lire » lance alors le film
    if (!el || typeof IntersectionObserver === 'undefined' || sansMouvement()) return dessine(0, 1);
    const o = new IntersectionObserver(
      (e) => {
        if (!e.some((z) => z.isIntersecting)) return;
        o.disconnect();
        lire(0);
      },
      { threshold: 0.4 }
    );
    o.observe(el);
    return () => {
      o.disconnect();
      arreter();
    };
  }, [dessine, lire, arreter]);

  if (!film) return null;
  const aller = (e: number) => {
    setLecture(false);
    montrer(e);
    joue(e);
  };
  const stop = () => {
    arreter();
    dessine(i, 1);
    setLecture(false);
  };
  const [calcul, legende] = film.s[i];
  // hauteur réservée au calcul : la page ne bouge pas quand on change d'étape
  const haut = film.s.some(([c]) => /frc|\{/.test(c)) ? '4em' : film.s.some(([c]) => c) ? '2.2em' : undefined;
  return (
    <figure ref={cadre} className="film" data-film={id} data-etape={i + 1}>
      <div className="film-titre">
        <b>{def.titre}</b>
        <span>
          {i + 1} sur {n}
        </span>
      </div>
      {film.d && <svg ref={svg} viewBox={`0 0 340 ${film.h}`} role="img" aria-label={`Animation : ${def.titre}`} />}
      <div ref={calc} className="grid items-center" style={{ minHeight: haut }}>
        {calcul && <MathText key={i} className="film-calcul" src={jetons(calcul)} />}
      </div>
      {/* toutes les légendes occupent la même place : la hauteur est celle de la plus longue */}
      <div className="film-legendes">
        {film.s.map(([, l], k) => (
          <div key={k} className="fantome" aria-hidden="true">
            <MathText className="film-legende" src={jetons(l)} />
          </div>
        ))}
        <div aria-live="polite">
          <MathText key={i} className="film-legende" src={jetons(legende)} />
        </div>
      </div>
      <div className="film-avance" aria-hidden="true">
        {film.s.map((_, k) => (
          <i key={k} className={k <= i ? 'fait' : ''} />
        ))}
      </div>
      <div className="film-boutons">
        <button type="button" className="btn sec petit" disabled={!i} onClick={() => aller(i - 1)}>
          Précédent
        </button>
        <button type="button" className="btn petit" onClick={() => (lecture ? stop() : lire(i === n - 1 ? 0 : i))}>
          {lecture ? 'Pause' : i === n - 1 ? 'Revoir' : 'Lire'}
        </button>
        <button type="button" className="btn sec petit" disabled={i === n - 1} onClick={() => aller(i + 1)}>
          Suivant
        </button>
      </div>
    </figure>
  );
}
