import { useState } from 'react';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { CATALOGUE, CATALOGUE_BREVET, NIVEAUX, defSequence, infoSequence, sequencesDe, type Niveau } from '../../content/index';
import { clesSequence, cleOuverte, type Activations } from '../../services/activation';

/** Matrice Classes × Séquences / Parties / Activités / Cours / Exercices / Exerciseur : un clic ouvre ou ferme. */
export default function Activation() {
  const a = useApp();
  const { d, recharger } = useDonnees(async (s) => {
    const C = (await s.classes()).filter((c) => !c.archivee);
    const A = await Promise.all(C.map((c) => s.activations(c.id)));
    return { C, A };
  });
  const [choisi, setSid] = useState<string | null>(null);
  const [occupe, setOccupe] = useState(false);
  if (!d) return <p>Chargement…</p>;
  const sid = choisi || sequencesDe(d.C[0]?.niveau || '2de')[0].id;
  const seq = defSequence(sid)!;
  const info = infoSequence(sid)!;
  const onglet: Niveau | 'brevet' = info.brevet ? 'brevet' : info.niveau;
  const ouvertes = (A: Activations, L: typeof CATALOGUE) => L.filter((s) => A[`seq:${s.id}`]).length;
  const colonnes: { cle: string; t: string; groupe: string }[] = [
    { cle: `seq:${sid}`, t: 'Séquence', groupe: '' },
    ...seq.parties.flatMap((_, k) => [
      { cle: `partie:${sid}:${k}`, t: 'Partie', groupe: `${info.brevet ? 'Automatisme' : 'Partie'} ${k + 1}` },
      { cle: `act:${sid}:${k}`, t: 'Activité', groupe: `${info.brevet ? 'Automatisme' : 'Partie'} ${k + 1}` },
      { cle: `cours:${sid}:${k}`, t: 'Cours', groupe: `${info.brevet ? 'Automatisme' : 'Partie'} ${k + 1}` },
      { cle: `ex:${sid}:${k}`, t: 'Exercices', groupe: `${info.brevet ? 'Automatisme' : 'Partie'} ${k + 1}` }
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
      <div className="plan mt-3" aria-label="Niveau">
        {NIVEAUX.map((n) => (
          <button key={n.id} type="button" onClick={() => setSid(sequencesDe(n.id)[0].id)} className={onglet === n.id ? 'actif' : ''}>
            {n.nom}
          </button>
        ))}
        <button type="button" onClick={() => setSid(CATALOGUE_BREVET[0].id)} className={onglet === 'brevet' ? 'actif' : ''}>
          Brevet
        </button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-[14px]" data-testid="matrice-chapitres">
          <thead>
            <tr>
              <th className="sticky left-0 bg-white px-2 text-left">Chapitre</th>
              {d.C.map((cl, i) => (
                <th key={cl.id} className="px-2 py-1">
                  {cl.nom}
                  <span className="block text-xs font-semibold text-slate-500">
                    {ouvertes(d.A[i], onglet === 'brevet' ? CATALOGUE_BREVET : sequencesDe(onglet))} ouverts
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(onglet === 'brevet' ? CATALOGUE_BREVET : sequencesDe(onglet)).map((s) => (
              <tr key={s.id} className={`border-t border-slate-100 ${s.id === sid ? 'bg-indigo-50' : ''}`}>
                <th className="sticky left-0 bg-inherit px-2 py-1.5 text-left">
                  <button type="button" className="text-left font-bold" onClick={() => setSid(s.id)} aria-current={s.id === sid}>
                    <span aria-hidden="true">{s.ic}</span> {s.titre}
                  </button>
                </th>
                {d.C.map((cl, i) => {
                  const actif = !!d.A[i][`seq:${s.id}`];
                  return (
                    <td key={cl.id} className="px-2 text-center">
                      <Interrupteur
                        actif={actif}
                        effectif={actif}
                        occupe={occupe}
                        label={`${cl.nom} · ${s.titre}`}
                        onClick={() => {
                          // première ouverture : toutes les étapes du chapitre ; ensuite, les réglages fins sont gardés
                          const neuf = !actif && !clesSequence(s.id).some((k) => k !== `seq:${s.id}` && d.A[i][k]);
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
                        <Interrupteur actif={actif} effectif={effectif} occupe={occupe} label={`${cl.nom} · ${c.groupe} ${c.t}`} onClick={() => basculer(cl.id, [c.cle], !actif)} />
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
