/**
 * Simulateur d'expériences aléatoires (Seconde) couplé au graphique de stabilisation des fréquences,
 * et mode « échantillons » pour voir la fluctuation d'un échantillon à l'autre.
 */
import { useMemo, useState } from 'react';
import { nf } from '../engine/format';

export interface Experience {
  id: string;
  nom: string;
  evt: string;
  p: number;
  /** probabilité affichée */
  pTexte: string;
}

export const EXPERIENCES: Experience[] = [
  { id: 'piece', nom: 'Lancer une pièce', evt: 'obtenir Pile', p: 0.5, pTexte: '0,5' },
  { id: 'de', nom: 'Lancer un dé à 6 faces', evt: 'obtenir 6', p: 1 / 6, pTexte: '1/6 ≈ 0,17' },
  { id: 'roue', nom: 'Faire tourner la roue du quiz', evt: 'obtenir « Musique »', p: 0.2, pTexte: '0,2' },
  { id: 'urne', nom: 'Tirer un jeton dans un sac de 10 jetons dont 3 rouges', evt: 'obtenir un jeton rouge', p: 0.3, pTexte: '0,3' }
];

const W = 340,
  H = 200,
  ML = 34,
  MB = 26,
  MT = 10,
  MR = 10;

export function GraphiqueStabilisation({ points, p, n }: { points: [number, number][]; p: number; n: number }) {
  const X = (k: number) => ML + (k / Math.max(n, 10)) * (W - ML - MR);
  const Y = (f: number) => MT + (1 - f) * (H - MT - MB);
  const d = points.map(([k, f], i) => `${i ? 'L' : 'M'}${X(k).toFixed(1)} ${Y(f).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full max-w-[520px]" role="img" aria-label="Fréquence en fonction du nombre de lancers">
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <g key={v}>
          <line x1={ML} x2={W - MR} y1={Y(v)} y2={Y(v)} stroke="#E9ECEF" />
          <text x={ML - 4} y={Y(v) + 4} textAnchor="end" fontSize={10}>
            {nf(v)}
          </text>
        </g>
      ))}
      <line x1={ML} x2={W - MR} y1={Y(p)} y2={Y(p)} stroke="#E8590C" strokeDasharray="5 4" strokeWidth={1.6} />
      <text x={W - MR} y={Y(p) - 4} textAnchor="end" fontSize={10} fill="#E8590C" fontWeight={700}>
        probabilité
      </text>
      <line x1={ML} x2={ML} y1={MT} y2={H - MB} stroke="#2B2A6B" />
      <line x1={ML} x2={W - MR} y1={H - MB} y2={H - MB} stroke="#2B2A6B" />
      <text x={W - MR} y={H - 8} textAnchor="end" fontSize={10}>
        nombre d&apos;essais : {Math.max(n, 10)}
      </text>
      {d && <path d={d} fill="none" stroke="#4338CA" strokeWidth={2} strokeLinejoin="round" />}
    </svg>
  );
}

export default function Simulateur({ compact = false }: { compact?: boolean }) {
  const [exp, setExp] = useState<Experience>(EXPERIENCES[compact ? 2 : 0]);
  const [n, setN] = useState(0);
  const [k, setK] = useState(0);
  const [pts, setPts] = useState<[number, number][]>([]);
  const [dernier, setDernier] = useState<boolean | null>(null);
  const [taille, setTaille] = useState(50);
  const [ech, setEch] = useState<number[]>([]);
  const lancer = (m: number) => {
    let kk = k;
    const P = [...pts];
    let last = false;
    const pas = Math.max(1, Math.floor((n + m) / 400));
    for (let i = 1; i <= m; i++) {
      last = Math.random() < exp.p;
      if (last) kk++;
      if ((n + i) % pas === 0 || i === m) P.push([n + i, kk / (n + i)]);
    }
    setK(kk);
    setN(n + m);
    setPts(P.length > 1200 ? P.filter((_, i) => i % 2 === 0 || i === P.length - 1) : P);
    setDernier(last);
  };
  const raz = (e = exp) => {
    setExp(e);
    setN(0);
    setK(0);
    setPts([]);
    setDernier(null);
    setEch([]);
  };
  const echantillons = () => setEch(Array.from({ length: 20 }, () => Array.from({ length: taille }, () => (Math.random() < exp.p ? 1 : 0)).reduce<number>((a, b) => a + b, 0) / taille));
  const etendue = useMemo(() => (ech.length ? Math.max(...ech) - Math.min(...ech) : 0), [ech]);
  return (
    <div data-simulateur>
      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1">
          <label className="lbl" htmlFor="exp">
            Expérience
          </label>
          <select id="exp" className="champ-form" value={exp.id} onChange={(e) => raz(EXPERIENCES.find((x) => x.id === e.target.value)!)}>
            {EXPERIENCES.map((x) => (
              <option key={x.id} value={x.id}>
                {x.nom}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="mt-2">
        Événement étudié : <b>{exp.evt}</b>. Probabilité : <b>{exp.pTexte}</b>.
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {[1, 10, 100, 1000].map((m) => (
          <button key={m} type="button" className="btn petit" onClick={() => lancer(m)}>
            +{m} essai{m > 1 ? 's' : ''}
          </button>
        ))}
        <button type="button" className="btn sec petit" onClick={() => raz()}>
          Recommencer
        </button>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-indigo-50 p-2">
          <div className="text-xs font-bold text-slate-600">Essais</div>
          <div className="text-xl font-black">{n}</div>
        </div>
        <div className="rounded-lg bg-indigo-50 p-2">
          <div className="text-xs font-bold text-slate-600">Succès</div>
          <div className="text-xl font-black">{k}</div>
        </div>
        <div className="rounded-lg bg-indigo-50 p-2">
          <div className="text-xs font-bold text-slate-600">Fréquence</div>
          <div className="text-xl font-black">{n ? nf(Math.round((k / n) * 1000) / 1000) : '—'}</div>
        </div>
      </div>
      {dernier !== null && <p className="mt-1 text-center text-sm">Dernier essai : {dernier ? `succès (${exp.evt})` : 'échec'}.</p>}
      <GraphiqueStabilisation points={pts} p={exp.p} n={n} />
      <p className="text-center text-[15px] text-slate-700">Plus le nombre d&apos;essais est grand, plus la fréquence se rapproche de la probabilité.</p>
      {!compact && (
        <div className="mt-4 border-t border-indigo-100 pt-3">
          <h3 className="font-black">Fluctuation : 20 échantillons de même taille</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <label htmlFor="taille" className="font-bold">
              Taille
            </label>
            <select id="taille" className="champ-form !w-auto" value={taille} onChange={(e) => setTaille(Number(e.target.value))}>
              {[10, 50, 100, 500, 1000].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <button type="button" className="btn petit" onClick={echantillons}>
              Simuler 20 échantillons
            </button>
          </div>
          {ech.length > 0 && (
            <>
              <svg viewBox="0 0 340 70" className="mx-auto mt-2 block h-auto w-full max-w-[520px]" role="img" aria-label="Fréquences des 20 échantillons">
                <line x1={20} x2={320} y1={40} y2={40} stroke="#2B2A6B" />
                {[0, 0.25, 0.5, 0.75, 1].map((v) => (
                  <text key={v} x={20 + v * 300} y={60} textAnchor="middle" fontSize={10}>
                    {nf(v)}
                  </text>
                ))}
                <line x1={20 + exp.p * 300} x2={20 + exp.p * 300} y1={10} y2={46} stroke="#E8590C" strokeDasharray="4 3" />
                {ech.map((f, i) => (
                  <circle key={i} cx={20 + f * 300} cy={34 - (i % 4) * 6} r={3.4} fill="#4338CA" opacity={0.8} />
                ))}
              </svg>
              <p className="text-center">
                Fréquences de {nf(Math.min(...ech))} à {nf(Math.max(...ech))} : étendue {nf(Math.round(etendue * 1000) / 1000)}. Recommencer avec une taille plus grande : l&apos;étendue diminue.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
