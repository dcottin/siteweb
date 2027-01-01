import { useState } from 'react';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { CATALOGUE, defSequence } from '../../content/index';
import { cleOuverte, type Activations } from '../../services/activation';

/** Matrice Classes × Séquences / Parties / Activités / Cours / Exercices / Exerciseur : un clic ouvre ou ferme. */
export default function Activation() {
  const a = useApp();
  const { d, recharger } = useDonnees(async (s) => {
    const C = (await s.classes()).filter((c) => !c.archivee);
    const A = await Promise.all(C.map((c) => s.activations(c.id)));
    return { C, A };
  });
  const [sid, setSid] = useState(CATALOGUE[0].id);
  const [occupe, setOccupe] = useState(false);
  if (!d) return <p>Chargement…</p>;
  const seq = defSequence(sid)!;
  const colonnes: { cle: string; t: string; groupe: string }[] = [
    { cle: `seq:${sid}`, t: 'Séquence', groupe: '' },
    ...seq.parties.flatMap((_, k) => [
      { cle: `partie:${sid}:${k}`, t: 'Partie', groupe: `Partie ${k + 1}` },
      { cle: `act:${sid}:${k}`, t: 'Activité', groupe: `Partie ${k + 1}` },
      { cle: `cours:${sid}:${k}`, t: 'Cours', groupe: `Partie ${k + 1}` },
      { cle: `ex:${sid}:${k}`, t: 'Exercices', groupe: `Partie ${k + 1}` }
    ]),
    { cle: `exo:${sid}`, t: 'Exerciseur', groupe: '' }
  ];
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
      <div className="plan mt-3">
        {CATALOGUE.map((s) => (
          <button key={s.id} type="button" onClick={() => setSid(s.id)} className={sid === s.id ? 'actif' : ''}>
            {s.titre}
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-center text-[14px]" data-testid="matrice">
          <thead>
            <tr>
              <th className="sticky left-0 bg-white" />
              {colonnes.map((c, i) =>
                c.groupe && colonnes[i - 1]?.groupe !== c.groupe ? (
                  <th key={c.cle} colSpan={4} className="border-b border-indigo-100 px-1 font-black text-indigo-800">
                    {c.groupe} : {seq.parties[Number(c.cle.split(':')[2])].t}
                  </th>
                ) : c.groupe ? null : <th key={c.cle} />
              )}
            </tr>
            <tr>
              <th className="sticky left-0 bg-white px-2 text-left">Classe</th>
              {colonnes.map((c) => (
                <th key={c.cle} className="px-1 py-1 font-bold whitespace-nowrap">
                  {c.t}
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {d.C.map((cl, i) => {
              const A: Activations = d.A[i];
              return (
                <tr key={cl.id} className="border-t border-slate-100">
                  <th className="sticky left-0 bg-white px-2 py-2 text-left whitespace-nowrap">
                    {cl.nom}
                    <span className="block text-xs font-semibold text-slate-500">{cl.niveau}</span>
                  </th>
                  {colonnes.map((c) => {
                    const actif = !!A[c.cle];
                    const effectif = cleOuverte(A, c.cle);
                    return (
                      <td key={c.cle} className="px-1">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={actif}
                          aria-label={`${cl.nom} · ${c.groupe} ${c.t}`}
                          disabled={occupe}
                          onClick={() => basculer(cl.id, [c.cle], !actif)}
                          className={`relative h-6 w-11 rounded-full transition ${actif ? (effectif ? 'bg-indigo-600' : 'bg-indigo-300') : 'bg-slate-300'}`}
                        >
                          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${actif ? 'left-[22px]' : 'left-0.5'}`} />
                        </button>
                      </td>
                    );
                  })}
                  <td className="px-2 whitespace-nowrap">
                      <div className="grid gap-1">
                    <button type="button" className="btn sec petit mr-1" disabled={occupe} onClick={() => basculer(cl.id, colonnes.map((c) => c.cle), true)}>
                      Tout ouvrir
                    </button>
                    <button type="button" className="btn sec petit" disabled={occupe} onClick={() => basculer(cl.id, colonnes.map((c) => c.cle), false)}>
                      Tout fermer
                    </button>
                  </div>
                    </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
