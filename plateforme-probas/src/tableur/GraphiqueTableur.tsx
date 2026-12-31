/** Graphique SVG d'une plage du tableur, recalculé à chaque modification de la feuille. */
import type { Classeur } from './moteur';
import { nf } from '../engine/format';

export type TypeGraphique = 'barres' | 'courbe' | 'nuage';

interface Plage {
  c1: number;
  r1: number;
  c2: number;
  r2: number;
}

export default function GraphiqueTableur({ classeur, plage, type }: { classeur: Classeur; plage: Plage; type: TypeGraphique; version: number }) {
  // une ligne d'en-tête textuelle est ignorée ; deux colonnes ou plus : la première donne les étiquettes (ou les abscisses)
  let r1 = plage.r1;
  if (typeof classeur.valeur(plage.c2, r1) === 'string') r1++;
  const deux = plage.c2 > plage.c1;
  const lignes = Array.from({ length: Math.max(0, plage.r2 - r1 + 1) }, (_, i) => r1 + i);
  const pts = lignes
    .map((r, i) => {
      const y = classeur.valeur(plage.c2, r);
      const x = deux ? classeur.valeur(plage.c1, r) : i + 1;
      return { x, y: typeof y === 'number' ? y : null, l: deux ? classeur.affichage(plage.c1, r) : String(i + 1) };
    })
    .filter((p): p is { x: number | string | boolean | null | { erreur: string }; y: number; l: string } => p.y !== null);
  if (!pts.length) return <p className="text-slate-600">Sélectionner une plage qui contient des nombres (par exemple B2:B20, ou A1:B20 avec les étiquettes en colonne A).</p>;
  const W = 520,
    H = 240,
    ML = 46,
    MB = 34,
    MT = 10,
    MR = 12;
  const ys = pts.map((p) => p.y);
  const ymin = Math.min(0, ...ys),
    ymax = Math.max(...ys, ymin + 1e-9);
  const numX = type === 'nuage' && pts.every((p) => typeof p.x === 'number');
  const xs = numX ? pts.map((p) => p.x as number) : pts.map((_, i) => i);
  const xmin = Math.min(...xs),
    xmax = Math.max(...xs, xmin + 1e-9);
  const X = (v: number) => ML + ((v - xmin) / (xmax - xmin || 1)) * (W - ML - MR);
  const Xb = (i: number) => ML + ((i + 0.5) / pts.length) * (W - ML - MR);
  const Y = (v: number) => MT + (1 - (v - ymin) / (ymax - ymin || 1)) * (H - MT - MB);
  const grad = Array.from({ length: 5 }, (_, i) => ymin + ((ymax - ymin) * i) / 4);
  const bw = Math.max(2, ((W - ML - MR) / pts.length) * 0.7);
  const etiq = pts.length <= 16;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-w-[620px]" role="img" aria-label={`Graphique en ${type}`}>
      {grad.map((g) => (
        <g key={g}>
          <line x1={ML} x2={W - MR} y1={Y(g)} y2={Y(g)} stroke="#E9ECEF" />
          <text x={ML - 4} y={Y(g) + 4} textAnchor="end" fontSize={10}>
            {nf(Number(g.toPrecision(3)))}
          </text>
        </g>
      ))}
      <line x1={ML} x2={W - MR} y1={Y(Math.max(ymin, 0))} y2={Y(Math.max(ymin, 0))} stroke="#1A2433" />
      <line x1={ML} x2={ML} y1={MT} y2={H - MB} stroke="#1A2433" />
      {type === 'barres' &&
        pts.map((p, i) => <rect key={i} x={Xb(i) - bw / 2} y={Math.min(Y(p.y), Y(0))} width={bw} height={Math.abs(Y(0) - Y(p.y))} fill="#1B4B8F" rx={2} />)}
      {type === 'courbe' && (
        <polyline points={pts.map((p, i) => `${Xb(i)},${Y(p.y)}`).join(' ')} fill="none" stroke="#1B4B8F" strokeWidth={2.4} strokeLinejoin="round" />
      )}
      {type !== 'barres' && pts.map((p, i) => <circle key={i} cx={numX ? X(p.x as number) : Xb(i)} cy={Y(p.y)} r={type === 'nuage' ? 3.6 : 2.6} fill="#E8590C" />)}
      {etiq &&
        pts.map((p, i) => (
          <text key={i} x={numX ? X(p.x as number) : Xb(i)} y={H - MB + 14} textAnchor="middle" fontSize={10}>
            {p.l.slice(0, 10)}
          </text>
        ))}
    </svg>
  );
}
