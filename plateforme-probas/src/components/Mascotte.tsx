/** Pi, la mascotte de « Maths en série », et les éléments graphiques repris de l'application d'origine. */
import { useEffect, useId, useState, type ReactNode } from 'react';

export type Humeur = 'content' | 'bravo' | 'triste' | 'reflechit';

const ENCRE = '#22204A';
const trait = { stroke: ENCRE, fill: 'none', strokeLinecap: 'round' as const };

const BOUCHE: Record<Humeur, ReactNode> = {
  content: <path d="M44 74 Q60 88 76 74" strokeWidth="4" {...trait} />,
  bravo: (
    <>
      <ellipse cx="60" cy="78" rx="8" ry="9" fill={ENCRE} />
      <ellipse cx="60" cy="81" rx="4.5" ry="4" fill="#FF8FA3" />
    </>
  ),
  triste: <path d="M46 82 Q60 72 74 82" strokeWidth="4" {...trait} />,
  reflechit: <path d="M48 79 L72 76" strokeWidth="4" {...trait} />
};
const SOURCILS: Partial<Record<Humeur, string>> = {
  triste: 'M34 45 L48 39 M86 45 L72 39',
  reflechit: 'M34 42 L48 40 M72 38 L86 42'
};

export function Mascotte({ humeur = 'content', taille = 70, saute = false }: { humeur?: Humeur; taille?: number; saute?: boolean }) {
  const reflet = useId();
  return (
    <svg className={`masc ${saute ? 'saute' : ''}`} viewBox="0 0 120 130" width={taille} height={(taille * 13) / 12} aria-hidden="true" data-mascotte={humeur}>
      <defs>
        <linearGradient id={reflet} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".6" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="60" y1="14" x2="60" y2="3" stroke="#4535C4" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="5" r="5" fill="#FFC531" />
      <rect x="14" y="14" width="92" height="96" rx="40" fill="#7C6CF2" />
      <rect x="14" y="14" width="92" height="96" rx="40" fill={`url(#${reflet})`} opacity=".5" />
      <ellipse cx="44" cy="54" rx="13" ry="14" fill="#fff" />
      <ellipse cx="76" cy="54" rx="13" ry="14" fill="#fff" />
      <g transform={humeur === 'reflechit' ? 'translate(3,-3)' : undefined}>
        <circle cx="46" cy="56" r="6.5" fill={ENCRE} />
        <circle cx="78" cy="56" r="6.5" fill={ENCRE} />
        <circle cx="48" cy="53" r="2.2" fill="#fff" />
        <circle cx="80" cy="53" r="2.2" fill="#fff" />
      </g>
      {SOURCILS[humeur] && <path d={SOURCILS[humeur]} strokeWidth="3.5" {...trait} />}
      <circle cx="30" cy="74" r="6" fill="#FF8FA3" opacity=".55" />
      <circle cx="90" cy="74" r="6" fill="#FF8FA3" opacity=".55" />
      {BOUCHE[humeur]}
      <text x="60" y="104" textAnchor="middle" fontFamily="STIX Two Text, Times New Roman, serif" fontStyle="italic" fontSize="20" fontWeight="700" fill="#FFE066">
        π
      </text>
      <ellipse cx="42" cy="118" rx="12" ry="6" fill="#4535C4" />
      <ellipse cx="78" cy="118" rx="12" ry="6" fill="#4535C4" />
    </svg>
  );
}

/** Pi parle dans une bulle. */
export function Bulle({ humeur, children }: { humeur?: Humeur; children: ReactNode }) {
  return (
    <div className="dit">
      <Mascotte humeur={humeur} />
      <div className="bulle">{children}</div>
    </div>
  );
}

const COULEURS = ['#5B4BDB', '#FFC531', '#12A150', '#FF7A1A', '#FF8FA3', '#22B8CF'];

