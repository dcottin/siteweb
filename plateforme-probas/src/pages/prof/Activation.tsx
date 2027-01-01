import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { CATALOGUE, CATALOGUE_BREVET, NIVEAUX, defSequence, infoSequence, sequencesDe, type Niveau } from '../../content/index';
import { clesSequence, cleOuverte, type Activations } from '../../services/activation';

/**
 * Matrice Classes × Séquences / Parties / Activités / Cours / Exercices / Exerciseur : un clic ouvre ou ferme.
 * Par défaut, seules les classes du niveau affiché ont une colonne : le tableau tient sur un téléphone.
 */
export default function Activation() {
  const a = useApp();
  const { d, recharger } = useDonnees(async (s) => {
    const C = (await s.classes()).filter((c) => !c.archivee);
    const A = await Promise.all(C.map((c) => s.activations(c.id)));
    return { C, A };
  });
  const [choisi, setSid] = useState<string | null>(null);
  const [occupe, setOccupe] = useState(false);
  const [toutes, setToutes] = useState(false);
  const niveaux = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const e = niveaux.current, b = e?.querySelector<HTMLElement>('.actif');
    if (e && b) e.scrollLeft = b.offsetLeft - e.offsetLeft - (e.clientWidth - b.offsetWidth) / 2;
  }, [choisi, d]);
  if (!d) return <p>Chargement…</p>;
  const sid = choisi || sequencesDe(d.C[0]?.niveau || '2de')[0].id;
  const seq = defSequence(sid)!;
  const info = infoSequence(sid)!;
  const onglet: Niveau | 'brevet' = info.brevet ? 'brevet' : info.niveau;
  const ouvertes = (A: Activations, L: typeof CATALOGUE) => L.filter((s) => A[`seq:${s.id}`]).length;
  const nomP = info.brevet ? 'Automatisme' : 'Partie';
  const lignes: { cle: string; t: string; groupe: string; titre?: string }[] = [
    { cle: `seq:${sid}`, t: 'Séquence', groupe: '' },
    ...seq.parties.flatMap((p, k) => [
      { cle: `partie:${sid}:${k}`, t: 'Partie', groupe: `${nomP} ${k + 1}`, titre: p.t },
      { cle: `act:${sid}:${k}`, t: 'Activité', groupe: `${nomP} ${k + 1}` },
      { cle: `cours:${sid}:${k}`, t: 'Cours', groupe: `${nomP} ${k + 1}` },
      { cle: `ex:${sid}:${k}`, t: 'Exercices', groupe: `${nomP} ${k + 1}` }
    ]),
    { cle: `exo:${sid}`, t: 'Exerciseur', groupe: '' }
  ];
  const liste = onglet === 'brevet' ? CATALOGUE_BREVET : sequencesDe(onglet);
  const duNiveau = d.C.filter((c) => c.niveau === (onglet === 'brevet' ? '3e' : onglet));
  const visibles = d.C.map((cl, i) => ({ cl, A: d.A[i] })).filter(({ cl }) => toutes || !duNiveau.length || duNiveau.includes(cl));
  const basculer = async (classeId: string, cles: string[], actif: boolean) => {
    setOccupe(true);
    try {
      await a.service!.definirActivations(classeId, cles, actif);
      recharger();
    } catch (e) {
      a.setErreur((e as Error).message);
    } finally {
      setOccupe(false);
    }
  };
  return (
    <div>
      <h1 className="text-2xl font-black">Activation des chapitres</h1>
      <p className="text-slate-700">Ce qui est fermé est invisible pour les élèves de la classe et refusé par la base de données. Une case grisée dépend d&apos;une case parente fermée.</p>
      <div className="plan mt-3" aria-label="Niveau" ref={niveaux}>
        {NIVEAUX.map((n) => (
          <button key={n.id} type="button" onClick={() => setSid(sequencesDe(n.id)[0].id)} className={onglet === n.id ? 'actif' : ''}>
            {n.nom}
          </button>
        ))}
        <button type="button" onClick={() => setSid(CATALOGUE_BREVET[0].id)} className={onglet === 'brevet' ? 'actif' : ''}>
          Brevet
        </button>
      </div>
      {duNiveau.length > 0 && duNiveau.length < d.C.length && (
        <label className="mt-3 flex items-center gap-2 text-[15px] font-semibold">
          <input type="checkbox" className="h-5 w-5" checked={toutes} onChange={(e) => setToutes(e.target.checked)} />
          Afficher aussi les classes des autres niveaux
        </label>
      )}
      <div className="matrice mt-4">
        <table data-testid="matrice-chapitres">
          <thead>
            <tr>
              <th>Chapitre</th>
              {visibles.map(({ cl, A }) => (
                <th key={cl.id}>
                  {cl.nom}
                  <small>{ouvertes(A, liste)}&nbsp;ouverts</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {liste.map((s) => (
              <tr key={s.id} className={s.id === sid ? 'choisi' : ''}>
                <th>
                  <button type="button" onClick={() => setSid(s.id)} aria-current={s.id === sid}>
                    <span aria-hidden="true">{s.ic}</span>
                    <span>{s.titre}</span>
                  </button>
                </th>
                {visibles.map(({ cl, A }) => {
                  const actif = !!A[`seq:${s.id}`];
                  return (
                    <td key={cl.id}>
                      <Interrupteur
                        actif={actif}
                        effectif={actif}
                        occupe={occupe}
                        label={`${cl.nom} · ${s.titre}`}
                        onClick={() => {
                          // première ouverture : toutes les étapes du chapitre ; ensuite, les réglages fins sont gardés
                          const neuf = !actif && !clesSequence(s.id).some((k) => k !== `seq:${s.id}` && A[k]);
                          basculer(cl.id, neuf ? clesSequence(s.id) : [`seq:${s.id}`], !actif);
                        }}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-6 text-lg font-black">Détail : {info.titre}</h2>
      <div className="matrice mt-4">
        <table data-testid="matrice">
          <thead>
            <tr>
              <th>Étape</th>
              {visibles.map(({ cl }) => (
                <th key={cl.id}>{cl.nom}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lignes.map((c) => (
              <tr key={c.cle} className={c.titre ? 'groupe' : ''}>
                <th className={c.groupe && !c.titre ? 'pl' : ''}>
                  {c.titre ? (
                    <>
                      {c.groupe}
                      <small>{c.titre}</small>
                    </>
                  ) : (
                    c.t
                  )}
                </th>
                {visibles.map(({ cl, A }) => (
                  <td key={cl.id}>
                    <Interrupteur actif={!!A[c.cle]} effectif={cleOuverte(A, c.cle)} occupe={occupe} label={`${cl.nom} · ${c.groupe} ${c.t}`} onClick={() => basculer(cl.id, [c.cle], !A[c.cle])} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th>Tout le chapitre</th>
              {visibles.map(({ cl }) => (
                <td key={cl.id}>
                  <div className="grid justify-center gap-1.5">
                    <button type="button" className="btn sec petit" aria-label={`Tout ouvrir, ${cl.nom}`} disabled={occupe} onClick={() => basculer(cl.id, lignes.map((c) => c.cle), true)}>
                      Ouvrir
                    </button>
                    <button type="button" className="btn sec petit" aria-label={`Tout fermer, ${cl.nom}`} disabled={occupe} onClick={() => basculer(cl.id, lignes.map((c) => c.cle), false)}>
                      Fermer
                    </button>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Interrupteur({ actif, effectif, occupe, label, onClick }: { actif: boolean; effectif: boolean; occupe: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={actif}
      aria-label={label}
      disabled={occupe}
      onClick={onClick}
      className={`relative h-6 w-11 rounded-full transition ${actif ? (effectif ? 'bg-indigo-600' : 'bg-indigo-300') : 'bg-slate-300'}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${actif ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );
}
