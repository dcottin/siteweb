/**
 * Documents A4 d'une séquence, à la mise en page habituelle des fiches imprimées :
 * une pastille de couleur et un titre en haut, les encadrés à étiquette, le logo et « page n / N » en bas.
 * Chaque document est une suite d'éléments insécables ; la mise en pages se fait dans FeuillesA4.
 */
import type { ReactNode } from 'react';
import { FORMULE, couperCalcul, sansTitre } from '../components/Blocs';
import MathText, { Figure, htmlDe, rendreHtml } from '../components/MathText';
import ArbreSVG from '../components/ArbreSVG';
import { LIBELLE_ENCADRE, estActivite, estAnimation, estCours, estExemple, estQuestion, estRepere, estSituation, estTitre, htmlFigure, type Bloc, type BlocCours } from '../engine/blocks';
import { blocsActivite, coursPartie, exempleCours, genererBilan, genererControle, situationEncadre } from '../engine/sequence';
import { genererSerie } from '../engine/series';
import { avecGraine } from '../engine/random';
import { EX, F, NIV, SEQX, type SequenceDef } from '../engine/registre';
import { solution, type Champ, type QManip, type Question } from '../engine/questions';
import { nf } from '../engine/format';
import { LEXIQUE } from '../data/lexique';
import { croises } from '../jeux/jeux';
import { SEANCES } from '../content/filieres/seances';
import type { SequenceInfo } from '../content/index';
import type { FiliereId } from '../data/filieres';

export interface ElementA4 {
  n: ReactNode;
  /** reste sur la même page que l'élément suivant */
  suite?: boolean;
  /** titre : 1 = section, 2 = étape */
  titre?: 1 | 2;
  /** but de la section, sous son titre */
  but?: boolean;
}
export interface DocumentA4 {
  cle: string;
  /** pastille */
  badge: string;
  numero?: string;
  /** onglet sur le bord de la page */
  onglet: string;
  accent: string;
  titre: string;
  sous?: string;
  droite?: string;
  E: ElementA4[];
}
export interface ChoixDocument {
  cle: string;
  t: string;
  groupe: string;
  /** réservé au professeur */
  prof?: boolean;
}
export interface SourceA4 {
  sid: string;
  info: SequenceInfo;
  seq: SequenceDef;
  filiere: FiliereId;
  /** change les valeurs des exercices */
  tirage: number;
}

const COULEURS = { act: '#1D4ED8', cours: '#D62828', exos: '#1F7A4D', pre: '#0F766E', eval: '#9F1239', jeux: '#0E7490' };
const ROMAIN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/** problèmes de la séquence qui se font sur papier, puis celui de la filière */
const problemes = (s: SourceA4): string[] => {
  const ids = Object.values(s.seq.pb || {}).join(' ').split(/\s+/).filter((id) => id && EX[id]), pf = `pf_${s.sid}_${s.filiere}`;
  return [...new Set([...ids, ...(EX[pf] ? [pf] : [])])];
};

/** Tout ce que l'on peut mettre dans le PDF, dans l'ordre de la séquence. */
export function choixDocuments(s: SourceA4, ouvert: (etape: string) => boolean): ChoixDocument[] {
  const C: ChoixDocument[] = [];
  if (s.seq.rappels.length) C.push({ cle: 'pre', t: 'Contrôle des prérequis', groupe: 'Pour commencer', prof: true });
  s.seq.parties.forEach((p, k) => {
    const groupe = `Partie ${k + 1} : ${p.t}`;
    if (ouvert(`act${k}`)) C.push({ cle: `act${k}`, t: `Activité ${k + 1}`, groupe, prof: true });
    if (ouvert(`cours${k}`)) C.push({ cle: `cours${k}`, t: `Cours ${k + 1}`, groupe });
    if (ouvert(`ex${k}`)) for (const lv of [1, 2, 3]) C.push({ cle: `ex${k}n${lv}`, t: `Exercices, niveau ${lv}`, groupe, prof: true });
  });
  const fin = 'Pour finir';
  if (problemes(s).length) C.push({ cle: 'pb', t: 'Problèmes', groupe: fin, prof: true });
  if (!s.info.brevet && (SEANCES[s.filiere]?.[s.sid] || SEANCES.commun?.[s.sid])) C.push({ cle: 'fil', t: 'Séance d’approfondissement', groupe: fin, prof: true });
  if (LEXIQUE[s.info.lexique]?.length) C.push({ cle: 'mots', t: 'Mots croisés', groupe: fin });
  if (!s.info.brevet) C.push({ cle: 'bilan', t: 'Bilan', groupe: fin, prof: true });
  return C;
}

