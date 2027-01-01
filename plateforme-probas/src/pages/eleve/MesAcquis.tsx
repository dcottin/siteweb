import { useApp } from '../../app/contexte';
import { TOUT } from '../../content/index';
import { competencesSequence, etiquetteMaitrise, maitrise } from '../../exerciseur/moteur';
import { regularite, xp } from './stats';
import { Bulle } from '../../components/Mascotte';

export default function MesAcquis() {
  const a = useApp();
  const r = regularite(a.tentatives);
  const seqs = TOUT.filter((s) => a.ouvert(`seq:${s.id}`));
  return (
    <div className="colonne">
      <h1 className="text-2xl font-black">Mes acquis</h1>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[
          ['Points (XP)', xp(a.tentatives)],
          ['Jours actifs sur 14', r.jours14],
          ['Jours de suite', r.serie]
        ].map(([t, v]) => (
          <div key={t} className="chiffre">
            <div className="text-sm text-slate-600">{t}</div>
            <div className="text-2xl font-black">{v}</div>
          </div>
        ))}
      </div>
      {!a.tentatives.length && <Bulle>Les acquis se remplissent au fil des exercices.</Bulle>}
      {seqs.map((s) => (
        <details key={s.id} className="volet" open={seqs.length < 3 || competencesSequence(s.id).some((c) => maitrise(a.tentatives, c.id).n > 0)}>
          <summary>{s.brevet ? `Brevet : ${s.titre.toLowerCase()}` : s.titre}</summary>
          <ul className="liste mt-2">
            {competencesSequence(s.id).map((c) => {
              const m = maitrise(a.tentatives, c.id);
              const e = etiquetteMaitrise(m.taux, m.n);
              return (
                <li key={c.id} className="ligne">
                  <span className="font-normal">{c.titre}</span>
                  <span className="shrink-0 text-sm font-bold" style={{ color: e.couleur }}>
                    {e.nom}
                  </span>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </div>
  );
}
