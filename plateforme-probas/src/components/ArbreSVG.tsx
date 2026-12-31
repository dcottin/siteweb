/**
 * Arbre pondéré interactif (Terminale uniquement) : les branches partent du nœud de départ et leur pointe
 * touche le nœud d'arrivée sans le recouvrir. Les probabilités inconnues sont des cases à compléter.
 */
import type { ArbreSpec, Champ as ChampDef } from '../engine/questions';
import { toHtml } from '../engine/mathText';
import Champ from './Champ';

interface Props {
  spec: ArbreSpec;
  champs: ChampDef[];
  valeurs: string[];
  onChange: (k: number, v: string) => void;
  etats?: boolean[];
  desactive?: boolean;
  onEntree?: () => void;
}

const W = 480,
  H = 400;
const N0 = { x: 16, y: 200 };
const N1 = [
  { x: 190, y: 100 },
  { x: 190, y: 300 }
];
const N2 = [
  { x: 368, y: 45 },
  { x: 368, y: 155 },
  { x: 368, y: 245 },
  { x: 368, y: 355 }
];
const R0 = 6,
  R1 = 22;

/** segment raccourci : part du bord du nœud de départ, s'arrête au bord du nœud d'arrivée */
function branche(a: { x: number; y: number }, ra: number, b: { x: number; y: number }, rb: number) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    l = Math.hypot(dx, dy);
  return { x1: a.x + (dx / l) * ra, y1: a.y + (dy / l) * ra, x2: b.x - (dx / l) * rb, y2: b.y - (dy / l) * rb };
}

const texte = (s: string) => toHtml(s).replace(/<[^>]+>/g, '');

export default function ArbreSVG({ spec, champs, valeurs, onChange, etats, desactive, onEntree }: Props) {
  let k = 0;
  const cases: { p: string | null; x: number; y: number; idx: number | null }[] = [];
  const place = (p: string | null, x: number, y: number) => cases.push({ p, x, y, idx: p === null ? k++ : null });
  spec.p1.forEach((p, i) => place(p, (N0.x + N1[i].x) / 2, (N0.y + N1[i].y) / 2));
  spec.p2.forEach((p, i) => place(p, (N1[i >> 1].x + N2[i].x) / 2, (N1[i >> 1].y + N2[i].y) / 2));
  const fins = (spec.fin || []).map((f, i) => {
    const r = { f, i, idx: f === null ? k : null };
    if (f === null) k++;
    return r;
  });
  const g = spec.g || [];
  const coul = (chemin: boolean) => (chemin ? '#E8590C' : '#1B4B8F');
  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: 560 }} data-arbre="interactif">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Arbre pondéré" data-testid="arbre-svg">
        <defs>
          {['v', 'o'].map((c) => (
            <marker key={c} id={`fl-${c}`} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill={c === 'o' ? '#E8590C' : '#1B4B8F'} />
            </marker>
          ))}
        </defs>
        {N1.map((n, i) => {
          const s = branche(N0, R0, n, R1);
          const ch = g.some((z) => z >> 1 === i);
          return <line key={`a${i}`} {...s} stroke={coul(ch)} strokeWidth={ch ? 3.6 : 2.4} markerEnd={`url(#fl-${ch ? 'o' : 'v'})`} />;
        })}
        {N2.map((n, i) => {
          const s = branche(N1[i >> 1], R1, n, R1);
          const ch = g.includes(i);
          return <line key={`b${i}`} {...s} stroke={coul(ch)} strokeWidth={ch ? 3.6 : 2.4} markerEnd={`url(#fl-${ch ? 'o' : 'v'})`} />;
        })}
        <circle cx={N0.x} cy={N0.y} r={R0} fill="#1A2433" />
        {[...N1.map((n, i) => ({ n, t: spec.n1[i] })), ...N2.map((n, i) => ({ n, t: spec.n2[i] }))].map(({ n, t }, i) => (
          <g key={`n${i}`}>
            <circle cx={n.x} cy={n.y} r={R1} fill="#fff" stroke="#7C8DA3" strokeWidth={2} />
            <text x={n.x} y={n.y + 7} textAnchor="middle" fontSize={20} fontFamily="STIX Two Text, serif" fontStyle="italic" fill="#1A2433">
              {texte(t).replace(/([A-Z])\u0305/, '$1')}
            </text>
            {/\u0305|¬|ovl/.test(t) && <line x1={n.x - 7} x2={n.x + 7} y1={n.y - 11} y2={n.y - 11} stroke="#1A2433" strokeWidth={1.6} />}
          </g>
        ))}
        {cases
          .filter((c) => c.p !== null)
          .map((c, i) => (
            <g key={`p${i}`}>
              <rect x={c.x - 30} y={c.y - 15} width={60} height={28} rx={7} fill="#fff" />
              <text x={c.x} y={c.y + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill="#1A2433">
                {texte(c.p!)}
              </text>
            </g>
          ))}
        {fins
          .filter((f) => f.f !== null)
          .map((f) => (
            <text key={`f${f.i}`} x={N2[f.i].x + 30} y={N2[f.i].y + 6} fontSize={14} fontWeight={700} fill={g.includes(f.i) ? '#E8590C' : '#1A2433'}>
              {texte(f.f!)}
            </text>
          ))}
      </svg>
      {cases
        .filter((c) => c.idx !== null)
        .map((c) => (
          <div key={`c${c.idx}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(c.x / W) * 100}%`, top: `${(c.y / H) * 100}%` }}>
            <Champ def={{ ...champs[c.idx!], w: 4 }} valeur={valeurs[c.idx!] || ''} onChange={(v) => onChange(c.idx!, v)} etat={etats?.[c.idx!]} desactive={desactive} label={`Probabilité de la branche ${c.idx! + 1}`} onEntree={onEntree} />
          </div>
        ))}
      {fins
        .filter((f) => f.idx !== null)
        .map((f) => (
          <div key={`e${f.i}`} className="absolute right-0 -translate-y-1/2" style={{ top: `${(N2[f.i].y / H) * 100}%` }}>
            <Champ def={{ ...champs[f.idx!], w: 5 }} valeur={valeurs[f.idx!] || ''} onChange={(v) => onChange(f.idx!, v)} etat={etats?.[f.idx!]} desactive={desactive} label={`Probabilité du chemin ${f.i + 1}`} onEntree={onEntree} />
          </div>
        ))}
    </div>
  );
}
