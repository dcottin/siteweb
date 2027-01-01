/**
 * Figure à manipuler : toucher les objets, glisser sur le dessin, ou utiliser les boutons et curseurs placés dessous.
 * Toutes les actions existent au clavier (boutons et curseurs).
 */
import { useRef, useState, type PointerEvent, type MouseEvent } from 'react';
import type { Manip } from '../engine/questions';
import { nf } from '../engine/format';
import MathText, { Figure } from './MathText';

interface Props {
  m: Manip;
  valeurs?: number[];
  onChange?: (v: number[]) => void;
  desactive?: boolean;
  /** position de départ, à la place de celle de la figure */
  depart?: number[];
}

const arr = (v: number) => Math.round(v * 1e4) / 1e4 || 0;

export default function FigureReglable({ m, valeurs, onChange, desactive, depart }: Props) {
  const [libre, setLibre] = useState(() => depart || m.s.map((c) => c.depart));
  const v = valeurs || libre;
  const prise = useRef<{ x: number; y: number; v: number[]; l: number } | null>(null);
  const borner = (k: number, x: number) => {
    const c = m.s[k];
    const t = c.min + Math.round((x - c.min) / c.pas) * c.pas;
    return arr(Math.min(c.max, Math.max(c.min, t)));
  };
  const poser = (n: number[]) => {
    if (n.some((x, k) => x !== v[k])) (onChange || setLibre)(n);
  };
  const regler = (k: number, x: number) => poser(v.map((y, i) => (i === k ? borner(k, x) : y)));
  const toucher = (e: MouseEvent) => {
    const r = (e.target as Element).closest?.('[data-r]')?.getAttribute('data-r')?.match(/^(\d):([+=-])(.+)$/);
    if (!r || desactive) return;
    const k = Number(r[1]), x = Number(r[3]);
    regler(k, r[2] === '=' ? x : v[k] + (r[2] === '-' ? -x : x) * m.s[k].pas);
  };
  // glisser sur la figure : toute la largeur correspond à toute l'étendue du réglage
  const glisse = !m.objets && !desactive;
  const debut = (e: PointerEvent<HTMLDivElement>) => {
    if (!glisse || e.button > 0) return;
    prise.current = { x: e.clientX, y: e.clientY, v, l: e.currentTarget.clientWidth };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const bouge = (e: PointerEvent<HTMLDivElement>) => {
    const p = prise.current;
    if (!p) return;
    const d = [(e.clientX - p.x) / p.l, (p.y - e.clientY) / (p.l * 0.6)];
    poser(m.s.map((c, k) => borner(k, p.v[k] + d[k] * 1.25 * (c.max - c.min))));
  };
  const fin = () => (prise.current = null);
  return (
    <div className={`reglable ${m.objets ? 'objets' : ''}`}>
      <p className="geste">{m.objets ? 'Toucher les objets ou utiliser les boutons.' : 'Glisser le doigt ou la souris sur la figure, ou utiliser le curseur.'}</p>
      <div className={`scene ${glisse ? (m.s.length > 1 ? 'glisse-2' : 'glisse-1') : ''}`} onClick={toucher} onPointerDown={debut} onPointerMove={bouge} onPointerUp={fin} onPointerCancel={fin}>
        <Figure html={`<svg viewBox="0 0 340 ${m.h}" role="img" aria-label="Figure à manipuler">${m.d(...v)}</svg>`} />
      </div>
      {m.b && (
        <div aria-live="polite">
          <MathText className="lecture" src={m.b(...v)} />
        </div>
      )}
      {m.s.map((c, k) => {
        const unite = c.unite ? (c.unite === '°' ? '°' : `\u00a0${c.unite}`) : '';
        const bas = desactive || v[k] <= c.min, haut = desactive || v[k] >= c.max;
        return (
          <div key={k} className="reglage">
            <div className="reglage-nom">
              <MathText as="span" src={c.nom} />
              <b>
                {nf(v[k])}
                {unite}
              </b>
            </div>
            {c.g ? (
              <div className="gestes">
                <button type="button" aria-label={`Diminuer : ${c.nom}`} disabled={bas} onClick={() => regler(k, v[k] - c.pas)}>
                  − {c.g.moins}
                </button>
                <button type="button" className="plus" aria-label={`Augmenter : ${c.nom}`} disabled={haut} onClick={() => regler(k, v[k] + c.pas)}>
                  + {c.g.plus}
                </button>
                {(c.g.pas || []).flatMap((p) => [
                  <button key={`m${p}`} type="button" disabled={bas} onClick={() => regler(k, v[k] - p)}>
                    − {nf(p)}
                    {unite}
                  </button>,
                  <button key={`p${p}`} type="button" className="plus" disabled={haut} onClick={() => regler(k, v[k] + p)}>
                    + {nf(p)}
                    {unite}
                  </button>
                ])}
              </div>
            ) : (
              <div className="reglage-ligne">
                <button type="button" aria-label={`Diminuer : ${c.nom}`} disabled={bas} onClick={() => regler(k, v[k] - c.pas)}>
                  −
                </button>
                <input type="range" aria-label={c.nom} min={c.min} max={c.max} step={c.pas} value={v[k]} disabled={desactive} onChange={(e) => regler(k, Number(e.target.value))} />
                <button type="button" aria-label={`Augmenter : ${c.nom}`} disabled={haut} onClick={() => regler(k, v[k] + c.pas)}>
                  +
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
