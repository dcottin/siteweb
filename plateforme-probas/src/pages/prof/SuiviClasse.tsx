import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDonnees } from './donnees';
import { infoSequence } from '../../content/index';
import ChoixSequence from '../../components/ChoixSequence';
import { sequenceTravaillee } from './donnees';
import { competencesSequence, maitrise, etiquetteMaitrise, type Tentative } from '../../exerciseur/moteur';
import { noter, recalculer, statutSuivi, sujetDm } from '../../dm/devoirs';
import { regularite, xp } from '../eleve/stats';
import { cleProgression } from '../../services/progression';
import { nf } from '../../engine/format';

/** Vue analytique d'une classe : avancement, maîtrise par compétence, résultats des DM. */
export default function SuiviClasse() {
  const { classe = '' } = useParams();
  const { d } = useDonnees(async (s) => {
    const c = await s.classe(classe);
    if (!c) return null;
    const [E, P, T, D] = await Promise.all([s.eleves(classe), s.progressionsClasse(classe), s.tentativesClasse(classe), s.devoirs()]);
    const DM = D.filter((x) => x.classes.includes(classe));
    const copies = await Promise.all(DM.map((x) => s.copiesDevoir(x.id)));
    return { c, E, P, T, DM, copies };
  }, [classe]);
  const [choisi, setChoisi] = useState<string | null>(null);
  if (!d) return <p>Chargement…</p>;
  const seq = infoSequence(choisi || sequenceTravaillee(d.c.niveau, d.T))!;
  const comps = competencesSequence(seq.id);
  const tE = (id: string): Tentative[] => d.T.filter((t) => t.eleveId === id);
  const prog = (id: string, cle: string) => d.P.find((p) => p.eleveId === id && p.cle === cle)?.donnees as Record<string, unknown> | undefined;
  const now = new Date().toISOString();
  const etapes = [
    ...(seq.brevet ? [] : [['Contrôle', (id: string) => ((prog(id, cleProgression.controle(seq.id))?.meilleure as number) ?? -1) > 15]]),
    ...seq.parties.flatMap((_, k) => [
      [`Act. ${k + 1}`, (id: string) => !!prog(id, cleProgression.activite(seq.id, k))?.fini],
      [`Ex. ${k + 1}`, (id: string) => [1, 2, 3].some((lv) => !!prog(id, cleProgression.serie(seq.id, k, lv))?.valide)]
    ])
  ] as [string, (id: string) => boolean][];
  return (
    <div>
      <Link to={`/prof/classes/${d.c.id}`} className="no-print text-sm font-bold">
        {d.c.nom}
      </Link>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-2xl font-black">Suivi de {d.c.nom}</h1>
        <button type="button" className="btn sec petit no-print" onClick={() => window.print()}>
          PDF
        </button>
      </div>
      <p className="text-slate-600">
        {d.E.length} élèves
      </p>
      <div className="mt-2 max-w-md">
        <ChoixSequence valeur={seq.id} onChange={setChoisi} dabord={d.c.niveau} label="Chapitre suivi" />
      </div>
      <section className="carte mt-3 overflow-x-auto">
        <h2 className="font-black">Avancement</h2>
        <table className="mt-2 w-full text-center text-[14px]">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left">Élève</th>
              {etapes.map(([t]) => (
                <th key={t} className="px-1">
                  {t}
                </th>
              ))}
              <th>XP</th>
              <th>Jours actifs (14 j)</th>
            </tr>
          </thead>
          <tbody>
            {d.E.map((e) => (
              <tr key={e.id} className="border-b border-slate-100">
                <td className="py-1 text-left font-bold">
                  <Link to={`/prof/eleve/${d.c.id}/${e.id}`}>
                    {e.prenom} {e.nom}
                  </Link>
                </td>
                {etapes.map(([t, f]) => (
                  <td key={t}>{f(e.id) ? <span className="text-green-700">✓</span> : <span className="text-slate-300">·</span>}</td>
                ))}
                <td>{xp(tE(e.id))}</td>
                <td>{regularite(tE(e.id)).jours14}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="carte mt-3 overflow-x-auto">
        <h2 className="font-black">Maîtrise par compétence</h2>
        <table className="mt-2 w-full text-[14px]">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <th>Compétence</th>
              <th>Classe</th>
              <th>Maîtrisé</th>
              <th>En voie</th>
              <th>À travailler</th>
            </tr>
          </thead>
          <tbody>
            {comps.map((c) => {
              const M = d.E.map((e) => maitrise(tE(e.id), c.id)).filter((m) => m.n >= 3);
              const moy = M.length ? M.reduce((s, m) => s + m.taux, 0) / M.length : 0;
              const et = etiquetteMaitrise(moy, M.length ? 3 : 0);
              return (
                <tr key={c.id} className="border-b border-slate-100">
                  <td className="py-1">
                    Partie {c.partie + 1} : {c.titre}
                  </td>
                  <td>
                    <span className="shrink-0 text-sm font-bold" style={{ color: et.couleur }}>
                      {M.length ? `${Math.round(moy * 100)} %` : '—'}
                    </span>
                  </td>
                  <td>{M.filter((m) => m.taux >= 0.85).length}</td>
                  <td>{M.filter((m) => m.taux >= 0.6 && m.taux < 0.85).length}</td>
                  <td>{M.filter((m) => m.taux < 0.6).length}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <section className="carte mt-3 overflow-x-auto">
        <h2 className="font-black">Devoirs maison</h2>
        <table className="mt-2 w-full text-[14px]">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <th>Élève</th>
              {d.DM.map((x) => (
                <th key={x.id}>{x.titre}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.E.map((e) => (
              <tr key={e.id} className="border-b border-slate-100">
                <td className="py-1 font-bold">
                  {e.prenom} {e.nom}
                </td>
                {d.DM.map((x, i) => {
                  const b = d.copies[i].find((c) => c.eleveId === e.id);
                  const cp = b ? recalculer(x, sujetDm(x, e.id, d.c.filiere), b) : undefined;
                  const st = statutSuivi(x, cp, now);
                  return <td key={x.id}>{st === 'rendu' ? nf(noter(x, cp).note) : st === 'en-retard' ? 'en retard' : st === 'en-cours' ? 'en cours' : '—'}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
