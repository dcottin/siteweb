import { Link } from 'react-router-dom';
import { CATALOGUE, NIVEAUX } from '../../content/index';
import { useApp } from '../../app/contexte';
import { filiere } from '../../data/filieres';

/** Aperçu professeur : toutes les étapes ouvertes, rien n'est enregistré ; filière choisie en haut de l'écran. */
export default function Apercu() {
  const a = useApp();
  return (
    <div className="colonne">
      <h1 className="text-2xl font-black">Aperçu élève</h1>
      <p className="text-slate-700">
        Tout est ouvert et rien n&apos;est enregistré. Filière de l&apos;aperçu : <b>{filiere(a.filiere).nom}</b> (à changer en haut de l&apos;écran).
      </p>
      <div className="mt-3 grid gap-3">
        {CATALOGUE.map((s) => (
          <Link key={s.id} to={`/sequence/${s.id}`} className="carte block no-underline">
            <span className="text-sm font-bold text-indigo-700">{NIVEAUX.find((n) => n.id === s.niveau)?.nom}</span>
            <h2 className="text-lg font-black">
              {s.ic} {s.titre}
            </h2>
            <p className="text-[15px] text-slate-700">{s.resume}</p>
          </Link>
        ))}
        <Link to="/exerciseur" className="carte block font-black no-underline">
          🎯 Exerciseur
        </Link>
      </div>
    </div>
  );
}
