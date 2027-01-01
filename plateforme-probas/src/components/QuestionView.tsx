/**
 * Une question, quelle que soit sa forme (nombre, QCM, cases à compléter, tableau, arbre, relier, placer,
 * fraction, remettre dans l'ordre, cocher). Essais limités, aide progressive qui ne donne jamais la réponse,
 * correction détaillée. Le contexte passe à gauche (1/3) sur ordinateur.
 */
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { juger, type Reponse, type Verdict } from '../engine/answer';
import { solution, type Question } from '../engine/questions';
import { nf } from '../engine/format';
import MathText, { Figure, htmlDe, rendreHtml } from './MathText';
import Champ from './Champ';
import ArbreSVG from './ArbreSVG';
import Duo from './Duo';
import { Mascotte } from './Mascotte';

export interface ResultatQuestion {
  ok: boolean;
  /** juste du premier coup */
  premier: boolean;
  essais: number;
  part: number;
  reponses: Reponse[];
}

interface Props {
  q: Question;
  /** nombre d'essais (2 par défaut) */
  essais?: number;
  /** aides progressives supplémentaires (la première affichée est q.hint) */
  aides?: string[];
  onFini?: (r: ResultatQuestion) => void;
  /** chaque essai (DM : sauvegarde au fil de l'eau) */
  onEssai?: (rep: Reponse, v: Verdict) => void;
  /** afficher la correction à la fin (DM : selon la politique du professeur) */
  correction?: boolean;
  /** contexte commun d'un petit exercice */
  intro?: string;
  introFig?: string;
  precedentes?: Question[];
  /** contenu ajouté à gauche (tableur, simulateur…) ou sous la question */
  outil?: ReactNode;
  tolerance?: number;
  /** essais déjà faits (reprise d'un DM) */
  deja?: Reponse[];
  numero?: string;
  /** pas de disposition 1/3 – 2/3 (la page s'en charge) */
  sansDuo?: boolean;
  labelSuivant?: string;
  /** copie rendue : plus de saisie */
  lectureSeule?: boolean;
  onSuivant?: (r: ResultatQuestion) => void;
}

const vide = (q: Question): Reponse => {
  switch (q.kind) {
    case 'multi':
    case 'arbre':
      return q.fields.map(() => '');
    case 'frac':
      return ['', ''];
    case 'match':
      return {};
    case 'order':
    case 'check':
      return [];
    case 'place':
      return [NaN, NaN];
    default:
      return '';
  }
};

const repVide = (q: Question, r: Reponse): boolean => {
  if (q.kind === 'num' || q.kind === 'qcm') return !String(r).trim();
  if (q.kind === 'multi' || q.kind === 'arbre' || q.kind === 'frac') return (r as string[]).some((x) => !String(x).trim());
  if (q.kind === 'match') return Object.keys(r as object).length < q.pairs.length;
  if (q.kind === 'order') return (r as string[]).length < q.a.length;
  if (q.kind === 'place') return !Number.isFinite((r as number[])[0]);
  return (r as string[]).length === 0;
};

/** sépare le contexte (données) de la consigne, pour la mise en page 1/3 – 2/3 */
function decoupe(q: Question): { contexte: string; consigne: string } {
  const h = htmlDe(q.q, 'question');
  if (typeof document === 'undefined' || !h.startsWith('<div class="qc">')) return { contexte: '', consigne: h };
  const t = document.createElement('template');
  t.innerHTML = h;
  const qc = t.content.firstElementChild as HTMLElement;
  const long = (qc.textContent || '').length > 110 || !!qc.querySelector('ul,table,svg');
  if (!long) return { contexte: '', consigne: h };
  const contexte = qc.outerHTML;
  qc.remove();
  return { contexte, consigne: t.innerHTML };
}

