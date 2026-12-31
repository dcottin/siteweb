import { Link, Navigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { PlanSequence, useSequence, type EtapePlan } from './commun';
import { NIVEAUX } from '../../content/index';

/** Table des matières de la séquence : une ligne par partie, ses étapes à côté. */
export default function Sommaire() {
  const c = useSequence();
  const a = useApp();
  if (!c) return <Navigate to="/" replace />;
  if (!a.ouvert(`seq:${c.sid}`)) return <Navigate to="/" replace />;
  const blocs: { n?: number; t: string; ids: string[] }[] = [
    { t: 'Pour commencer', ids: ['rappels', 'controle'] },
    ...c.seq.parties.map((p, k) => ({ n: k + 1, t: p.t, ids: [`act${k}`, `cours${k}`, `ex${k}`] })),
    { t: 'Pour finir', ids: ['simulation', 'problemes', 'filiere', 'jeux', 'bilan', 'fiche', 'exerciseur'] }
  ];
  return (
    <div>
      <PlanSequence c={c} />
      <div className="ouverture">
        <p>{NIVEAUX.find((n) => n.id === c.info.niveau)?.nom} bac pro</p>
        <h1>{c.info.titre}</h1>
      </div>
      {!c.controleReussi && (
        <p className="mb-2 text-lg">
          Revoir les rappels, puis passer le contrôle des prérequis. La suite s&apos;ouvre avec <b>plus de 15 sur 20</b>.
        </p>
      )}
      <div className="table-matieres">
        {blocs.map((b) => {
          const E = b.ids.map((id) => c.etape(id)).filter((e): e is EtapePlan => !!e);
          if (!E.length) return null;
          return (
            <section key={b.t}>
              <h2>
                {b.n && <span className="num">Partie {b.n}</span>}
                {b.t}
              </h2>
              <ul>
                {E.map((e) => (
                  <li key={e.id}>
                    {e.ouvert ? (
                      <Link to={e.to}>
                        {e.t}
                        {e.fait && <span className="etat">fait</span>}
                      </Link>
                    ) : (
                      <span className="ferme">{e.t}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
