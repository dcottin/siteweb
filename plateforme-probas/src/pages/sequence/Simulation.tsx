import { lazy, Suspense, useState } from 'react';
import { EcranSequence } from './commun';
import Simulateur from '../../components/Simulateur';
import Chargement from '../../components/Chargement';
import { FEUILLE_SIMULATION } from '../../tableur/modeles';

const Tableur = lazy(() => import('../../tableur/Tableur'));

export default function Simulation() {
  const [tab, setTab] = useState(false);
  return (
    <EcranSequence etape="simulation" titre="Simuler une expérience aléatoire" sous="Observer la stabilisation de la fréquence, puis la fluctuation d'un échantillon à l'autre.">
      {() => (
        <div className="grid gap-4">
          <div className="carte colonne">
            <Simulateur />
          </div>
          <div className="carte">
            <h2 className="font-black">Simuler avec le tableur</h2>
            <p>La colonne B simule 100 lancers d&apos;un dé avec ALEA.ENTRE.BORNES ; la cellule E2 calcule la fréquence du 6. Appuyer sur F9 (ou « Recalculer ») pour un nouvel échantillon.</p>
            {tab ? (
              <Suspense fallback={<Chargement texte="Chargement du tableur…" />}>
                <Tableur initial={FEUILLE_SIMULATION} hauteur={420} />
              </Suspense>
            ) : (
              <button type="button" className="btn mt-2" onClick={() => setTab(true)}>
                Ouvrir le tableur
              </button>
            )}
          </div>
        </div>
      )}
    </EcranSequence>
  );
}
