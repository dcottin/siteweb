import Tableur from '../tableur/Tableur';
import { useApp } from '../app/contexte';
import { AIDE_FONCTIONS } from '../tableur/moteur';

/** Feuille libre : le tableur seul, enregistré dans le navigateur. */
export default function FeuilleLibre() {
  const a = useApp();
  return (
    <div>
      <h1 className="mb-2 text-2xl font-black">Tableur · feuille libre</h1>
      <Tableur stockage={`plateforme-probas:feuille:${a.profil?.id || 'invite'}`} hauteur={560} />
      <details className="carte mt-3">
        <summary className="cursor-pointer font-black">Fonctions disponibles (en français)</summary>
        <ul className="mt-2 grid gap-1 text-[15px] sm:grid-cols-2">
          {AIDE_FONCTIONS.map((f) => (
            <li key={f.nom}>
              <b className="font-mono">{f.syntaxe}</b> · {f.role}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-slate-600">Raccourcis : Entrée, Tab, flèches, F2 (modifier), F9 (nouveau tirage), Suppr, Ctrl+Z, Ctrl+Y, Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D (recopier vers le bas). Glisser la poignée bleue pour recopier une formule ; le signe $ bloque une référence.</p>
      </details>
    </div>
  );
}
