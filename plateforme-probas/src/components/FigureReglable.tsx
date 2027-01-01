/** Figure dont des curseurs règlent le dessin : sert à chercher une position ou à relever des mesures. */
import { useState } from 'react';
import type { Manip } from '../engine/questions';
import { nf } from '../engine/format';
import MathText, { Figure } from './MathText';

interface Props {
  m: Manip;
  valeurs?: number[];
  onChange?: (v: number[]) => void;
  desactive?: boolean;
}

const arr = (v: number) => Math.round(v * 1e4) / 1e4 || 0;

export default function FigureReglable({ m, valeurs, onChange, desactive }: Props) {
  const [libre, setLibre] = useState(() => m.s.map((c) => c.depart));
  const v = valeurs || libre;
  const regler = (k: number, x: number) => {
    const c = m.s[k];
    const n = v.slice();
    n[k] = arr(Math.min(c.max, Math.max(c.min, x)));
    (onChange || setLibre)(n);
  };
  return (
    <div className="reglable">
      <Figure html={`<svg viewBox="0 0 340 ${m.h}" role="img" aria-label="Figure à régler">${m.d(...v)}</svg>`} />
      {m.b && <MathText className="lecture" src={m.b(...v)} />}
      {m.s.map((c, k) => (
        <div key={k} className="reglage">
          <div className="reglage-nom">
            <MathText as="span" src={c.nom} />
            <b>
              {nf(v[k])}
              {c.unite ? (c.unite === '°' ? '°' : `\u00a0${c.unite}`) : ''}
            </b>
          </div>
          <div className="reglage-ligne">
            <button type="button" aria-label={`Diminuer : ${c.nom}`} disabled={desactive || v[k] <= c.min} onClick={() => regler(k, v[k] - c.pas)}>
              −
            </button>
            <input type="range" aria-label={c.nom} min={c.min} max={c.max} step={c.pas} value={v[k]} disabled={desactive} onChange={(e) => regler(k, Number(e.target.value))} />
            <button type="button" aria-label={`Augmenter : ${c.nom}`} disabled={desactive || v[k] >= c.max} onClick={() => regler(k, v[k] + c.pas)}>
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
