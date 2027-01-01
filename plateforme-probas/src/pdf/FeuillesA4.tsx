/** Mise en pages : mesure chaque élément à la largeur de la feuille, puis remplit les pages sans jamais couper un élément. */
import { useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from 'react';
import type { DocumentA4 } from './documents';
import { HAUTEUR, LARGEUR } from './versPdf';

/** marges hautes et basses, pied de page et espaces de la feuille (voir fiche.css) */
const HORS_TEXTE = 38 + 34 + 33 + 10 + 10;
const ECART = 9;
/** espace réduit quand la dernière page ne porterait que quelques lignes */
const SERRE = 4;

interface Page {
  d: DocumentA4;
  i: number[];
  ecart: number;
}

/** groupes : un titre ou une situation part avec ce qui le suit */
export function repartir(h: number[], suite: boolean[], dispo: number, ecart = ECART): number[][] {
  const P: number[][] = [[]];
  let reste = dispo;
  for (let i = 0; i < h.length; ) {
    let j = i;
    while (suite[j] && j + 1 < h.length) j++;
    let bloc = 0;
    for (let k = i; k <= j; k++) bloc += h[k] + ecart;
    // groupe plus haut qu'une page : ses éléments se suivent librement
    if (bloc > dispo) {
      j = i;
      bloc = h[i] + ecart;
    }
    if (bloc > reste + ecart && P[P.length - 1].length) {
      P.push([]);
      reste = dispo;
    }
    for (let k = i; k <= j; k++) P[P.length - 1].push(k);
    reste -= bloc;
    i = j + 1;
  }
  return P;
}

/** même répartition, resserrée si cela évite une dernière page presque vide */
export function ajuster(h: number[], suite: boolean[], dispo: number): { pages: number[][]; ecart: number } {
  const P = repartir(h, suite, dispo), fin = P[P.length - 1].reduce((s, i) => s + h[i] + ECART, 0);
  if (P.length > 1 && fin < dispo * 0.3) {
    const S = repartir(h, suite, dispo, SERRE);
    if (S.length < P.length) return { pages: S, ecart: SERRE };
  }
  return { pages: P, ecart: ECART };
}

function Tete({ d }: { d: DocumentA4 }) {
  return (
    <div className="phd">
      <div className={`badge ${d.numero ? '' : 'solo'}`}>
        <span className="l">{d.badge}</span>
        {d.numero && <span className="n">{d.numero}</span>}
      </div>
      <div className="ti">
        <div className="h1">{d.titre}</div>
        {d.sous && <div className="st">{d.sous}</div>}
      </div>
      <div className="rt">{d.droite}</div>
    </div>
  );
}

/** onglet vertical sur le bord droit */
function Onglet({ d }: { d: DocumentA4 }) {
  const t = d.onglet.toUpperCase(), L = t.length * 8.6 + 22;
  return (
    <svg className="onglet" width={22} height={L} viewBox={`0 0 22 ${L}`}>
      <rect width={22} height={L} rx={6} fill={d.accent} />
      <text transform={`translate(15 ${L / 2}) rotate(-90)`} textAnchor="middle" fontSize={10.5} fontWeight={700} letterSpacing={1.2} fill="#fff">
        {t}
      </text>
    </svg>
  );
}

export default function FeuillesA4({ docs, chapitre, refPages, onPages }: { docs: DocumentA4[]; chapitre: string; refPages: Ref<HTMLDivElement>; onPages: (n: number) => void }) {
  const mesure = useRef<HTMLDivElement>(null), cadre = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [z, setZ] = useState(1);
  useLayoutEffect(() => {
    let actif = true;
    const calculer = () => {
      const M = mesure.current;
      if (!M || !actif) return;
      const P: Page[] = [];
      docs.forEach((d, k) => {
        const B = M.children[k] as HTMLElement, tete = (B.children[0] as HTMLElement).offsetHeight;
        const h = [...B.children].slice(1).map((e) => (e as HTMLElement).getBoundingClientRect().height);
        const { pages: R, ecart } = ajuster(h, d.E.map((e) => !!e.suite), HAUTEUR - HORS_TEXTE - tete);
        R.forEach((i) => P.push({ d, i, ecart }));
      });
      setPages(P);
      onPages(P.length);
    };
    Promise.all(['400 14px "F4 Sans"', '700 14px "F4 Sans"', '800 14px "F4 Sans"', '400 14px "F4 Stix"', 'italic 400 14px "F4 Stix"', 'italic 700 14px "F4 Stix"', '400 14px "F4 Signes"'].map((f) => document.fonts.load(f, 'A→'))).then(calculer, calculer);
    return () => {
      actif = false;
    };
  }, [docs, onPages]);
  useLayoutEffect(() => {
    const e = cadre.current;
    if (!e) return;
    const o = new ResizeObserver(() => setZ(Math.min(1, e.clientWidth / LARGEUR)));
    o.observe(e);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={cadre} className="fa4-cadre">
      <div className="fa4 fa4-mesure" ref={mesure} aria-hidden>
        {docs.map((d) => (
          <div key={d.cle} className="col" style={{ '--acc': d.accent } as CSSProperties}>
            <Tete d={d} />
            {d.E.map((e, i) => (
              <div key={i} className="el">{e.n}</div>
            ))}
          </div>
        ))}
      </div>
      <div className="fa4" ref={refPages} style={{ '--z': z } as CSSProperties}>
        {pages.map((p, n) => (
          <div key={n} className="feuille" style={{ height: HAUTEUR * z, width: LARGEUR * z }}>
            <div className="page" data-testid="page-a4" style={{ '--acc': p.d.accent } as CSSProperties}>
              <div className="bande" />
              <Onglet d={p.d} />
              <Tete d={p.d} />
              <div className="pc" style={{ gap: p.ecart }}>
                {p.i.map((i) => (
                  <div key={i} className="el">{p.d.E[i].n}</div>
                ))}
              </div>
              <div className="pft">
                <img src="pdf/logo.jpg" alt="" />
                <span>{chapitre} - M. COTTIN</span>
                <span className="pg">page {n + 1} / {pages.length}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
