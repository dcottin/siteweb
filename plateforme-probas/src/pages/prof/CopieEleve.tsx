import { Link, useParams } from 'react-router-dom';
import { useDonnees, dateFr } from './donnees';
import { LIBELLE_STATUT, noter, recalculer, statutSuivi, sujetDm } from '../../dm/devoirs';
import { solution } from '../../engine/questions';
import { nf } from '../../engine/format';
import MathText, { Figure } from '../../components/MathText';
import type { Reponse } from '../../engine/answer';

const ecrire = (r: Reponse): string => (Array.isArray(r) ? r.join(' ; ') : typeof r === 'object' ? Object.entries(r).map(([g, d]) => `${g} → ${d}`).join(' ; ') : String(r));

/** La copie exacte d'un élève : son sujet individualisé, ses essais, la correction. Imprimable en PDF. */
export default function CopieEleve() {
  const { id = '', eleve = '' } = useParams();
  const { d } = useDonnees(async (s) => {
    const dm = (await s.devoirs()).find((x) => x.id === id) || null;
    if (!dm) return null;
    const C = (await s.classes()).filter((c) => dm.classes.includes(c.id));
    for (const c of C) {
      const e = (await s.eleves(c.id)).find((x) => x.id === eleve);
      if (e) return { dm, c, e, copie: await s.copie(dm.id, eleve) };
    }
    return null;
  }, [id, eleve]);
  if (!d) return <p>Chargement…</p>;
  const sujet = sujetDm(d.dm, d.e.id, d.c.filiere);
  const copie = d.copie ? recalculer(d.dm, sujet, d.copie) : undefined;
  const r = noter(d.dm, copie);
  return (
    <div className="colonne">
      <div className="no-print flex justify-between">
        <Link to={`/prof/dm/${d.dm.id}`} className="retour">
          Suivi du DM
        </Link>
        <button type="button" className="btn sec petit" onClick={() => window.print()}>
          Imprimer ou PDF
        </button>
      </div>
      <h1 className="text-2xl font-black">{d.dm.titre}</h1>
      <p className="font-bold">
        {d.e.prenom} {d.e.nom}, {d.c.nom}, {LIBELLE_STATUT[statutSuivi(d.dm, copie, new Date().toISOString())]}
        {copie?.renduLe ? ` le ${dateFr(copie.renduLe)}` : ''}
      </p>
      <p className="text-xl font-black">
        {nf(r.total)} / {r.max} points, soit {nf(r.note)} / 20{copie?.noteFinale != null ? ' (note ajustée)' : ''}
      </p>
      {copie?.appreciation && <p>Appréciation : {copie.appreciation}</p>}
      <ol className="mt-3 grid gap-3">
        {sujet.map((q) => {
          const rep = copie?.reponses[q.k];
          return (
            <li key={q.k} className="carte" style={{ breakInside: 'avoid' }}>
              <p className="font-black">
                {q.k + 1}. {q.titre}, {nf(r.points[q.k])} / {q.item.points} pt{q.item.points > 1 ? 's' : ''}
              </p>
              {q.intro && q.groupe !== sujet[q.k - 1]?.groupe && <MathText src={q.intro} mode="situation" />}
              {q.introFig && q.groupe !== sujet[q.k - 1]?.groupe && <Figure html={q.introFig} />}
              {q.question.fig && <Figure html={q.question.fig} />}
              <MathText src={q.question.q} mode="question" />
              {q.question.kind === 'multi' && <MathText src={q.question.body.replace(/<span data-f="\d+"><\/span>/g, '…')} />}
              <div className="mt-2 text-[15px]">
                {rep ? (
                  rep.essais.map((e, i) => (
                    <p key={i}>
                      Essai {i + 1} : <b>{ecrire(e)}</b> {i === rep.essais.length - 1 && rep.ok ? '✓' : '✗'}
                    </p>
                  ))
                ) : (
                  <p className="text-slate-500">Pas de réponse.</p>
                )}
              </div>
              <div className="correction">
                <p>
                  Réponse attendue : <MathText as="span" src={solution(q.question)} />
                </p>
                <MathText src={q.question.expl} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
