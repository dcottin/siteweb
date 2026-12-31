/**
 * Schémas interactifs placés dans les activités (blocs AN des sources) : ils montrent le raisonnement
 * avec des manipulations, jamais une simple décoration. Les arbres pondérés n'existent qu'en Terminale (ids t_…).
 */
import { useMemo, useState } from 'react';
import { nf } from '../engine/format';
import { FR } from '../engine/mathText';
import MathText from './MathText';
import Simulateur from './Simulateur';

const FAMILLES: Record<string, 'roue' | 'simulation' | 'denombrement' | 'tableau' | 'venn' | 'arbre'> = {
  q_vocab: 'roue',
  q_proba: 'roue',
  q_contraire: 'roue',
  q_stab: 'simulation',
  q_fluct: 'simulation',
  q_doute: 'simulation',
  q_arbre: 'denombrement',
  q_table: 'tableau',
  r_groupe: 'tableau',
  r_sachant: 'tableau',
  r_ordre: 'tableau',
  r_loi: 'tableau',
  r_venn: 'venn',
  r_union: 'venn',
  t_construire: 'arbre',
  t_chemin: 'arbre',
  t_total: 'arbre',
  t_inverse: 'arbre',
  t_moins1: 'arbre',
  t_indep: 'arbre',
  t_remise: 'arbre'
};

export const SCHEMAS = Object.keys(FAMILLES);

export default function Schema({ id }: { id: string }) {
  const f = FAMILLES[id];
  if (!f) return null;
  return (
    <figure className="carte my-3 border border-indigo-100" data-schema={f}>
      {f === 'roue' && <Roue mode={id === 'q_contraire' ? 'contraire' : 'evenement'} />}
      {f === 'simulation' && <Simulateur compact />}
      {f === 'denombrement' && <ArbreDenombrement />}
      {f === 'tableau' && <TableauCroise mode={id === 'r_sachant' || id === 'r_ordre' ? 'sachant' : 'groupes'} />}
      {f === 'venn' && <Venn />}
      {f === 'arbre' && <ArbreChemins mode={id === 't_remise' ? 'remise' : id === 't_total' || id === 't_inverse' ? 'total' : id === 't_indep' ? 'indep' : 'chemin'} />}
    </figure>
  );
}