/* ---------- briques ---------- */
const Lignes = ({ n }: { n: number }) => (
  <div className="lns">
    {Array.from({ length: n }, (_, i) => (
      <span key={i} />
    ))}
  </div>
);
/** trait à compléter : environ 3 mm par caractère attendu, pour écrire à la main */
const Trait = ({ mot }: { mot: string }) => <span className="blank" style={{ width: Math.min(300, 24 + mot.replace(/<[^>]+>/g, '').length * 10) }} />;
const Boite = ({ type, t, children }: { type: string; t: string; children: ReactNode }) => (
  <div className={`nbox ${type}`}>
    <span className="etiq">{rendreHtml(htmlDe(t))}</span>
    {children}
  </div>
);
const Section = ({ no, t }: { no: string; t: string }) => (
  <div className="sh">
    <span className="no">{no}</span>
    <MathText as="span" className="tt" src={t} />
  </div>
);
const Texte = ({ s }: { s: string }) => <MathText src={s} mode="situation" />;

const valeur = (f: Champ) => (typeof f.a === 'number' ? nf(f.a) : f.a);
/** case d'un texte à compléter : vide, ou remplie en bleu dans le corrigé */
const caseDe = (q: { fields: Champ[] }, corrige: boolean) => (k: number) => {
  const f = q.fields[k];
  if (!f) return null;
  if (corrige) return <b className="ans">{rendreHtml(htmlDe(valeur(f)))}</b>;
  const L = Math.max(4, f.w || 0, valeur(f).replace(/<[^>]+>/g, '').length);
  return <span className="blank" style={{ width: Math.min(260, 18 + L * 9) }} />;
};