export default function QuestionView(p: Props) {
  const { q } = p;
  const max = p.essais ?? 2;
  const [rep, setRep] = useState<Reponse>(() => (p.deja?.length ? p.deja[p.deja.length - 1] : vide(q)));
  const [verdicts, setVerdicts] = useState<Verdict[]>(() => (p.deja || []).map((r) => juger(q, r, { tolerance: p.tolerance })));
  const [nbAides, setNbAides] = useState(0);
  const [selG, setSelG] = useState<string | null>(null);
  const historique = useRef<Reponse[]>(p.deja ? [...p.deja] : []);
  const resultat = useRef<ResultatQuestion | null>(null);
  const dernier = verdicts[verdicts.length - 1];
  const fini = !!p.lectureSeule || (!!dernier && (dernier.ok || verdicts.length >= max));
  const aides = useMemo(() => [q.hint, ...(p.aides || [])].filter((x): x is string => !!x && !!x.trim()).filter((x, i, t) => t.indexOf(x) === i), [q, p.aides]);
  const { contexte, consigne } = useMemo(() => decoupe(q), [q]);

  const valider = () => {
    if (fini || repVide(q, rep)) return;
    const v = juger(q, rep, { tolerance: p.tolerance });
    const V = [...verdicts, v];
    historique.current.push(rep);
    setVerdicts(V);
    p.onEssai?.(rep, v);
    if (v.ok || V.length >= max) {
      resultat.current = { ok: v.ok, premier: V.length === 1 && v.ok, essais: V.length, part: Math.max(...V.map((x) => x.part)), reponses: [...historique.current] };
      p.onFini?.(resultat.current);
    }
  };

  const etats = !dernier || (!fini && dernier.ok) ? undefined : dernier.cases;
  const setCase = (k: number, v: string) => {
    const r = [...(rep as string[])];
    r[k] = v;
    setRep(r);
  };

  let zone: ReactNode = null;
  switch (q.kind) {
    case 'num':
      zone = (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {q.pre && <MathText as="span" src={q.pre} />}
          <input
            className={`cell ${dernier ? (dernier.ok ? 'ok' : 'ko') : ''}`}
            style={{ width: '9ch' }}
            value={rep as string}
            disabled={fini}
            onChange={(e) => setRep(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && valider()}
            aria-label="Réponse"
            autoComplete="off"
            spellCheck={false}
          />
          {q.unit && <span className="font-bold">{q.unit}</span>}
        </div>
      );
      break;
    case 'qcm':
      zone = (
        <div className="mt-3 grid gap-2 sm:grid-cols-2" role="radiogroup">
          {q.choices.map((c, i) => {
            const choisi = rep === c;
            const etat = fini && c === q.a && p.correction !== false ? 'ok' : choisi && dernier && !dernier.ok ? 'ko' : '';
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={choisi}
                disabled={fini}
                onClick={() => setRep(c)}
                className={`choix ${choisi ? 'choisi' : ''} ${etat === 'ok' ? '!border-green-700 !bg-green-50' : ''} ${etat === 'ko' ? '!border-red-700 !bg-red-50' : ''}`}
              >
                <span className="lettre" aria-hidden>
                  {'abcdefgh'[i]}.
                </span>
                <MathText as="span" src={c} />
              </button>
            );
          })}
        </div>
      );
      break;
    case 'multi':
      zone = (
        <div className="mt-2">
          {rendreHtml(htmlDe(q.body), (k) => (
            <Champ def={q.fields[k]} valeur={(rep as string[])[k] || ''} onChange={(v) => setCase(k, v)} etat={etats?.[k]} desactive={fini} label={`Case ${k + 1}`} onEntree={valider} />
          ))}
        </div>
      );
      break;
    case 'arbre':
      zone = <ArbreSVG spec={q.arbre} champs={q.fields} valeurs={rep as string[]} onChange={setCase} etats={etats} desactive={fini} onEntree={valider} />;
      break;
    case 'frac':
      zone = (
        <div className="mt-3 flex items-center gap-2">
          <span className="frc text-lg">
            <span>
              <input className="cell" style={{ width: '6ch' }} aria-label="Numérateur" value={(rep as string[])[0]} disabled={fini} onChange={(e) => setRep([e.target.value, (rep as string[])[1]])} />
            </span>
            <span>
              <input className="cell" style={{ width: '6ch' }} aria-label="Dénominateur" value={(rep as string[])[1]} disabled={fini} onChange={(e) => setRep([(rep as string[])[0], e.target.value])} onKeyDown={(e) => e.key === 'Enter' && valider()} />
            </span>
          </span>
        </div>
      );
      break;
    case 'match': {
      const m = rep as Record<string, string>;
      zone = (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-4">
          <div className="grid gap-2">
            {q.pairs.map(([g]) => (
              <button key={g} type="button" disabled={fini} onClick={() => setSelG(g)} className={`rounded border px-2 py-2 text-left font-bold ${selG === g ? 'border-indigo-600 bg-indigo-50' : 'border-slate-400 bg-white'}`}>
                <MathText as="span" src={g} />
                {m[g] && <span className="mt-1 block text-sm font-semibold text-indigo-700">→ <MathText as="span" src={m[g]} /></span>}
              </button>
            ))}
          </div>
          <div className="grid gap-2">
            {q.right.map((d) => (
              <button
                key={d}
                type="button"
                disabled={fini || !selG}
                onClick={() => {
                  if (!selG) return;
                  const n = Object.fromEntries(Object.entries(m).filter(([, v]) => v !== d));
                  n[selG] = d;
                  setRep(n);
                  setSelG(null);
                }}
                className={`rounded border px-2 py-2 text-left font-bold ${Object.values(m).includes(d) ? 'border-indigo-300 bg-indigo-50' : 'border-slate-400 bg-white'}`}
              >
                <MathText as="span" src={d} />
              </button>
            ))}
          </div>
          <p className="col-span-2 text-sm text-slate-600">Choisir un élément à gauche, puis celui qui lui correspond à droite.</p>
        </div>
      );
      break;
    }
    case 'order': {
      const r = rep as string[];
      zone = (
        <div className="mt-3">
          <div className="flex min-h-12 flex-wrap gap-2 rounded border border-dashed border-indigo-200 p-2">
            {r.map((x, i) => (
              <span key={x} className="rounded-lg bg-indigo-600 px-2 py-1 font-bold text-white">
                {i + 1}. <MathText as="span" src={x} />
              </span>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {q.choices
              .filter((c) => !r.includes(c))
              .map((c) => (
                <button key={c} type="button" disabled={fini} className="btn sec petit" onClick={() => setRep([...r, c])}>
                  <MathText as="span" src={c} />
                </button>
              ))}
            {r.length > 0 && !fini && (
              <button type="button" className="btn danger petit" onClick={() => setRep([])}>
                Recommencer
              </button>
            )}
          </div>
        </div>
      );
      break;
    }
    case 'check': {
      const r = rep as string[];
      zone = (
        <div className="mt-3 grid gap-2">
          {q.choices.map((c) => (
            <label key={c} className="flex items-center gap-2 rounded border border-slate-400 bg-white px-3 py-2 font-bold">
              <input type="checkbox" disabled={fini} checked={r.includes(c)} onChange={(e) => setRep(e.target.checked ? [...r, c] : r.filter((x) => x !== c))} />
              <MathText as="span" src={c} />
            </label>
          ))}
        </div>
      );
      break;
    }
    case 'place': {
      const r = rep as [number, number];
      const g = q.geo;
      zone = (
        <div className="mt-3">
          <div
            className="relative mx-auto max-w-md cursor-crosshair"
            onClick={(e) => {
              if (fini) return;
              const svg = (e.currentTarget as HTMLElement).querySelector('svg');
              if (!svg) return;
              const b = svg.getBoundingClientRect();
              const vb = svg.viewBox.baseVal;
              const X = ((e.clientX - b.left) / b.width) * vb.width,
                Y = ((e.clientY - b.top) / b.height) * vb.height;
              const x = Math.round(((X - g.ml) / g.u) * 2) / 2,
                y = Math.round(((Y - g.mt) / g.u) * 2) / 2;
              setRep([g.x0 + x * g.sx, g.y1 - y * g.sy]);
            }}
          >
            <Figure html={q.fig} />
          </div>
          <p className="text-center font-bold">{Number.isFinite(r[0]) ? `Point placé : (${nf(r[0])} ; ${nf(r[1])})` : 'Cliquer dans le repère pour placer le point.'}</p>
        </div>
      );
      break;
    }
  }

  const gaucheHtml = (
    <>
      {p.intro && <MathText src={p.intro} mode="situation" />}
      {p.introFig && <Figure html={p.introFig} />}
      {contexte && <div className="mt-2">{rendreHtml(contexte)}</div>}
      {q.fig && q.kind !== 'place' && <Figure html={q.fig} />}
      {!!p.precedentes?.length && (
        <details className="mt-3 rounded-lg bg-slate-50 p-2 text-[15px]">
          <summary className="cursor-pointer font-bold">Questions précédentes de l&apos;exercice</summary>
          <ol className="mt-2 list-decimal pl-5">
            {p.precedentes.map((x, i) => (
              <li key={i} className="mb-2">
                <MathText src={x.q} />
                <span className="text-green-800">Réponse : <MathText as="span" src={solution(x)} /></span>
              </li>
            ))}
          </ol>
        </details>
      )}
      {p.outil}
    </>
  );
  const aGauche = !!(p.intro || p.introFig || contexte || (q.fig && q.kind !== 'place') || p.precedentes?.length || p.outil);

  const droite = (
    <div className="question" data-question={q.kind}>
      {p.numero && <div className="numero">{p.numero}</div>}
      {aGauche && <div className={`${p.sansDuo ? '' : 'seul-mobile'} document mb-3`}>{gaucheHtml}</div>}
      <div className="question-texte">{rendreHtml(consigne)}</div>
      {zone}
      {!fini && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn" onClick={valider} disabled={repVide(q, rep)}>
            Valider
          </button>
          {aides.length > nbAides && (
            <button type="button" className="btn sec" onClick={() => setNbAides(nbAides + 1)}>
              {nbAides ? 'Une autre aide' : 'Aide'}
            </button>
          )}
          {max > 1 && verdicts.length > 0 && <span className="self-center text-sm font-bold text-slate-600">Encore {max - verdicts.length} essai{max - verdicts.length > 1 ? 's' : ''}</span>}
        </div>
      )}
      {aides.slice(0, nbAides).map((a, i) => (
        <div key={i} className="aide">
          <b>Aide</b>
          <MathText src={a} />
        </div>
      ))}
      {dernier && !fini && !dernier.ok && <p className="near" role="status">{dernier.near || 'Pas tout à fait : relire la question et réessayer.'}</p>}
      {fini && p.lectureSeule && !dernier && <p className="correction ko">Pas de réponse.</p>}
      {fini && dernier && p.correction !== false && (
        <div className={`correction ${dernier.ok ? '' : 'ko'}`} role="status">
          <p className="verdict">
            <Mascotte humeur={dernier.ok ? (verdicts.length === 1 ? 'bravo' : 'content') : 'reflechit'} taille={52} />
            {dernier.ok ? (verdicts.length === 1 ? 'Juste du premier coup !' : 'Juste !') : 'Voici la correction.'}
          </p>
          {!dernier.ok && (
            <p>
              Réponse attendue : <MathText as="span" src={solution(q)} />
            </p>
          )}
          <MathText src={q.expl} />
        </div>
      )}
      {fini && dernier && p.correction === false && <p className="correction">Réponse enregistrée.</p>}
      {fini && p.onSuivant && (
        <div className="mt-4">
          <button
            type="button"
            className="btn"
            onClick={() => {
              const r = resultat.current || { ok: !!dernier?.ok, premier: verdicts.length === 1 && !!dernier?.ok, essais: verdicts.length, part: dernier?.part || 0, reponses: [...historique.current] };
              p.onSuivant?.(r);
            }}
            autoFocus
          >
            {p.labelSuivant || 'Continuer'}
          </button>
        </div>
      )}
    </div>
  );

  if (p.sansDuo) return droite;
  return <Duo gauche={aGauche ? <div className="seul-pc">{gaucheHtml}</div> : undefined}>{droite}</Duo>;
}