/* ---------- Seconde : roue de 10 secteurs, événement et contraire ---------- */
const SECTEURS = ['Musique', 'Sport', 'Cinéma', 'Sport', 'Sciences', 'Musique', 'Sport', 'Histoire', 'Sport', 'Cinéma'];
const COUL: Record<string, string> = { Musique: '#1C7ED6', Sport: '#E8590C', Cinéma: '#2B8A3E', Sciences: '#C2255C', Histoire: '#8E8BB0' };
function Roue({ mode }: { mode: 'evenement' | 'contraire' }) {
  const [theme, setTheme] = useState('Sport');
  const [tir, setTir] = useState<number | null>(null);
  const n = SECTEURS.filter((s) => s === theme).length;
  const pts = (i: number, r: number) => {
    const a = (i / 10) * 2 * Math.PI - Math.PI / 2;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  };
  return (
    <div className="grid items-center gap-3 sm:grid-cols-[220px_1fr]">
      <svg viewBox="0 0 200 210" className="mx-auto w-full max-w-[220px]" role="img" aria-label="Roue de 10 secteurs">
        {SECTEURS.map((s, i) => {
          const [x1, y1] = pts(i, 90),
            [x2, y2] = pts(i + 1, 90);
          const dans = s === theme;
          const vu = mode === 'contraire' ? !dans : dans;
          return <path key={i} d={`M100 100 L${x1} ${y1} A90 90 0 0 1 ${x2} ${y2} Z`} fill={COUL[s]} opacity={vu ? 1 : 0.18} stroke={tir === i ? '#111' : '#fff'} strokeWidth={tir === i ? 4 : 1.5} />;
        })}
        <path d="M100 4 l-7 -2 l7 16 l7 -16 z" fill="#2B2A6B" />
        <circle cx="100" cy="100" r="10" fill="#fff" />
      </svg>
      <div>
        <label className="lbl" htmlFor="th">
          Événement étudié
        </label>
        <select id="th" className="champ-form" value={theme} onChange={(e) => setTheme(e.target.value)}>
          {Object.keys(COUL).map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <p className="mt-2">
          {mode === 'contraire' ? (
            <>
              Secteurs colorés : ceux qui ne donnent pas « {theme} », soit <b>{10 - n}</b> secteurs sur 10.
            </>
          ) : (
            <>
              Secteurs colorés : ceux qui donnent « {theme} », soit <b>{n}</b> secteurs sur 10.
            </>
          )}
        </p>
        <button type="button" className="btn sec petit mt-2" onClick={() => setTir(Math.floor(Math.random() * 10))}>
          Faire tourner la roue
        </button>
        {tir !== null && <p className="mt-1 font-bold">La flèche montre : {SECTEURS[tir]}.</p>}
      </div>
    </div>
  );
}

/* ---------- Seconde : arbre de dénombrement (sans probabilités sur les branches) ---------- */
function ArbreDenombrement() {
  const [sel, setSel] = useState<number | null>(null);
  const feuilles = Array.from({ length: 8 }, (_, i) => [(i >> 2) & 1, (i >> 1) & 1, i & 1].map((b) => (b ? 'F' : 'J')));
  const X = [20, 110, 200, 290],
    y3 = (i: number) => 14 + i * 26,
    y2 = (i: number) => (y3(2 * i) + y3(2 * i + 1)) / 2,
    y1 = (i: number) => (y2(2 * i) + y2(2 * i + 1)) / 2,
    y0 = (y1(0) + y1(1)) / 2;
  const surChemin = (niv: number, idx: number) => sel !== null && sel >> (3 - niv) === idx;
  const L = (x1: number, ya: number, x2: number, yb: number, on: boolean, k: string) => <line key={k} x1={x1 + 6} y1={ya} x2={x2 - 12} y2={yb} stroke={on ? '#E8590C' : '#8E8BB0'} strokeWidth={on ? 3.4 : 2} />;
  return (
    <div>
      <svg viewBox="0 0 340 220" className="mx-auto w-full max-w-[420px]" role="img" aria-label="Arbre des issues">
        {[0, 1].map((i) => L(X[0], y0, X[1], y1(i), surChemin(1, i), `a${i}`))}
        {[0, 1, 2, 3].map((i) => L(X[1], y1(i >> 1), X[2], y2(i), surChemin(2, i), `b${i}`))}
        {feuilles.map((_, i) => L(X[2], y2(i >> 1), X[3], y3(i), sel === i, `c${i}`))}
        <circle cx={X[0]} cy={y0} r={5} fill="#2B2A6B" />
        {[0, 1].map((i) => (
          <text key={`t1${i}`} x={X[1]} y={y1(i) + 5} textAnchor="middle" fontWeight={800} fill="#2B2A6B">
            {i ? 'F' : 'J'}
          </text>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <text key={`t2${i}`} x={X[2]} y={y2(i) + 5} textAnchor="middle" fontWeight={800} fill="#2B2A6B">
            {i & 1 ? 'F' : 'J'}
          </text>
        ))}
        {feuilles.map((f, i) => (
          <g key={`t3${i}`} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
            <text x={X[3]} y={y3(i) + 5} textAnchor="middle" fontWeight={800} fill={sel === i ? '#E8590C' : '#2B2A6B'}>
              {f[2]}
            </text>
            <text x={X[3] + 16} y={y3(i) + 5} fontSize={12} fill="#555">
              {f.join(' ')}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-center text-[15px]">
        Cliquer sur une extrémité pour suivre son trajet. {sel !== null && <b>Trajet {feuilles[sel].join(' ')} : une issue parmi 2 × 2 × 2 = 8.</b>}
      </p>
    </div>
  );
}

/* ---------- Première : tableau croisé, groupes et « sachant que » ---------- */
const TC = { JG: 60, JnG: 20, nJG: 60, nJnG: 60 };
function TableauCroise({ mode }: { mode: 'groupes' | 'sachant' }) {
  const [vue, setVue] = useState<'J' | 'G' | 'JG' | 'JouG' | 'sJ' | 'sG'>(mode === 'sachant' ? 'sJ' : 'J');
  const T = 200;
  const cell = [
    [TC.JG, TC.JnG],
    [TC.nJG, TC.nJnG]
  ];
  const dans = (l: number, c: number) =>
    vue === 'J' || vue === 'sJ' ? l === 0 : vue === 'G' || vue === 'sG' ? c === 0 : vue === 'JG' ? l === 0 && c === 0 : l === 0 || c === 0;
  const favorable = (l: number, c: number) => (vue === 'sJ' || vue === 'sG' ? l === 0 && c === 0 : dans(l, c));
  const groupe = vue === 'sJ' ? 80 : vue === 'sG' ? 120 : T;
  const nb = [0, 1].flatMap((l) => [0, 1].map((c) => (favorable(l, c) ? cell[l][c] : 0))).reduce((a, b) => a + b, 0);
  const notation = { J: 'P(J)', G: 'P(G)', JG: 'P(J ∩ G)', JouG: 'P(J ∪ G)', sJ: 'P[J](G)', sG: 'P[G](J)' }[vue];
  const boutons: [typeof vue, string][] =
    mode === 'sachant'
      ? [
          ['sJ', 'G sachant J'],
          ['sG', 'J sachant G'],
          ['JG', 'J ∩ G']
        ]
      : [
          ['J', 'J'],
          ['G', 'G'],
          ['JG', 'J ∩ G'],
          ['JouG', 'J ∪ G']
        ];
  return (
    <div>
      <p className="text-[15px]">200 visiteurs d&apos;un parc. J : « le visiteur a moins de 18 ans » ; G : « le visiteur a fait le grand huit ».</p>
      <div className="my-2 flex flex-wrap gap-2">
        {boutons.map(([v, t]) => (
          <button key={v} type="button" className={`btn petit ${vue === v ? '' : 'sec'}`} onClick={() => setVue(v)}>
            <MathText as="span" src={t} />
          </button>
        ))}
      </div>
      <div className="tw">
        <table className="qt">
          <tbody>
            <tr>
              <th></th>
              <th>G</th>
              <th>
                <MathText as="span" src="¬G" />
              </th>
              <th>Total</th>
            </tr>
            {[0, 1].map((l) => (
              <tr key={l}>
                <th>
                  <MathText as="span" src={l ? '¬J' : 'J'} />
                </th>
                {[0, 1].map((c) => (
                  <td
                    key={c}
                    style={{
                      background: favorable(l, c) ? '#FFE3CC' : (vue === 'sJ' && l === 0) || (vue === 'sG' && c === 0) ? '#E7F5FF' : undefined,
                      opacity: (vue === 'sJ' && l !== 0) || (vue === 'sG' && c !== 0) ? 0.35 : 1
                    }}
                  >
                    {cell[l][c]}
                  </td>
                ))}
                <td>{cell[l][0] + cell[l][1]}</td>
              </tr>
            ))}
            <tr>
              <th>Total</th>
              <td>{TC.JG + TC.nJG}</td>
              <td>{TC.JnG + TC.nJnG}</td>
              <td>{T}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="font-bold">
        <MathText as="span" src={`${notation} = ${FR(nb, groupe)} = ${nf(nb / groupe)}`} html={false} />
      </p>
      {(vue === 'sJ' || vue === 'sG') && <p className="text-[15px]">Le groupe étudié n&apos;est plus l&apos;ensemble des 200 visiteurs : on ne garde que la {vue === 'sJ' ? 'ligne J' : 'colonne G'} (en bleu).</p>}
    </div>
  );
}

/* ---------- Première : diagramme de deux cercles ---------- */
function Venn() {
  const [zone, setZone] = useState<'A' | 'B' | 'AB' | 'AuB'>('AB');
  const n = { a: 25, ab: 15, b: 30, hors: 30 };
  const val = zone === 'A' ? n.a + n.ab : zone === 'B' ? n.b + n.ab : zone === 'AB' ? n.ab : n.a + n.ab + n.b;
  const f = (z: 'a' | 'ab' | 'b') => (zone === 'A' ? z !== 'b' : zone === 'B' ? z !== 'a' : zone === 'AB' ? z === 'ab' : true);
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-2">
        {(['A', 'B', 'AB', 'AuB'] as const).map((z) => (
          <button key={z} type="button" className={`btn petit ${zone === z ? '' : 'sec'}`} onClick={() => setZone(z)}>
            {z === 'AB' ? 'A ∩ B' : z === 'AuB' ? 'A ∪ B' : z}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 320 190" className="mx-auto w-full max-w-[420px]" role="img" aria-label="Diagramme de deux cercles">
        <defs>
          <clipPath id="vA">
            <circle cx="125" cy="95" r="70" />
          </clipPath>
        </defs>
        <rect x="4" y="4" width="312" height="182" rx="12" fill="#F8F9FA" stroke="#CED4DA" />
        <circle cx="125" cy="95" r="70" fill={f('a') ? '#FFC078' : '#fff'} stroke="#2B2A6B" strokeWidth="2" />
        <circle cx="195" cy="95" r="70" fill={f('b') ? '#FFC078' : '#fff'} fillOpacity={0.9} stroke="#2B2A6B" strokeWidth="2" />
        <circle cx="195" cy="95" r="70" clipPath="url(#vA)" fill={f('ab') ? '#E8590C' : '#fff'} stroke="#2B2A6B" strokeWidth="2" />
        <text x="90" y="100" fontWeight={800}>{n.a}</text>
        <text x="152" y="100" fontWeight={800} fill={f('ab') ? '#fff' : '#2B2A6B'}>{n.ab}</text>
        <text x="215" y="100" fontWeight={800}>{n.b}</text>
        <text x="20" y="175" fontWeight={700} fill="#555">{n.hors}</text>
        <text x="70" y="36" fontWeight={900}>A</text>
        <text x="245" y="36" fontWeight={900}>B</text>
      </svg>
      <p className="text-center font-bold">
        Effectif de {zone === 'AB' ? 'A ∩ B' : zone === 'AuB' ? 'A ∪ B' : zone} : {val} sur 100
        {zone === 'AuB' && ` (${n.a + n.ab} + ${n.b + n.ab} − ${n.ab} : la partie commune n'est comptée qu'une fois)`}
      </p>
    </div>
  );
}

/* ---------- Terminale : arbre pondéré, chemins et probabilité totale ---------- */
function ArbreChemins({ mode }: { mode: 'chemin' | 'total' | 'indep' | 'remise' }) {
  const [remise, setRemise] = useState(true);
  const [sel, setSel] = useState<number[]>(mode === 'total' ? [0, 2] : [0]);
  const p1 = mode === 'remise' ? 0.4 : 0.3;
  const q = useMemo(() => {
    if (mode === 'remise') return remise ? [0.4, 0.6, 0.4, 0.6] : [3 / 9, 6 / 9, 4 / 9, 5 / 9];
    if (mode === 'indep') return [0.2, 0.8, 0.2, 0.8];
    return [0.8, 0.2, 0.1, 0.9];
  }, [mode, remise]);
  const P1 = [p1, 1 - p1];
  const n1 = mode === 'remise' ? ['R1', '¬R1'] : ['A', '¬A'];
  const n2 = mode === 'remise' ? ['R2', '¬R2', 'R2', '¬R2'] : ['B', '¬B', 'B', '¬B'];
  const chemin = (i: number) => P1[i >> 1] * q[i];
  const y1 = [70, 190],
    y2 = [30, 110, 150, 230];
  const txt = (v: number) => (mode === 'remise' && !remise && P1 && Math.abs(v * 9 - Math.round(v * 9)) < 1e-9 ? FR(Math.round(v * 9), 9) : nf(Math.round(v * 1000) / 1000));
  const toggle = (i: number) => setSel((s) => (mode === 'chemin' || mode === 'indep' ? [i] : s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const somme = sel.reduce((a, i) => a + chemin(i), 0);
  return (
    <div>
      {mode === 'remise' && (
        <div className="mb-2 flex gap-2">
          <button type="button" className={`btn petit ${remise ? '' : 'sec'}`} onClick={() => setRemise(true)}>
            Avec remise
          </button>
          <button type="button" className={`btn petit ${remise ? 'sec' : ''}`} onClick={() => setRemise(false)}>
            Sans remise
          </button>
        </div>
      )}
      <svg viewBox="0 0 360 260" className="mx-auto w-full max-w-[460px]" role="img" aria-label="Arbre pondéré">
        <defs>
          <marker id="fT" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#5B4BDB" />
          </marker>
          <marker id="fTo" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#E8590C" />
          </marker>
        </defs>
        {[0, 1].map((i) => {
          const on = sel.some((s) => s >> 1 === i);
          return <line key={i} x1={20} y1={130} x2={138} y2={y1[i] + (i ? -6 : 6)} stroke={on ? '#E8590C' : '#5B4BDB'} strokeWidth={on ? 3.4 : 2.2} markerEnd={`url(#${on ? 'fTo' : 'fT'})`} />;
        })}
        {[0, 1, 2, 3].map((i) => {
          const on = sel.includes(i);
          return <line key={i} x1={172} y1={y1[i >> 1]} x2={258} y2={y2[i] + (y2[i] < y1[i >> 1] ? 4 : -4)} stroke={on ? '#E8590C' : '#5B4BDB'} strokeWidth={on ? 3.4 : 2.2} markerEnd={`url(#${on ? 'fTo' : 'fT'})`} />;
        })}
        <circle cx="16" cy="130" r="5" fill="#2B2A6B" />
        {[0, 1].map((i) => (
          <g key={i}>
            <text x={156} y={y1[i] + 6} textAnchor="middle" fontSize={18} fontStyle="italic" fontFamily="STIX Two Text, serif">
              {n1[i].replace('¬', '')}
            </text>
            {n1[i].startsWith('¬') && <line x1={147} x2={165} y1={y1[i] - 12} y2={y1[i] - 12} stroke="#2B2A6B" strokeWidth={1.5} />}
            <rect x={56} y={(130 + y1[i]) / 2 - 13} width={46} height={22} rx={6} fill="#fff" />
            <text x={79} y={(130 + y1[i]) / 2 + 3} textAnchor="middle" fontWeight={800} fontSize={14}>
              {nf(P1[i])}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} onClick={() => toggle(i)} style={{ cursor: 'pointer' }}>
            <text x={274} y={y2[i] + 6} textAnchor="middle" fontSize={18} fontStyle="italic" fontFamily="STIX Two Text, serif">
              {n2[i].replace('¬', '')}
            </text>
            {n2[i].startsWith('¬') && <line x1={265} x2={283} y1={y2[i] - 12} y2={y2[i] - 12} stroke="#2B2A6B" strokeWidth={1.5} />}
            <rect x={192} y={(y1[i >> 1] + y2[i]) / 2 - 13} width={46} height={22} rx={6} fill="#fff" />
            <text x={215} y={(y1[i >> 1] + y2[i]) / 2 + 3} textAnchor="middle" fontWeight={800} fontSize={13}>
              {nf(Math.round(q[i] * 100) / 100)}
            </text>
            <text x={296} y={y2[i] + 5} fontSize={12} fill={sel.includes(i) ? '#E8590C' : '#555'} fontWeight={700}>
              {nf(Math.round(chemin(i) * 1000) / 1000)}
            </text>
          </g>
        ))}
      </svg>
      <p className="text-center text-[15px]">{mode === 'total' ? 'Cliquer sur les extrémités pour choisir les chemins à additionner.' : 'Cliquer sur une extrémité pour suivre son chemin.'}</p>
      <p className="text-center font-bold">
        {mode === 'total' ? (
          <MathText as="span" src={`Somme des chemins choisis : ${sel.map((i) => nf(Math.round(chemin(i) * 1000) / 1000)).join(' + ') || '0'} = ${nf(Math.round(somme * 1000) / 1000)}`} />
        ) : mode === 'indep' ? (
          <>Les branches vers B portent la même probabilité (0,2) quel que soit le premier résultat : A et B sont indépendants.</>
        ) : (
          sel.length === 1 && <MathText as="span" src={`Chemin choisi : ${nf(P1[sel[0] >> 1])} × ${txt(q[sel[0]])} = ${nf(Math.round(chemin(sel[0]) * 1000) / 1000)}`} />
        )}
      </p>
    </div>
  );
}
