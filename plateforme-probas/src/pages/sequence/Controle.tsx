import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { genererControle, pointsControle, prerequisAcquis } from '../../engine/sequence';
import { cleProgression, type ProgControle } from '../../services/progression';
import QuestionView from '../../components/QuestionView';
import { nf } from '../../engine/format';
import { Fin } from '../../components/Mascotte';

function Passation({ c, onFin }: { c: CtxSequence; onFin: (note: number, cles: string[]) => void }) {
  const a = useApp();
  const prec = a.prog<ProgControle>(cleProgression.controle(c.sid));
  const graine = useMemo(() => `controle:${c.sid}:${Date.now()}`, [c.sid]);
  const Q = useMemo(() => genererControle(c.seq, graine, prec?.dernieres || []), [c.seq, graine, prec?.dernieres]);
  const [i, setI] = useState(0);
  const [pts, setPts] = useState<number[]>([]);
  const q = Q[i];
  return (
    <div>
      <progress className="avance" max={Q.length} value={i} aria-label={`Question ${i + 1} sur ${Q.length}`} />
      <QuestionView
        key={i}
        q={q.bloc.q}
        essais={1}
        numero={`Question ${i + 1} sur ${Q.length} (2 points, un seul essai)`}
        onSuivant={(r) => {
          const P = [...pts, pointsControle(r.part, r.ok)];
          setPts(P);
          if (i + 1 < Q.length) setI(i + 1);
          else onFin(Math.min(20, P.reduce((s, x) => s + x, 0)), Q.map((x) => `${x.t}-${x.k}`));
        }}
        labelSuivant={i + 1 < Q.length ? 'Question suivante' : 'Voir ma note'}
      />
    </div>
  );
}

export default function Controle() {
  const a = useApp();
  const [etat, setEtat] = useState<'accueil' | 'passe' | 'fini'>('accueil');
  const [note, setNote] = useState(0);
  return (
    <EcranSequence etape="controle" titre="Contrôle des prérequis" sous="10 questions notées sur 20. Plus de 15 sur 20 ouvre la suite de la séquence.">
      {(c) => {
        const cle = cleProgression.controle(c.sid);
        const prec = a.prog<ProgControle>(cle);
        if (etat === 'passe')
          return (
            <Passation
              c={c}
              onFin={(n, cles) => {
                setNote(n);
                setEtat('fini');
                a.sauver(cle, { notes: [...(prec?.notes || []), n], meilleure: Math.max(n, prec?.meilleure ?? 0), dernieres: cles } satisfies ProgControle);
              }}
            />
          );
        const reussi = etat === 'fini' && prerequisAcquis(note, c.seq);
        return (
          <div className="colonne">
            {etat === 'fini' ? (
              <Fin reussi={reussi}>
                <p className="text-3xl font-black" data-testid="note-controle">
                  {nf(note)} / 20
                </p>
                <p className="mt-2 font-bold">{reussi ? 'Bravo, la séquence est ouverte.' : 'Il faut plus de 15 sur 20 : revoir les rappels, puis recommencer. Les questions changent à chaque essai.'}</p>
              </Fin>
            ) : (
              <p>
                {prec ? (
                  <>
                    Meilleure note : <b>{nf(prec.meilleure)} / 20</b>.
                  </>
                ) : (
                  'Le contrôle porte sur les rappels de la séquence.'
                )}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {reussi || (prec && prerequisAcquis(prec.meilleure, c.seq)) ? (
                <Link className="btn ok" to={`/sequence/${c.sid}/activite/0`}>
                  Commencer l&apos;activité 1
                </Link>
              ) : null}
              <button type="button" className={`btn ${reussi ? 'sec' : ''}`} onClick={() => setEtat('passe')}>
                {etat === 'fini' || prec ? 'Refaire le contrôle' : 'Commencer le contrôle'}
              </button>
              <Link className="btn sec" to={`/sequence/${c.sid}/rappels`}>
                Revoir les rappels
              </Link>
            </div>
          </div>
        );
      }}
    </EcranSequence>
  );
}
