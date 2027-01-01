/** Tableur d'une question : les données sont déjà dans la feuille, le moteur n'est chargé qu'à ce moment. */
import { lazy, Suspense, useState } from 'react';
import type { Question } from '../engine/questions';

const Tableur = lazy(() => import('../tableur/Tableur'));
type Feuille = NonNullable<Question['feuille']>;

export default function TableurQuestion({ feuille, ferme = false }: { feuille: Feuille; ferme?: boolean }) {
  const [ouvert, setOuvert] = useState(!ferme);
  return ouvert ? (
    <div className="my-3" data-testid="tableur-question">
      <Suspense fallback={<p className="text-slate-600">Chargement du tableur…</p>}>
        <Tableur initial={feuille} hauteur={340} compact />
      </Suspense>
    </div>
  ) : (
    <button type="button" className="btn sec mt-2" onClick={() => setOuvert(true)}>
      Ouvrir les données dans le tableur
    </button>
  );
}

/** Ce que contient chaque colonne (rappel affiché à gauche, à côté du tableur). */
export function colonnesDe(feuille: Feuille): string[] {
  return (feuille[0] || []).flatMap((t, c) => {
    const nb = feuille.slice(1).filter((l) => l[c] !== undefined && l[c] !== '').length;
    return typeof t === 'string' && t && nb > 1 ? [`Colonne ${String.fromCharCode(65 + c)} : ${t}`] : [];
  });
}