/** Pluie de confettis, une seule fois, retirée au bout de quatre secondes. */
export function Confettis() {
  const [pluie, setPluie] = useState(() => Array.from({ length: 70 }, (_, i) => ({ left: `${Math.random() * 100}vw`, background: COULEURS[i % COULEURS.length], animationDelay: `${Math.random() * 0.8}s`, animationDuration: `${1.8 + Math.random() * 1.4}s` })));
  useEffect(() => {
    const t = setTimeout(() => setPluie([]), 4000);
    return () => clearTimeout(t);
  }, []);
  if (!pluie.length) return null;
  return (
    <div className="confettis no-print" aria-hidden="true">
      {pluie.map((s, i) => (
        <i key={i} style={s} />
      ))}
    </div>
  );
}

/** En-tête d'un écran de fin : Pi, confettis si c'est réussi. */
export function Fin({ reussi, children }: { reussi: boolean; children: ReactNode }) {
  return (
    <div className="fin">
      {reussi && <Confettis />}
      <Mascotte humeur={reussi ? 'bravo' : 'content'} taille={120} saute />
      <div>{children}</div>
    </div>
  );
}

export function Etoile({ pleine, taille = 22 }: { pleine: boolean; taille?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true">
      <path d="M12 2.2l3 6.3 6.8.9-5 4.8 1.3 6.8L12 17.7 5.900 21l1.300-6.800-5-4.800 6.800-.9z" fill={pleine ? '#FFC531' : '#fff'} stroke={pleine ? '#D99A00' : '#9aa5b1'} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Série de jours, points et objectif du jour, comme en haut de « Maths en série ». */
export function Compteurs({ serie, points, jour, objectif }: { serie: number; points: number; jour: number; objectif: number }) {
  const C = 2 * Math.PI * 14;
  const p = Math.min(1, jour / objectif);
  return (
    <div className="compteurs" data-testid="compteurs">
      <span className={serie ? '' : 'eteint'} title={`${serie} jour${serie > 1 ? 's' : ''} de suite`}>
        <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
          <path d="M12.500 1.500c.6 4-5.500 6.500-5.500 12.500a5.800 5.800 0 0 0 2 4.500 8 8 0 0 1-5-7.300C3 14 3 22.500 12 22.500s9.500-8 7-12.500c-.6 1.400-1.300 2-2.300 2.400C17.500 8 16 3.800 12.500 1.500z" fill="#FF7A1A" />
          <path d="M12.200 11c.3 2.400-2.900 3.600-2.900 6.600 0 2 1.300 3.400 3 3.400s3.200-1.300 3.200-3.300c0-2.700-2-3.900-3.300-6.700z" fill="#FFD43B" />
        </svg>
        <b>{serie}</b>
        <span className="sr-only"> jours de suite</span>
      </span>
      <span title={`${points} points`}>
        <Etoile pleine taille={21} />
        <b>{points}</b>
        <span className="sr-only"> points</span>
      </span>
      <svg viewBox="0 0 34 34" width="30" height="30" role="img" aria-label={`Objectif du jour : ${jour} points sur ${objectif}`}>
        <circle cx="17" cy="17" r="14" fill="none" stroke="#ffffff40" strokeWidth="5" />
        <circle cx="17" cy="17" r="14" fill="none" stroke={p >= 1 ? '#69DB7C' : '#FFC531'} strokeWidth="5" strokeLinecap="round" strokeDasharray={`${C * p} ${C}`} transform="rotate(-90 17 17)" />
        {p >= 1 && <path d="M11 17l4 4 8-8" stroke="#69DB7C" strokeWidth="3" fill="none" strokeLinecap="round" />}
      </svg>
    </div>
  );
}

/** Pictogrammes des étapes, les mêmes que dans « Maths en série ». */
export const picto = (id: string): string =>
  ({ rappels: '🧭', controle: '📝', act: '🔎', cours: '📖', ex: '✏️', simulation: '🎲', problemes: '🧩', filiere: '🧰', jeux: '🔤', bilan: '🏁', fiche: '🖨️', exerciseur: '🎯' })[id.replace(/\d+$/, '')] || '';

export function Picto({ id }: { id: string }) {
  return (
    <span className="picto" aria-hidden="true">
      {picto(id)}
    </span>
  );
}
