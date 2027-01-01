import { useMemo, useState } from 'react';
import { useApp } from '../../app/contexte';
import { EcranSequence } from './commun';
import { LEXIQUE, lettres, type Mot } from '../../data/lexique';
import { association, casesMot, croises, meles, motEntre } from '../../jeux/jeux';
import { cleProgression, type ProgJeux } from '../../services/progression';

function MotsCroises({ lex, onGagne }: { lex: Mot[]; onGagne: () => void }) {
  const [g, setG] = useState(() => Date.now());
  const G = useMemo(() => croises(lex, g), [lex, g]);
  const [L, setL] = useState<Record<string, string>>({});
  const [verif, setVerif] = useState(false);
  const juste = Object.keys(G.let).every((k) => L[k] === G.let[k]);
  return (
    <div>
      <div className="tw">
        <div className="mx-auto grid w-max gap-[2px]" style={{ gridTemplateColumns: `repeat(${G.w}, min(2.1rem, calc((100vw - 56px) / ${G.w})))` }} role="grid" aria-label="Grille de mots croisés">
          {Array.from({ length: G.h }).flatMap((_, y) =>
            Array.from({ length: G.w }).map((__, x) => {
              const k = `${x},${y}`;
              if (!G.let[k]) return <span key={k} className="aspect-square" />;
              const ok = verif ? L[k] === G.let[k] : undefined;
              return (
                <span key={k} className="relative">
                  {G.num[k] && <span className="absolute top-0 left-0.5 text-[10px] font-bold text-indigo-700">{G.num[k]}</span>}
                  <input
                    aria-label={`Case ${k}`}
                    maxLength={1}
                    className={`aspect-square w-full rounded border-2 text-center font-black uppercase ${ok === true ? 'border-green-600 bg-green-50' : ok === false ? 'border-red-500 bg-red-50' : 'border-indigo-200'}`}
                    value={L[k] || ''}
                    onChange={(e) => {
                      setVerif(false);
                      setL({ ...L, [k]: lettres(e.target.value).slice(-1) });
                    }}
                  />
                </span>
              );
            })
          )}
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {[false, true].map((v) => (
          <div key={String(v)}>
            <h3 className="font-black">{v ? 'Verticalement' : 'Horizontalement'}</h3>
            <ul className="text-[15.5px]">
              {G.pl
                .filter((p) => p.v === v)
                .map((p) => (
                  <li key={p.k}>
                    <b>{p.n}.</b> {p.d} <span className="text-slate-500">({p.k.length}&nbsp;lettres)</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn"
          onClick={() => {
            setVerif(true);
            if (juste) onGagne();
          }}
        >
          Vérifier
        </button>
        <button type="button" className="btn sec" onClick={() => (setG(Date.now()), setL({}), setVerif(false))}>
          Nouvelle grille
        </button>
        {verif && <span className={`self-center font-bold ${juste ? 'text-green-700' : 'text-amber-700'}`}>{juste ? 'Grille complète, bravo !' : 'Corriger les cases en rouge.'}</span>}
      </div>
    </div>
  );
}

function MotsMeles({ lex, onGagne }: { lex: Mot[]; onGagne: () => void }) {
  const [g, setG] = useState(() => Date.now());
  const G = useMemo(() => meles(lex, g), [lex, g]);
  const [trouves, setTrouves] = useState<string[]>([]);
  const [debut, setDebut] = useState<[number, number] | null>(null);
  const cases = new Set(G.pl.filter((m) => trouves.includes(m.k)).flatMap(casesMot));
  return (
    <div>
      <p className="text-[15px] text-slate-600">Cliquer sur la première lettre d&apos;un mot, puis sur sa dernière lettre. Les mots se lisent de gauche à droite, de haut en bas ou en diagonale.</p>
      <div className="tw">
        <div className="mx-auto mt-2 grid w-max gap-[2px]" style={{ gridTemplateColumns: `repeat(${G.N}, min(2.1rem, calc((100vw - 56px) / ${G.N})))` }}>
          {G.g.flatMap((r, y) =>
            r.map((c, x) => (
              <button
                key={`${x},${y}`}
                type="button"
                className={`aspect-square w-full rounded font-black ${cases.has(`${x},${y}`) ? 'bg-green-200' : debut && debut[0] === x && debut[1] === y ? 'bg-indigo-300' : 'bg-indigo-50'}`}
                onClick={() => {
                  if (!debut) return setDebut([x, y]);
                  const m = motEntre(G, debut, [x, y]);
                  setDebut(null);
                  if (m && !trouves.includes(m.k)) {
                    const T = [...trouves, m.k];
                    setTrouves(T);
                    if (T.length === G.pl.length) onGagne();
                  }
                }}
              >
                {c}
              </button>
            ))
          )}
        </div>
      </div>
      <ul className="mt-3 grid gap-1 text-[15.5px] sm:grid-cols-2">
        {G.pl.map((m) => (
          <li key={m.k} className={trouves.includes(m.k) ? 'text-green-700 line-through' : ''}>
            {trouves.includes(m.k) ? <b>{m.m} : </b> : null}
            {m.d}
          </li>
        ))}
      </ul>
      <button type="button" className="btn sec mt-3" onClick={() => (setG(Date.now()), setTrouves([]))}>
        Nouvelle grille
      </button>
    </div>
  );
}

function Association({ lex, onGagne }: { lex: Mot[]; onGagne: () => void }) {
  const [g, setG] = useState(() => Date.now());
  const A = useMemo(() => association(lex, g), [lex, g]);
  const [sel, setSel] = useState<string | null>(null);
  const [ok, setOk] = useState<string[]>([]);
  const [rate, setRate] = useState<string | null>(null);
  return (
    <div>
      <p className="text-[15px] text-slate-600">Choisir un mot, puis sa définition.</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="grid content-start gap-2">
          {A.mots.map((m) => (
            <button key={m.k} type="button" disabled={ok.includes(m.k)} onClick={() => setSel(m.k)} className={`rounded border px-2 py-2 font-black ${ok.includes(m.k) ? 'border-green-300 bg-green-50 text-green-800' : sel === m.k ? 'border-indigo-600 bg-indigo-50' : 'border-slate-400 bg-white'}`}>
              {m.m}
            </button>
          ))}
        </div>
        <div className="grid content-start gap-2">
          {A.defs.map((d) => {
            const m = A.mots.find((x) => x.d === d)!;
            return (
              <button
                key={d}
                type="button"
                disabled={ok.includes(m.k)}
                onClick={() => {
                  if (!sel) return;
                  if (sel === m.k) {
                    const O = [...ok, m.k];
                    setOk(O);
                    setRate(null);
                    if (O.length === A.mots.length) onGagne();
                  } else setRate(d);
                  setSel(null);
                }}
                className={`rounded border px-2 py-2 text-left text-[15px] font-bold ${ok.includes(m.k) ? 'border-green-300 bg-green-50' : rate === d ? 'border-red-400 bg-red-50' : 'border-slate-400 bg-white'}`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>
      <button type="button" className="btn sec mt-3" onClick={() => (setG(Date.now()), setOk([]), setSel(null))}>
        Nouvelle série
      </button>
    </div>
  );
}

export default function Jeux() {
  const a = useApp();
  const [jeu, setJeu] = useState<'croises' | 'meles' | 'association'>('croises');
  return (
    <EcranSequence etape="jeux" titre="Jeux de vocabulaire">
      {(c) => {
        const lex = LEXIQUE[c.info.lexique] || [];
        const cle = cleProgression.jeux(c.sid);
        const p = a.prog<ProgJeux>(cle) || {};
        const gagne = () => a.sauver(cle, { ...p, [jeu]: (p[jeu] || 0) + 1 } satisfies ProgJeux);
        return (
          <div className="colonne">
            <div className="plan mb-4">
              {(
                [
                  ['croises', 'Mots croisés'],
                  ['meles', 'Mots mêlés'],
                  ['association', 'Définitions']
                ] as const
              ).map(([j, t]) => (
                <button key={j} type="button" className={jeu === j ? 'actif' : ''} onClick={() => setJeu(j)}>
                  {t}
                  {p[j] ? ` (réussi ${p[j]} fois)` : ''}
                </button>
              ))}
            </div>
            {jeu === 'croises' && <MotsCroises lex={lex} onGagne={gagne} />}
            {jeu === 'meles' && <MotsMeles lex={lex} onGagne={gagne} />}
            {jeu === 'association' && <Association lex={lex} onGagne={gagne} />}
          </div>
        );
      }}
    </EcranSequence>
  );
}
