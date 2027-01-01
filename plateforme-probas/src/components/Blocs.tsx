/** Affichage des blocs d'une séquence : titres, situations, exemples, repères, encadrés de cours (à compléter ou non). */
import { useMemo, useState } from 'react';
import { LIBELLE_ENCADRE, htmlFigure, type Bloc, type BlocCours, type BlocSituation } from '../engine/blocks';
import { estActivite, estAnimation, estExemple, estRepere, estSituation, estTitre } from '../engine/blocks';
import { avecGraine, shuffle } from '../engine/random';
import MathText, { Figure } from './MathText';
import Schema from './Schemas';
import { FILMS } from '../engine/registre';
import Film from './Film';

/** ligne du cours qui contient une formule : seule sur sa ligne, et cachée tant que l'encadré n'est pas complété */
export const FORMULE = '=> ';
export const sansTitre = (s: string) => s.replace(/^Rappel · /, '');

export function Encadre({ b, situation }: { b: BlocCours; situation?: string }) {
  return (
    <div className={`cle-b ${b.d}`} data-encadre={b.d}>
      <div className="cle-t">
        <span>{LIBELLE_ENCADRE[b.d]}</span>
        <MathText as="span" src={sansTitre(b.t)} />
      </div>
      {situation && (
        <div className="document mb-2">
          <h3 className="titre-doc">Situation de l&apos;exemple</h3>
          <MathText src={situation} mode="situation" />
        </div>
      )}
      {b.p && <MathText src={b.p} />}
      <CorpsEncadre b={b} />
      {b.f && <Figure html={htmlFigure(b.f)} />}
      {b.lg && <MathText className="legc" src={b.lg} />}
      {b.t2 && <ExempleRedige b={b} />}
    </div>
  );
}

/** « phrase : calcul » → la phrase, puis le calcul sur sa propre ligne, pour qu'une égalité ne soit pas coupée */
export const couperCalcul = (l: string): string[] => {
  const m = l.match(/^([^:=]{16,}) : ([^;]*[=≤≥][^;]*)$/);
  return m && !/^\d/.test(m[1]) && (m[2].includes('|') || l.length > 44) ? [`${m[1]} :`, m[2]] : [l];
};

/** Exemple du cours : énoncé et figure, puis la rédaction attendue, une étape par ligne. */
function ExempleRedige({ b }: { b: BlocCours }) {
  const L = (b.t2 || '').split('<br>');
  const enonce = b.enonce && L.length > 1 ? L[0] : undefined;
  return (
    <div className="mt-3 border-t border-slate-300 pt-2">
      <b>{enonce ? 'Exemple' : 'Exemple rédigé'}</b>
      {enonce && <MathText src={enonce} mode="situation" />}
      {b.fx && <Figure html={htmlFigure(b.fx)} />}
      {enonce && <b className="mt-2 block">Rédaction</b>}
      {(enonce ? L.slice(1) : L).flatMap(couperCalcul).map((l, i) => (
        <MathText key={i} src={l} className="my-1" />
      ))}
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
      {lignes.filter(({ l }) => !trou || !l.startsWith(FORMULE)).map(({ l, d0 }, i) => l.startsWith(FORMULE) ? (
        <MathText key={i} className="formule" src={l.slice(FORMULE.length)} />
      ) : (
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

/** Texte, image, puis problème posé. */
export function ContenuSituation({ b }: { b: BlocSituation }) {
  return (
    <>
      <MathText src={b.s} mode="situation" />
      {b.f && <Figure html={htmlFigure(b.f)} />}
      {b.pb && <MathText className="probleme-pose" src={b.pb} />}
    </>
  );
}

/** Blocs sans réponse attendue. */
export function BlocFixe({ b }: { b: Bloc }) {
  if (estTitre(b))
    return (
      <>
        <h2 className="titre-section">{b.h}</h2>
        {b.but && (
          <div className="but" data-but>
            <b>Ce que l&apos;on cherche</b>
            <MathText src={b.but} />
          </div>
        )}
      </>
    );
  if (estRepere(b))
    return (
      <>
        {b.bilan && (
          <div className="but trouve" data-bilan>
            <b>Ce que l&apos;on a trouvé</b>
            {b.pb && b.rep && (
              <p className="reponse-pb">
                <MathText as="span" src={b.pb} /> <MathText as="span" className="font-black" src={b.rep} />
              </p>
            )}
            <MathText src={b.bilan} />
          </div>
        )}
        <h3 className="titre-etape">{b.r === 'ap' ? 'J\u2019applique' : 'Ce que je retiens'}</h3>
      </>
    );
  if (estActivite(b))
    return (
      <div className="document">
        <h3 className="titre-doc">{b.act}</h3>
        {b.l && <MathText src={b.l} mode="situation" />}
      </div>
    );
  if (estSituation(b))
    return (
      <div className="document" data-situation>
        <h3 className="titre-doc">{b.t || 'Situation'}</h3>
        <ContenuSituation b={b} />
      </div>
    );
  if (estExemple(b))
    return (
      <div className="document">
        <h3 className="titre-doc">
          Exemple {b.no} : {b.ex}
        </h3>
        <MathText src={b.l} mode="situation" />
        {b.f && <Figure html={htmlFigure(b.f)} />}
      </div>
    );
  if (estAnimation(b)) {
    if (b.autre)
      return (
        <div className="document">
          <h3 className="titre-doc">La même idée, sur un autre exemple</h3>
          <MathText src={b.autre} mode="situation" />
          <Film id={b.an.replace('film:', '')} />
        </div>
      );
    if (b.an.startsWith('film:')) return <Film id={b.an.slice(5)} />;
    // probabilités : l'explication animée, puis le schéma à manipuler
    return (
      <>
        {FILMS[b.an] && <Film id={b.an} />}
        <Schema id={b.an} />
      </>
    );
  }
  return null;
}
