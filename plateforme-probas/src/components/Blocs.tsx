/** Affichage des blocs d'une séquence : titres, situations, exemples, repères, encadrés de cours (à compléter ou non). */
import { useMemo, useState } from 'react';
import { LIBELLE_ENCADRE, htmlFigure, type Bloc, type BlocCours } from '../engine/blocks';
import { estActivite, estAnimation, estExemple, estRepere, estSituation, estTitre } from '../engine/blocks';
import { avecGraine, shuffle } from '../engine/random';
import MathText, { Figure } from './MathText';
import Schema from './Schemas';

const sansTitre = (s: string) => s.replace(/^Rappel · /, '');

export function Encadre({ b, situation }: { b: BlocCours; situation?: string }) {
  return (
    <div className={`cle-b ${b.d}`} data-encadre={b.d}>
      <div className="cle-t">
        <span>{LIBELLE_ENCADRE[b.d]}</span>
        <MathText as="span" src={sansTitre(b.t)} />
      </div>
      {situation && (
        <div className="mb-2 rounded-lg bg-indigo-50 px-3 py-2 text-[15.5px]">
          <b>📌 Situation de l&apos;exemple</b>
          <MathText src={situation} mode="situation" />
        </div>
      )}
      {b.p && <MathText src={b.p} />}
      <CorpsEncadre b={b} />
      {b.t2 && (
        <div className="mt-2 rounded-lg bg-slate-50 px-3 py-2">
          <b className="text-indigo-800">Exemple rédigé</b>
          {b.t2.split('<br>').map((l, i) => (
            <MathText key={i} src={l} />
          ))}
        </div>
      )}
      {b.f && <Figure html={htmlFigure(b.f)} />}
      {b.lg && <MathText className="legc" src={b.lg} />}
    </div>
  );
}

function CorpsEncadre({ b, trou }: { b: BlocCours; trou?: (mot: string, i: number) => React.ReactNode }) {
  let decal = 0;
  const lignes = b.l.map((l) => {
    const n = (l.match(/\{\{(.+?)\}\}/g) || []).length;
    const d0 = decal;
    decal += n;
    return { l, d0 };
  });
  if (b.d === 'meth')
    return (
      <ol className="list-decimal pl-6">
        {lignes.map(({ l, d0 }, i) => (
          <li key={i}>
            <MathText src={l} trou={trou ? (m, j) => trou(m, d0 + j) : undefined} />
          </li>
        ))}
      </ol>
    );
  return (
    <>
      {lignes.map(({ l, d0 }, i) => (
        <MathText key={i} className="my-1.5" src={l} trou={trou ? (m, j) => trou(m, d0 + j) : undefined} />
      ))}
    </>
  );
}

/** « Ce que je retiens » à compléter avec les étiquettes ; deux vérifications, puis le cours complet. */
export function EncadreACompleter({ b, graine, onFini }: { b: BlocCours; graine: string; onFini: (juste: boolean, premier: boolean) => void }) {
  const mots = useMemo(() => b.l.flatMap((l) => [...l.matchAll(/\{\{(.+?)\}\}/g)].map((m) => m[1])), [b]);
  const etiquettes = useMemo(() => avecGraine(graine + b.t, () => shuffle([...new Set(mots)])), [graine, b, mots]);
  const [choix, setChoix] = useState<string[]>(() => mots.map(() => ''));
  const [essais, setEssais] = useState(0);
  const [etat, setEtat] = useState<boolean[] | null>(null);
  const [fini, setFini] = useState(false);
  if (!mots.length || fini)
    return (
      <div>
        <Encadre b={b} />
        {!fini && (
          <button type="button" className="btn mt-3" onClick={() => (setFini(true), onFini(true, false))}>
            {b.d === 'rap' ? 'J\u2019ai relu le rappel' : 'C\u2019est noté dans mon cours'}
          </button>
        )}
      </div>
    );
  const verifier = () => {
    const e = mots.map((m, i) => choix[i] === m);
    const n = essais + 1;
    setEssais(n);
    setEtat(e);
    if (e.every(Boolean) || n >= 2) {
      setFini(true);
      onFini(e.every(Boolean), n === 1 && e.every(Boolean));
    }
  };
  return (
    <div className={`cle-b ${b.d}`} data-encadre={b.d}>
      <div className="cle-t">
        <span>{LIBELLE_ENCADRE[b.d]}</span>
        <MathText as="span" src={sansTitre(b.t)} />
      </div>
      <p className="text-sm font-bold text-slate-600">Compléter avec les étiquettes.</p>
      {b.p && <MathText src={b.p} />}
      <CorpsEncadre
        b={b}
        trou={(_m, i) => (
          <select
            className={`cell trou-champ ${etat ? (etat[i] ? 'ok' : 'ko') : ''}`}
            aria-label={`Mot ${i + 1}`}
            value={choix[i] || ''}
            onChange={(e) => {
              const c = [...choix];
              c[i] = e.target.value;
              setChoix(c);
              setEtat(null);
            }}
          >
            <option value="">…</option>
            {etiquettes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        )}
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className="btn" onClick={verifier} disabled={choix.some((c) => !c)}>
          Vérifier
        </button>
        {etat && <span className="near">Corriger les mots en rouge.</span>}
      </div>
    </div>
  );
}

/** Blocs sans réponse attendue. */
export function BlocFixe({ b }: { b: Bloc }) {
  if (estTitre(b)) return <h2 className="mt-6 text-xl font-black text-indigo-900">{b.h}</h2>;
  if (estRepere(b))
    return (
      <div className={`mt-4 rounded-xl px-3 py-2 ${b.r === 'ap' ? 'bg-amber-50' : 'bg-emerald-50'}`}>
        <b>{b.r === 'ap' ? '✏️ J\u2019applique' : '🧠 Ce que je retiens'}</b>
        <span className="ml-2 text-slate-600">{b.r === 'ap' ? 'Utiliser le cours pour répondre.' : 'Le cours qui correspond à l\u2019activité.'}</span>
      </div>
    );
  if (estActivite(b))
    return (
      <div className="carte border-l-4 border-indigo-500">
        <b>🔎 {b.act}</b>
        {b.l && <MathText src={b.l} mode="situation" />}
      </div>
    );
  if (estSituation(b))
    return (
      <div className="carte border-l-4 border-indigo-500" data-situation>
        <b>🔎 Activité{b.t ? ` · ${b.t}` : ''}</b>
        <MathText src={b.s} mode="situation" />
        {b.f && <Figure html={htmlFigure(b.f)} />}
      </div>
    );
  if (estExemple(b))
    return (
      <div className="carte border-l-4 border-amber-500">
        <b>
          ✏️ Exemple {b.no} · {b.ex}
        </b>
        <MathText src={b.l} mode="situation" />
        {b.f && <Figure html={htmlFigure(b.f)} />}
      </div>
    );
  if (estAnimation(b)) return <Schema id={b.an} />;
  return null;
}
