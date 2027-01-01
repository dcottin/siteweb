import { Link } from 'react-router-dom';
import { CATALOGUE, CATALOGUE_BREVET, NIVEAUX } from '../../content/index';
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
      {[...NIVEAUX.map((n) => ({ t: n.nom, S: CATALOGUE.filter((s) => s.niveau === n.id) })), { t: 'Automatismes du brevet', S: CATALOGUE_BREVET }].map((g) => (
        <details key={g.t} className="volet" open={['Seconde', 'Première', 'Terminale'].includes(g.t)}>
          <summary>{g.t}</summary>
          <div className="liste">
            {g.S.map((s) => (
              <Link key={s.id} to={`/sequence/${s.id}`} className="ligne">
                <span className="picto" aria-hidden="true">
                  {s.ic}
                </span>
                <span>
                  {s.titre}
                  <span className="detail">{s.brevet ? s.resume : s.parties.join(', ')}</span>
                </span>
              </Link>
            ))}
          </div>
        </details>
      ))}
      <div className="liste mt-3">
        <Link to="/exerciseur" className="ligne">
          Exerciseur
        </Link>
      </div>
    </div>
  );
}
