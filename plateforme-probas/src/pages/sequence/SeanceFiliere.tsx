import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { SEANCES } from '../../content/filieres/index';
import { avecGraine } from '../../engine/random';
import { estActif } from '../../engine/blocks';
import { filiere } from '../../data/filieres';
import { cleProgression, type ProgFiliere } from '../../services/progression';
import Flux from '../../components/Flux';
import { Fin } from '../../components/Mascotte';

/** Séance d'approfondissement contextualisée : choisie automatiquement selon la filière de la classe. */
function Seance({ c }: { c: CtxSequence }) {
  const a = useApp();
  const s = SEANCES[a.filiere]?.[c.info.niveau] || SEANCES.commun![c.info.niveau];
  const cle = cleProgression.filiere(c.sid);
  const [graine, setGraine] = useState(() => `fil:${a.profil?.id}:${c.sid}:${Date.now()}`);
  const blocs = useMemo(() => avecGraine(graine, s.blocs), [graine, s]);
  const total = blocs.filter(estActif).length;
  const [pos, setPos] = useState(0);
  const [justes, setJustes] = useState(0);
  return (
    <>
      <p className="sous-titre">{s.titre}</p>
      <Flux
        key={graine}
        blocs={blocs}
        graine={graine}
        pos={pos}
        onAvance={(p, j) => {
          setPos(p);
          const jj = justes + (j ? 1 : 0);
          setJustes(jj);
          if (p >= total) a.sauver(cle, { fini: true, justes: jj, total } satisfies ProgFiliere);
        }}
        fin={
          <div className="carte">
            <Fin reussi>
              <p className="text-xl font-black">Séance terminée !</p>
            </Fin>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link className="btn" to={`/sequence/${c.sid}/problemes`}>
                Faire le problème de ma filière
              </Link>
              <button
                type="button"
                className="btn sec"
                onClick={() => {
                  setGraine(`fil:${a.profil?.id}:${c.sid}:${Date.now()}`);
                  setPos(0);
                  setJustes(0);
                }}
              >
                Recommencer avec d&apos;autres valeurs
              </button>
            </div>
          </div>
        }
      />
    </>
  );
}

export default function SeanceFiliere() {
  return <EcranSequence etape="filiere" titre="Séance d'approfondissement">{(c) => <Seance c={c} />}</EcranSequence>;
}
