import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { filiere } from '../../data/filieres';
import { LIBELLE_STATUT, statutSuivi } from '../../dm/devoirs';

export default function TableauBord() {
  const a = useApp();
  const { d } = useDonnees(async (s) => {
    const C = await s.classes();
    const D = await s.devoirs();
    const E = await Promise.all(C.map((c) => s.eleves(c.id)));
    const copies = await Promise.all(D.map((x) => s.copiesDevoir(x.id)));
    return { C, D, E, copies };
  });
  if (!d) return <p>Chargement…</p>;
  const now = new Date().toISOString();
  return (
    <div>
      <h1 className="text-3xl font-black">Bonjour {a.profil?.prenom}</h1>
      <p className="text-slate-700">Espace professeur : classes, activation des chapitres, devoirs maison et suivi.</p>
      <h2 className="mt-5 mb-2 text-xl font-black">Mes classes</h2>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {d.C.filter((c) => !c.archivee).map((c, i) => {
          const f = filiere(c.filiere);
          return (
            <div key={c.id} className="carte" data-testid="carte-classe">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-black">{c.nom}</h3>
                  <p className="text-sm text-slate-600">
                    {c.niveau === '2de' ? 'Seconde' : c.niveau === '1re' ? 'Première' : 'Terminale'} · {f.ic} {f.nom}
                  </p>
                </div>
                <span className="rounded-md bg-indigo-50 px-2 py-1 font-mono font-bold text-indigo-800">{c.code}</span>
              </div>
              <p className="mt-2 font-bold">
                {d.E[i].length} élève{d.E[i].length > 1 ? 's' : ''}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link className="btn petit" to={`/prof/suivi/${c.id}`}>
                  Suivi
                </Link>
                <Link className="btn sec petit" to={`/prof/classes/${c.id}`}>
                  Gérer
                </Link>
              </div>
            </div>
          );
        })}
        <Link to="/prof/classes" className="carte grid place-items-center border-2 border-dashed border-indigo-200 font-black text-indigo-700 no-underline">
          + Créer une classe
        </Link>
      </div>
      <h2 className="mt-6 mb-2 text-xl font-black">Devoirs maison</h2>
      <div className="grid gap-2">
        {d.D.map((x, i) => {
          const nb = d.C.filter((c) => x.classes.includes(c.id)).reduce((s, c) => s + (d.E[d.C.indexOf(c)]?.length || 0), 0);
          const rendus = d.copies[i].filter((c) => statutSuivi(x, c, now) === 'rendu').length;
          return (
            <Link key={x.id} to={`/prof/dm/${x.id}`} className="carte flex flex-wrap items-center justify-between gap-2 no-underline">
              <span>
                <b className="text-indigo-900">{x.titre}</b>
                <span className="block text-sm text-slate-600">{d.C.filter((c) => x.classes.includes(c.id)).map((c) => c.nom).join(', ')}</span>
              </span>
              <span className="font-bold">
                {rendus} / {nb} {LIBELLE_STATUT.rendu.toLowerCase()}s
              </span>
            </Link>
          );
        })}
        <Link to="/prof/dm/nouveau" className="btn self-start">
          + Nouveau DM
        </Link>
      </div>
    </div>
  );
}
