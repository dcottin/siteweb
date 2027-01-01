import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { genererSerie, niveauValide, SEUIL_EX } from '../../engine/series';
import { SEQX } from '../../engine/registre';
import { cleProgression, type ProgSerie } from '../../services/progression';
import QuestionView from '../../components/QuestionView';
import { Etoile, Fin } from '../../components/Mascotte';

function Niveaux({ c, k }: { c: CtxSequence; k: number }) {
  const a = useApp();
  return (
    <>
    <div className="niveaux">
      {[1, 2, 3].map((lv) => {
        const p = a.prog<ProgSerie>(cleProgression.serie(c.sid, k, lv));
        return (
          <Link key={lv} to={`/sequence/${c.sid}/exercices/${k}/${lv}`} className="niveau" data-niveau={lv}>
            <span className="etoiles">
              {Array.from({ length: lv }, (_, j) => (
                <Etoile key={j} pleine={!!p?.valide} />
              ))}
            </span>
            <span>Niveau {lv}</span>
            {p?.valide && <span className="text-base text-green-700">validé</span>}
          </Link>
        );
      })}
    </div>
    {a.apercu && (
      <p className="mt-5 text-center">
        <Link className="btn sec" to={`/prof/dm/nouveau?sequence=${c.sid}&partie=${k}`}>
          Donner ces exercices en DM
        </Link>
      </p>
    )}
    </>
  );
}

function Serie({ c, k, lv }: { c: CtxSequence; k: number; lv: number }) {
  const a = useApp();
  const nav = useNavigate();
  const x = c.seq.parties[k].x;
  const cle = cleProgression.serie(c.sid, k, lv);
  const prec = a.prog<ProgSerie>(cle);
  // une série interrompue reprend à la même question, avec les mêmes valeurs
  const reprise = useMemo(() => (prec && prec.idx < genererSerie(x, lv, prec.graine, a.filiere).length ? prec : undefined), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [graine, setGraine] = useState(() => reprise?.graine || `serie:${a.profil?.id}:${x}:${lv}:${Date.now()}`);
  const Q = useMemo(() => genererSerie(x, lv, graine, a.filiere), [x, lv, graine, a.filiere]);
  const [premiers, setPremiers] = useState<boolean[]>(() => (reprise ? reprise.premiers.slice(0, reprise.idx) : []));
  const i = premiers.length;
  const fin = i >= Q.length;
  const acquis = SEQX[x]?.ac || [];
  const enregistrer = (P: boolean[]) => {
    const taux = P.filter(Boolean).length / Q.length;
    const finie = P.length >= Q.length;
    a.sauver(cle, {
      graine,
      idx: P.length,
      premiers: P,
      valide: !!prec?.valide || (finie && niveauValide(P.filter(Boolean).length, Q.length)),
      meilleur: Math.max(prec?.meilleur || 0, finie ? taux : 0),
      essais: (prec?.essais || 0) + (finie ? 1 : 0)
    } satisfies ProgSerie);
  };
  if (fin) {
    const justes = premiers.filter(Boolean).length;
    const ok = niveauValide(justes, Q.length);
    const parAcquis = acquis.map((t, ac) => {
      const L = Q.map((q, j) => ({ q, j })).filter(({ q }) => q.item.ac === ac);
      return { t, n: L.length, j: L.filter(({ j }) => premiers[j]).length };
    });
    return (
      <div className="colonne" data-testid="fin-serie">
        <Fin reussi={ok}>
        <p className="text-2xl font-black">
          {justes} réponses justes du premier coup sur {Q.length}
        </p>
        <p className={`mt-1 font-bold ${ok ? 'text-green-700' : 'text-amber-700'}`}>{ok ? `Niveau ${lv} validé !` : `Il faut ${Math.round(SEUIL_EX * 100)} % de réponses justes du premier coup pour valider le niveau.`}</p>
        </Fin>
        <h3 className="mt-3 font-black">Bilan par acquis</h3>
        <ul className="mt-1 grid gap-1">
          {parAcquis
            .filter((p) => p.n)
            .map((p) => (
              <li key={p.t} className="flex justify-between gap-2 rounded-lg bg-slate-50 px-3 py-1.5">
                <span>{p.t}</span>
                <b className={p.j / p.n >= SEUIL_EX ? 'text-green-700' : 'text-amber-700'}>
                  {p.j} / {p.n}
                </b>
              </li>
            ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {ok && lv < 3 && (
            <Link className="btn ok" to={`/sequence/${c.sid}/exercices/${k}/${lv + 1}`}>
              Niveau {lv + 1}
            </Link>
          )}
          <button
            type="button"
            className="btn sec"
            onClick={() => {
              setGraine(`serie:${a.profil?.id}:${x}:${lv}:${Date.now()}`);
              setPremiers([]);
            }}
          >
            Recommencer avec de nouvelles valeurs
          </button>
          <button type="button" className="btn sec" onClick={() => nav(`/sequence/${c.sid}/exercices/${k}`)}>
            Choisir un niveau
          </button>
        </div>
      </div>
    );
  }
  const q = Q[i];
  return (
    <div>
      <progress className="avance" max={Q.length} value={i} aria-label={`Question ${i + 1} sur ${Q.length}`} />
      <QuestionView
        key={`${graine}:${i}`}
        q={q.question}
        aides={q.aides}
        intro={q.intro}
        introFig={q.introFig}
        precedentes={q.precedentes}
        numero={q.item.t === 'mi' ? `Question ${i + 1} sur ${Q.length} (exercice, ${q.item.k + 1} sur ${q.item.n})` : `Question ${i + 1} sur ${Q.length}`}
        onFini={(r) => {
          a.tenter({ competence: `${x}:${q.item.ac}`, ok: r.ok, premier: r.premier, lv, origine: 'serie' }, `ex:${c.sid}:${k}`);
        }}
        onSuivant={(r) => {
          const P = [...premiers, r.premier];
          setPremiers(P);
          enregistrer(P);
          window.scrollTo({ top: 0 });
        }}
        labelSuivant={i + 1 < Q.length ? 'Question suivante' : 'Voir le bilan'}
      />
    </div>
  );
}

export default function Exercices() {
  const { k: ks = '0', lv: lvs } = useParams();
  const k = Number(ks);
  const lv = lvs ? Number(lvs) : null;
  return (
    <EcranSequence etape={`ex${k}`} titre={lv ? `Exercices ${k + 1}, niveau ${lv}` : `Exercices ${k + 1}`} sous={(c) => c.seq.parties[k]?.t}>
      {(c) => (
        <>
          {lv && [1, 2, 3].includes(lv) ? <Serie key={`${k}-${lv}`} c={c} k={k} lv={lv} /> : <Niveaux c={c} k={k} />}
        </>
      )}
    </EcranSequence>
  );
}
