import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDonnees, dateFr } from './donnees';
import { infoSequence } from '../../content/index';
import ChoixSequence from '../../components/ChoixSequence';
import { sequenceTravaillee } from './donnees';
import { competencesSequence, etiquetteMaitrise, maitrise } from '../../exerciseur/moteur';
import { regularite, xp } from '../eleve/stats';
import { cleProgression } from '../../services/progression';
import { nf } from '../../engine/format';

/** Fiche individuelle : XP, régularité, séries validées, difficultés. */
export default function FicheEleve() {
  const { classe = '', eleve = '' } = useParams();
  const { d } = useDonnees(async (s) => {
    const c = await s.classe(classe);
    const e = (await s.eleves(classe)).find((x) => x.id === eleve);
    if (!c || !e) return null;
    const [P, T] = await Promise.all([s.progressions(eleve), s.tentatives(eleve)]);
    return { c, e, P, T };
  }, [classe, eleve]);
  const [choisi, setChoisi] = useState<string | null>(null);
  if (!d) return <p>Chargement…</p>;
  const seq = infoSequence(choisi || sequenceTravaillee(d.c.niveau, d.T))!;
  const r = regularite(d.T);
  const comps = competencesSequence(seq.id).map((c) => ({ c, m: maitrise(d.T, c.id) }));
  const difficultes = comps.filter((x) => x.m.n >= 3 && x.m.taux < 0.6);
  const series = seq.parties.flatMap((_, k) => [1, 2, 3].map((lv) => ({ k, lv, p: d.P[cleProgression.serie(seq.id, k, lv)] as { valide?: boolean; meilleur?: number } | undefined })));
  const ctrl = d.P[cleProgression.controle(seq.id)] as { meilleure?: number } | undefined;
  const bilan = d.P[cleProgression.bilan(seq.id)] as { meilleure?: number } | undefined;
  return (
    <div className="colonne">
      <Link to={`/prof/suivi/${d.c.id}`} className="no-print text-sm font-bold">
        Suivi de {d.c.nom}
      </Link>
      <h1 className="text-2xl font-black">
        {d.e.prenom} {d.e.nom}
      </h1>
      <p className="text-slate-600">
        {d.c.nom}, {d.e.email}, dernière activité : {dateFr(r.derniere)}
      </p>
      <div className="mt-2 max-w-md">
        <ChoixSequence valeur={seq.id} onChange={setChoisi} dabord={d.c.niveau} label="Chapitre suivi" />
      </div>
      <div className="mt-3 chiffres">
        {[
          ['XP', xp(d.T)],
          ['Jours actifs (14 j)', r.jours14],
          ['Série en cours', `${r.serie} j`],
          ['Réponses', d.T.length]
        ].map(([t, v]) => (
          <div key={t} className="chiffre">
            <div className="text-sm text-slate-600">{t}</div>
            <div className="text-2xl font-black">{v}</div>
          </div>
        ))}
      </div>
      <section className="carte mt-3">
        <h2 className="font-black">Parcours</h2>
        <p>Contrôle des prérequis : {ctrl?.meilleure !== undefined ? `${nf(ctrl.meilleure)} / 20` : 'non fait'}. Bilan : {bilan?.meilleure !== undefined ? `${nf(bilan.meilleure)} / 20` : 'non fait'}</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[14px]">
          {series.map(({ k, lv, p }) => (
            <div key={`${k}-${lv}`} className={`rounded-lg px-2 py-1 ${p?.valide ? 'bg-green-50 text-green-800' : p ? 'bg-amber-50' : 'bg-slate-50 text-slate-400'}`}>
              Partie {k + 1}, niveau {lv}
              <b className="block">{p?.valide ? 'validé' : p ? `${Math.round((p.meilleur || 0) * 100)} %` : '—'}</b>
            </div>
          ))}
        </div>
      </section>
      <section className="carte mt-3">
        <h2 className="font-black">Maîtrise par compétence</h2>
        <ul className="mt-2 grid gap-1">
          {comps.map(({ c, m }) => {
            const e = etiquetteMaitrise(m.taux, m.n);
            return (
              <li key={c.id} className="flex justify-between gap-2 text-[15px]">
                <span>
                  Partie {c.partie + 1} : {c.titre}
                </span>
                <span className="shrink-0 text-sm font-bold" style={{ color: e.couleur }}>
                  {m.n >= 3 ? `${Math.round(m.taux * 100)} % (${m.n})` : e.nom}
                </span>
              </li>
            );
          })}
        </ul>
        {difficultes.length > 0 && (
          <p className="mt-2 font-bold text-red-800">Difficultés : {difficultes.map((x) => x.c.titre.toLowerCase()).join(' ; ')}.</p>
        )}
      </section>
    </div>
  );
}
