/** Lecteur des explications animées : une étape à la fois, avec son calcul et sa légende. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FILMS } from '../engine/registre';
import { jetons } from '../engine/mathText';
import MathText from './MathText';

const lisse = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const sansMouvement = () => typeof matchMedia === 'undefined' || matchMedia('(prefers-reduced-motion:reduce)').matches;

export default function Film({ id }: { id: string }) {
  const def = FILMS[id];
  const film = useMemo(() => def?.film(), [def]);
  const [i, setI] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const raf = useRef(0);
  const lance = useRef(false);

  const dessine = useCallback(
    (n: number, t: number) => {
      if (svg.current && film?.d) svg.current.innerHTML = film.d((e, a = 0, b = 1) => (n > e ? 1 : n < e ? 0 : lisse((t - a) / (b - a))), n, t);
    },
    [film]
  );
  const joue = useCallback(
    (n: number) => {
      cancelAnimationFrame(raf.current);
      if (!film) return;
      if (sansMouvement()) return dessine(n, 1);
      const duree = film.s[n][2] || film.ms || 2300;
      let t0 = 0;
      const pas = (h: number) => {
        t0 = t0 || h;
        const t = Math.min(1, (h - t0) / duree);
        dessine(n, t);
        if (t < 1) raf.current = requestAnimationFrame(pas);
      };
      dessine(n, 0);
      raf.current = requestAnimationFrame(pas);
    },
    [film, dessine]
  );
  useEffect(() => {
    dessine(0, 0);
    const el = svg.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      dessine(0, 1);
      return;
    }
    const o = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting && !lance.current) {
          lance.current = true;
          o.disconnect();
          joue(0);
        }
      },
      { threshold: 0.6 }
    );
    o.observe(el);
    return () => {
      o.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [dessine, joue]);

  if (!film) return null;
  const derniere = i === film.s.length - 1;
  const aller = (n: number) => {
    setI(n);
    joue(n);
  };
  const [calcul, legende] = film.s[i];
  return (
    <figure className="film" data-film={id}>
      <div className="film-titre">
        <b>{def.titre}</b>
        <span>
          {i + 1} sur {film.s.length}
        </span>
      </div>
      {film.d && <svg ref={svg} viewBox={`0 0 340 ${film.h}`} role="img" aria-label={`Animation : ${def.titre}`} />}
      {calcul && <MathText className="film-calcul" src={jetons(calcul)} />}
      <div aria-live="polite">
        <MathText className="film-legende" src={jetons(legende)} />
      </div>
      <div className="film-boutons">
        <button type="button" className="btn sec petit" disabled={!i} onClick={() => aller(i - 1)}>
          Précédent
        </button>
        <button type="button" className="btn sec petit" onClick={() => joue(i)}>
          Revoir
        </button>
        <button type="button" className="btn petit" onClick={() => aller(derniere ? 0 : i + 1)}>
          {derniere ? 'Depuis le début' : 'Suivant'}
        </button>
      </div>
    </figure>
  );
}
