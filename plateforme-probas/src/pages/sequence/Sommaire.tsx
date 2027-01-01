import { Link, Navigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { Avancement, PlanSequence, styleNiveau, useSequence, type EtapePlan } from './commun';
import { nomNiveauLong } from '../../content/index';
import { Bulle, Picto } from '../../components/Mascotte';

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
  const suite = a.apercu ? undefined : c.plan.find((e) => e.ouvert && e.suivi && !e.fait);
  return (
    <div style={styleNiveau(c.info.niveau)}>
      <PlanSequence c={c} />
      <div className="ouverture">
        <span className="picto" aria-hidden="true">
          {c.info.ic}
        </span>
        <div>
          <h1>{c.info.titre}</h1>
          <p>{c.info.brevet ? 'Automatismes du brevet' : nomNiveauLong(c.info.niveau)}</p>
        </div>
      </div>
      <div className="suite">
        {!a.apercu && <Avancement faites={c.plan.filter((e) => e.suivi && e.fait).length} total={c.plan.filter((e) => e.suivi).length} />}
        {suite && (
          <Link to={suite.to} className="btn grand">
            <small>Étape suivante</small>
            {suite.t}
          </Link>
        )}
      </div>
      {!c.controleReussi && (
        <Bulle>
          Revoir les rappels, puis passer le contrôle des prérequis. La suite s&apos;ouvre avec <b className="nw">plus de 15 sur 20</b>.
        </Bulle>
      )}
      <div className="table-matieres">
        {blocs.map((b) => {
          const E = b.ids.map((id) => c.etape(id)).filter((e): e is EtapePlan => !!e);
          if (!E.length) return null;
          return (
            <section key={b.t}>
              <h2 className={b.n ? 'avec-num' : ''}>
                {b.n && <span className="pastille-num" aria-hidden="true">{b.n}</span>}
                <span>
                  {b.n && !c.info.brevet && <span className="num">Partie {b.n}</span>}
                  {b.t}
                </span>
              </h2>
              <ul>
                {E.map((e) => (
                  <li key={e.id}>
                    {e.ouvert ? (
                      <Link to={e.to} className={e === suite ? 'encours' : ''}>
                        <Picto id={e.id} />
                        <span className="nom-etape">{e.t}</span>
                        {e.fait ? <span className="etat">fait</span> : <span className="chevron" aria-hidden="true">›</span>}
                      </Link>
                    ) : (
                      <span className="ferme">
                        <Picto id={e.id} />
                        <span className="nom-etape">{e.t}</span>
                        <span className="cadenas" role="img" aria-label="fermé">
                          🔒
                        </span>
                      </span>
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
