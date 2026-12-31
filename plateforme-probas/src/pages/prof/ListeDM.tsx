import { Link } from 'react-router-dom';
import { useDonnees, dateFr } from './donnees';

export default function ListeDM() {
  const { d } = useDonnees(async (s) => ({ D: await s.devoirs(), C: await s.classes() }));
  if (!d) return <p>Chargement…</p>;
  return (
    <div className="colonne">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black">Devoirs maison</h1>
        <Link to="/prof/dm/nouveau" className="btn">
          Créer un devoir maison
        </Link>
      </div>
      <div className="liste mt-3">
        {d.D.map((x) => (
          <div key={x.id} className="ligne" data-testid="dm-prof">
            <span>
              <Link to={`/prof/dm/${x.id}`} className="font-black">
                {x.titre}
              </Link>
              <span className="block text-sm text-slate-600">
                {d.C.filter((c) => x.classes.includes(c.id)).map((c) => c.nom).join(', ')}, du {dateFr(x.ouverture)} au {dateFr(x.limite)}. {x.items.length} exercices{x.individualise ? ', sujets individualisés' : ''}.
              </span>
            </span>
            <span className="flex gap-2">
              <Link to={`/prof/dm/${x.id}`} className="btn petit">
                Suivi
              </Link>
              <Link to={`/prof/dm/${x.id}/modifier`} className="btn sec petit">
                Modifier
              </Link>
            </span>
          </div>
        ))}
        {!d.D.length && <p className="carte">Aucun devoir pour le moment.</p>}
      </div>
    </div>
  );
}
