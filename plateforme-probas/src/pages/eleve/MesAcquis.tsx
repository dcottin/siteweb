import { useApp } from '../../app/contexte';
import { CATALOGUE } from '../../content/index';
import { competencesSequence, etiquetteMaitrise, maitrise } from '../../exerciseur/moteur';
import { regularite, xp } from './stats';

export default function MesAcquis() {
  const a = useApp();
  const r = regularite(a.tentatives);
  const seqs = CATALOGUE.filter((s) => a.ouvert(`seq:${s.id}`));
  return (
    <div className="colonne">
      <h1 className="text-2xl font-black">Mes acquis</h1>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[
          ['XP', xp(a.tentatives)],
          ['Jours actifs (14 j)', r.jours14],
          ['Série en cours', `${r.serie} j`]
        ].map(([t, v]) => (
          <div key={t} className="carte text-center">
            <div className="text-xs font-bold text-slate-600">{t}</div>
            <div className="text-2xl font-black">{v}</div>
          </div>
        ))}
      </div>
      {seqs.map((s) => (
        <section key={s.id} className="carte mt-4">
          <h2 className="font-black">
            {s.ic} {s.titre}
          </h2>
          <ul className="mt-2 grid gap-1.5">
            {competencesSequence(s.id).map((c) => {
              const m = maitrise(a.tentatives, c.id);
              const e = etiquetteMaitrise(m.taux, m.n);
              return (
                <li key={c.id} className="flex items-center justify-between gap-2">
                  <span>{c.titre}</span>
                  <span className="shrink-0 rounded-md px-2 py-0.5 text-xs font-bold text-white" style={{ background: e.couleur }}>
                    {e.nom}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
