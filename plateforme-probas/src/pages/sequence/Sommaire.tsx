import { Link, Navigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { PlanSequence, useSequence } from './commun';
import { filiere } from '../../data/filieres';

export default function Sommaire() {
  const c = useSequence();
  const a = useApp();
  if (!c) return <Navigate to="/" replace />;
  if (!a.ouvert(`seq:${c.sid}`)) return <Navigate to="/" replace />;
  const f = filiere(a.filiere);
  const blocs: { t: string; ids: string[] }[] = [
    { t: 'Pour commencer', ids: ['rappels', 'controle'] },
    ...c.seq.parties.map((p, k) => ({ t: `Partie ${k + 1} · ${p.t}`, ids: [`act${k}`, `cours${k}`, `ex${k}`] })),
    { t: 'Pour aller plus loin', ids: ['simulation', 'problemes', 'filiere', 'jeux', 'bilan', 'fiche', 'exerciseur'] }
  ];
  return (
    <div>
      <PlanSequence c={c} />
      <div className="mt-3 mb-4">
        <p className="text-sm font-extrabold tracking-wide text-indigo-700 uppercase">
          {c.info.niveau === '2de' ? 'Seconde' : c.info.niveau === '1re' ? 'Première' : 'Terminale'} · {f.ic} {f.nom}
        </p>
        <h1 className="text-3xl font-black">
          {c.info.ic} {c.info.titre}
        </h1>
        <p className="text-slate-700">{c.info.resume}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {blocs.map((b) => {
          const E = b.ids.map((id) => c.etape(id)).filter((e): e is NonNullable<typeof e> => !!e);
          if (!E.length) return null;
          return (
            <section key={b.t} className="carte">
              <h2 className="mb-2 font-black">{b.t}</h2>
              <ul className="grid gap-2">
                {E.map((e) => (
                  <li key={e.id}>
                    {e.ouvert ? (
                      <Link to={e.to} className="flex items-center justify-between rounded-xl border-2 border-indigo-100 px-3 py-2 font-bold no-underline hover:border-indigo-400">
                        <span>{e.t}</span>
                        <span className={e.fait ? 'text-green-700' : 'text-indigo-500'}>{e.fait ? '✓ fait' : '→'}</span>
                      </Link>
                    ) : (
                      <span className="flex items-center justify-between rounded-xl border-2 border-dashed border-slate-200 px-3 py-2 font-bold text-slate-400">
                        <span>{e.t}</span>
                        <span>🔒</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      {!c.controleReussi && <p className="mt-4 font-bold text-indigo-800">Revoir les rappels, puis réussir le contrôle des prérequis (plus de 15 sur 20) pour ouvrir la suite.</p>}
    </div>
  );
}