function Reponse({ q, corrige }: { q: Question; corrige: boolean }) {
  switch (q.kind) {
    case 'num':
    case 'frac':
      return corrige ? null : (
        <>
          <Lignes n={q.kind === 'num' && q.q.length + q.expl.length > 130 ? 2 : 1} />
          {q.kind === 'num' && (q.unit || q.pre) && (
            <div className="rep">
              <span>{q.pre ? <MathText as="span" src={q.pre} /> : 'Réponse :'}</span> <span className="blank" style={{ width: 90 }} /> {q.unit}
            </div>
          )}
        </>
      );
    case 'qcm':
    case 'check': {
      const bon = (c: string) => corrige && (q.kind === 'qcm' ? c === q.a : q.a.includes(c));
      const long = q.choices.some((c) => c.replace(/<[^>]+>/g, '').length > 44);
      return (
        <div className={`qcm ${long ? 'un' : ''}`}>
          {q.choices.map((c) => (
            <div key={c} className={bon(c) ? 'ans' : ''}>
              <span className={`coche ${bon(c) ? 'on' : ''}`} />
              <MathText as="span" src={c} />
            </div>
          ))}
        </div>
      );
    }
    case 'multi': {
      const listes = corrige ? [] : [...new Map(q.fields.filter((f) => f.opts).map((f) => [[...f.opts!].sort().join('|'), f.opts!])).values()];
      const rang = (l: string[]) => q.fields.flatMap((f, i) => (f.opts && [...f.opts].sort().join('|') === [...l].sort().join('|') ? [i + 1] : [])).join(', ');
      return (
        <div className="cplt">
          {rendreHtml(htmlDe(q.body), caseDe(q, corrige))}
          {listes.map((l) => (
            <div key={l.join()} className="listes">
              {listes.length > 1 ? `Case ${rang(l)} : ` : 'Choisir parmi : '}{l.map((x, i) => (
                <span key={x}>
                  {i > 0 && ' ; '}
                  <MathText as="span" src={x} />
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    }
    case 'match':
      return (
        <div className="relier">
          {q.pairs.map(([g], i) => (
            <div key={i}>
              <div>
                <MathText as="span" src={g} />
                <span className="pt" />
              </div>
              <div>
                <span className="pt" />
                <MathText as="span" src={q.right[i]} />
              </div>
            </div>
          ))}
        </div>
      );
    case 'order':
      return (
        <>
          <div className="listes">
            {q.choices.map((c) => (
              <span key={c} className="etape">
                <MathText as="span" src={c} />
              </span>
            ))}
          </div>
          {!corrige && <Lignes n={Math.max(1, Math.ceil(q.a.join(' ; ').length / 55))} />}
        </>
      );
    case 'place':
      return <Figure className="g" html={q.fig} />;
    case 'arbre': {
      let k = 0;
      const mettre = (v: string | null) => (v !== null ? v : corrige ? valeur(q.fields[k++]) : (k++, '……'));
      const spec = { ...q.arbre, p1: q.arbre.p1.map(mettre), p2: q.arbre.p2.map(mettre), fin: q.arbre.fin?.map(mettre) } as typeof q.arbre;
      return (
        <div className="arbre">
          <ArbreSVG spec={spec} champs={[]} valeurs={[]} onChange={() => {}} desactive />
        </div>
      );
    }
    case 'manip':
      return null;
  }
}

/** une question numérotée, avec la place pour répondre ou sa correction */
function QuestionA4({ q, no, corrige, lettre }: { q: Question; no: string; corrige: boolean; lettre?: boolean }) {
  // tableau rempli à l'écran avec la figure à régler : sur papier, ses valeurs sont données
  if (q.manip && q.kind === 'multi')
    return (
      <div className="cplt releve">
        <p>Voici les valeurs lues sur la figure.</p>
        {rendreHtml(htmlDe(q.body), (k) => rendreHtml(htmlDe(valeur(q.fields[k]))))}
      </div>
    );
  const direct = corrige && !['qcm', 'check', 'multi', 'arbre'].includes(q.kind);
  const fig = q.kind !== 'place' && q.kind !== 'manip' ? q.fig : undefined;
  // un tableau ou une figure à relier prend toute la largeur, sous la figure
  const large = q.kind === 'match' || q.kind === 'arbre' || (q.kind === 'multi' && /<table/.test(q.body));
  return (
    <div className={`nq ${fig ? (large ? 'avec plein' : 'avec') : ''}`}>
      <span className={lettre ? 'ql' : 'qn'}>{no}</span>
      <div className="qr">
        <MathText src={q.q} mode="question" />
        {q.phrase && <MathText src={q.phrase} className="phrase" />}
      </div>
      {fig && <Figure className="cote" html={fig} />}
      <div className="qa">
        <Reponse q={q} corrige={corrige} />
        {corrige && (
          <div className="ansb">
            {direct && <MathText className="ans" src={solution(q)} />}
            <MathText src={q.expl} />
          </div>
        )}
      </div>
    </div>
  );
}

/** figure à régler : sur papier, elle est donnée dans la position demandée */
function Obtenue({ q }: { q: QManip }) {
  return (
    <div className="cplt releve">
      <p className="mini">Manipulation déjà faite sur la figure :</p>
      <MathText src={q.q} mode="question" />
      <Figure className="regle" html={`<svg viewBox="0 0 340 ${q.m.h}">${q.m.d(...q.a)}</svg>`} />
      {q.m.b && <MathText className="lecture" src={q.m.b(...q.a)} />}
    </div>
  );
}

const papier = (q: Question) => !q.feuille && q.kind !== 'manip';
/** « a) », « b) »… */
const lettre = (i: number) => `${'abcdefghijklmnopqrstuvwxyz'[i]})`;

/** encadré du cours, à compléter ou complété, puis son exemple */
function encadre(b: BlocCours, corrige: boolean): ElementA4[] {
  const T = corrige ? undefined : (m: string) => <Trait mot={m} />;
  const titre = sansTitre(b.t).replace(/\*/g, '');
  const L = b.l.map((l, i) =>
    l.startsWith(FORMULE) ? (
      corrige || !/\{\{/.test(l) ? <MathText key={i} className="data" src={l.slice(FORMULE.length)} /> : <MathText key={i} className="data" src={l.slice(FORMULE.length)} trou={T} />
    ) : b.d === 'meth' ? (
      <div key={i} className="step">
        <b>{i + 1}</b>
        <MathText src={l} trou={T} />
      </div>
    ) : (
      <MathText key={i} src={l} trou={T} />
    )
  );
  const E: ElementA4[] = [
    {
      n: (
        <Boite type={b.d} t={`${LIBELLE_ENCADRE[b.d]} · ${titre}`}>
          {b.p && <MathText src={b.p} />}
          {L}
          {b.f && <Figure html={htmlFigure(b.f)} />}
          {b.lg && corrige && <MathText className="legc" src={b.lg} />}
        </Boite>
      )
    }
  ];
  if (b.t2) {
    const R = b.t2.split('<br>'), enonce = b.enonce && R.length > 1 ? R[0] : undefined, redac = (enonce ? R.slice(1) : R).flatMap(couperCalcul);
    if (enonce || corrige)
      E.push({
        n: (
          <Boite type="app" t="Exemple">
            <div className={b.fx ? 'qr avec' : ''}>
              <div>
                {enonce && <Texte s={enonce} />}
              </div>
              {b.fx && <Figure html={htmlFigure(b.fx)} />}
            </div>
            {corrige ? (
              <div className="redac">
                {redac.map((l, i) => (
                  <MathText key={i} className={enonce ? 'ansl' : ''} src={l} />
                ))}
              </div>
            ) : (
              <Lignes n={Math.max(2, redac.length)} />
            )}
          </Boite>
        )
      });
  }
  return E;
}

/** suite de blocs (activité, séance de la filière) → éléments imprimables */
function blocs(B: Bloc[], corrige: boolean): ElementA4[] {
  const E: ElementA4[] = [];
  let n = 0, s = 0;
  for (const b of B) {
    if (estTitre(b)) {
      E.push({ n: <Section no={ROMAIN[s++] || `${s}`} t={b.h.replace(/^\d+\. /, '')} />, suite: true, titre: 1 });
      if (b.but) E.push({ n: <p className="but-a4"><b>But :</b> <MathText as="span" src={b.but} /></p>, suite: true, but: true });
    } else if (estRepere(b)) {
      if (corrige && b.bilan)
        E.push({
          n: (
            <Boite type="bilan" t="Ce que l’on a trouvé">
              {b.pb && b.rep && <p><MathText as="span" src={b.pb} /> <MathText as="span" className="ans" src={b.rep} /></p>}
              <MathText src={b.bilan} />
            </Boite>
          )
        });
      E.push({ n: <h2>{b.r === 'ap' ? 'J’applique' : 'Ce que je retiens'}</h2>, suite: true, titre: 2 });
    } else if (estActivite(b)) E.push({ n: <Boite type="sit" t={b.act}>{b.l && <Texte s={b.l} />}</Boite> });
    else if (estSituation(b))
      E.push({
        n: (
          <Boite type="sit" t={b.t ? `Situation · ${b.t}` : 'Situation'}>
            <Texte s={b.s} />
            {b.f && <Figure html={htmlFigure(b.f)} />}
            {b.pb && <MathText className="pb" src={b.pb} />}
          </Boite>
        )
      });
    else if (estExemple(b)) E.push({ n: <Boite type="sit" t={`Exemple · ${b.ex}`}><Texte s={b.l} />{b.f && <Figure html={htmlFigure(b.f)} />}</Boite>, suite: true });
    else if (estAnimation(b)) continue;
    else if (estCours(b)) E.push(...encadre(b, corrige));
    else if (estQuestion(b) && b.q.kind === 'manip') E.push({ n: <Obtenue q={b.q} /> });
    else if (estQuestion(b) && papier(b.q)) E.push({ n: <QuestionA4 q={b.q} no={b.q.manip ? '' : `${++n}`} corrige={corrige} /> });
  }
  // un titre sans rien dessous n'est pas imprimé (ses questions se faisaient à l'écran)
  const garder = (e: ElementA4, i: number): boolean => {
    if (!e.titre) return true;
    const apres = E.slice(i + 1).find((z) => !z.but);
    return !!apres && !(apres.titre && apres.titre <= e.titre);
  };
  return E.filter((e, i) => (e.but ? garder(E[i - 1], i - 1) : garder(e, i)));
}

function grille(s: SourceA4, corrige: boolean): ElementA4[] {
  const G = croises(LEXIQUE[s.info.lexique], `fiche:${s.sid}`), c = 30;
  return [
    {
      n: (
        <svg className="mots" width={G.w * c + 2} height={G.h * c + 2} viewBox={`-1 -1 ${G.w * c + 2} ${G.h * c + 2}`}>
          {Object.keys(G.let).map((k) => {
            const [x, y] = k.split(',').map(Number);
            return (
              <g key={k}>
                <rect x={x * c} y={y * c} width={c} height={c} fill="#fff" stroke="#17201B" strokeWidth={1.2} />
                {G.num[k] && <text x={x * c + 3} y={y * c + 10} fontSize={9} fontWeight={700} fill="#17201B">{G.num[k]}</text>}
                {corrige && <text x={x * c + c / 2 + 2} y={y * c + 23} fontSize={17} fontWeight={700} textAnchor="middle" fill="#1F5FBF">{G.let[k]}</text>}
              </g>
            );
          })}
        </svg>
      )
    },
    {
      n: (
        <div className="defs">
          {[false, true].map((v) => (
            <div key={String(v)}>
              <h2>{v ? 'Verticalement' : 'Horizontalement'}</h2>
              {G.pl.filter((p) => p.v === v).map((p) => (
                <p key={p.k}><b>{p.n}.</b> {p.d}</p>
              ))}
            </div>
          ))}
        </div>
      )
    }
  ];
}

/** Document choisi, version élève (à compléter) ou corrigé. */
export function construire(s: SourceA4, cle: string, corrige: boolean): DocumentA4 {
  const { seq, info, filiere, sid } = s, g = `pdf:${sid}:${s.tirage}`;
  const base = { cle: cle + (corrige ? ':c' : ''), sous: info.titre };
  const k = Number(cle.match(/^\D+(\d+)/)?.[1] ?? 0), P = seq.parties[k];
  const nom = (t: string) => ({ titre: t, sous: t === info.titre ? undefined : info.titre });
  if (cle.startsWith('act')) return { ...base, ...nom(P.t), badge: 'ACT', numero: `${k + 1}`, onglet: `Activité ${k + 1}`, accent: COULEURS.act, E: blocs(blocsActivite(seq, k, g, filiere), corrige) };
  if (cle.startsWith('cours')) {
    const E: ElementA4[] = [];
    let avant = '';
    coursPartie(seq, k, filiere).forEach((z, si) => {
      E.push({ n: <h2>{`${ROMAIN[si] || si + 1}. ${z.h.replace(/^\d+\. /, '')}`}</h2>, suite: true });
      z.encadres.forEach((b) => {
        const u = situationEncadre(info.cle, k, si, b);
        if (u && u.s !== avant) E.push({ n: <Boite type="sit" t="Situation"><Texte s={u.s} />{u.f && <Figure html={u.f} />}</Boite> });
        if (u) avant = u.s;
        E.push(...encadre(b, corrige));
      });
    });
    const M = exempleCours(seq, k, filiere), sit = M.find(estSituation), Q = M.filter(estQuestion).filter((b) => papier(b.q));
    if (sit && Q.length) {
      E.push({ n: <Boite type="app" t="Exemple"><Texte s={sit.s} />{sit.f && <Figure html={htmlFigure(sit.f)} />}</Boite>, suite: true });
      Q.forEach((b, i) => E.push({ n: <QuestionA4 q={b.q} no={`${i + 1}`} corrige={corrige} /> }));
    }
    return { ...base, ...nom(P.t), badge: 'COURS', numero: seq.parties.length > 1 ? `${k + 1}` : undefined, onglet: `Cours ${k + 1}`, accent: COULEURS.cours, E };
  }
  if (cle.startsWith('ex')) {
    const lv = Number(cle.slice(-1)), Q = genererSerie(P.x, lv, `${g}:${k}:${lv}`, filiere).filter((q) => papier(q.question));
    const E: ElementA4[] = [], courtes = Q.filter((q) => !q.intro);
    let no = 1;
    if (courtes.length) {
      E.push({ n: <h2 className="exo">{`Exercice ${no++} · Questions courtes`}</h2>, suite: true });
      courtes.forEach((q, i) => E.push({ n: <QuestionA4 q={q.question} no={lettre(i)} lettre corrige={corrige} /> }));
    }
    let intro = '', i = 0;
    Q.filter((q) => q.intro).forEach((q) => {
      if (q.intro !== intro) {
        intro = q.intro!;
        i = 0;
        E.push({ n: <h2 className="exo">{`Exercice ${no++}`}</h2>, suite: true }, { n: <div className={q.introFig ? 'qr avec intro' : 'intro'}><Texte s={intro} />{q.introFig && <Figure html={q.introFig} />}</div>, suite: true });
      }
      E.push({ n: <QuestionA4 q={q.question} no={lettre(i++)} lettre corrige={corrige} /> });
    });
    return { ...base, ...nom(P.t), badge: 'EXOS', numero: seq.parties.length > 1 ? `${k + 1}` : undefined, onglet: 'Exercices', accent: COULEURS.exos, droite: `Niveau ${lv}`, E };
  }
  if (cle === 'pb') {
    const E: ElementA4[] = [];
    problemes(s).forEach((id, p) => {
      const z = avecGraine(`${g}:${id}`, () => EX[id].make()), Q = z.parts.filter(papier);
      if (!Q.length) return;
      E.push({ n: <Section no={`P${p + 1}`} t={EX[id].t} />, suite: true }, { n: <div className={z.fig ? 'qr avec intro' : 'intro'}><Texte s={z.intro} />{z.fig && <Figure html={z.fig} />}</div>, suite: true });
      Q.forEach((q, i) => E.push({ n: <QuestionA4 q={q} no={lettre(i)} lettre corrige={corrige} /> }));
    });
    return { ...base, ...nom('Problèmes'), badge: 'EXOS', onglet: 'Problèmes', accent: COULEURS.exos, E };
  }
  if (cle === 'fil') {
    const z = SEANCES[filiere]?.[sid] || SEANCES.commun![sid];
    return { ...base, ...nom(z.titre), badge: 'ACT', onglet: 'Approfondissement', accent: COULEURS.act, E: blocs(avecGraine(`${g}:fil`, z.blocs), corrige) };
  }
  if (cle === 'mots') return { ...base, ...nom('Mots croisés'), badge: 'MOTS', onglet: 'Vocabulaire', accent: COULEURS.jeux, E: grille(s, corrige) };
  const Q = cle === 'pre' ? genererControle(seq, g).map((z) => z.bloc.q) : genererBilan(seq, g, F, NIV, (x) => SEQX[x]?.ai).map((z) => z.question);
  const E = Q.filter(papier).map((q, i): ElementA4 => ({ n: <QuestionA4 q={q} no={`${i + 1}`} corrige={corrige} /> }));
  return cle === 'pre'
    ? { ...base, ...nom('Contrôle des prérequis'), badge: 'PRÉ', onglet: 'Prérequis', accent: COULEURS.pre, droite: '… / 20', E }
    : { ...base, ...nom('Bilan'), badge: 'BILAN', onglet: 'Bilan', accent: COULEURS.eval, droite: `… / ${E.length}`, E };
}
