import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { useDonnees, dateFr, telecharger } from './donnees';
import { exportPronote, LIBELLE_STATUT, noter, recalculer, statutSuivi, sujetDm } from '../../dm/devoirs';
import { nf } from '../../engine/format';

/** Suivi en temps réel d'un DM : statut de chaque élève, note automatique, ajustement, exports. */
export default function SuiviDM() {
  const { id = '' } = useParams();
  const a = useApp();
  const { d, recharger } = useDonnees(async (s) => {
    const dm = (await s.devoirs()).find((x) => x.id === id) || null;
    if (!dm) return null;
    const C = (await s.classes()).filter((c) => dm.classes.includes(c.id));
    const E = (await Promise.all(C.map(async (c) => (await s.eleves(c.id)).map((e) => ({ e, c }))))).flat();
    const copies = await s.copiesDevoir(dm.id);
    return { dm, C, E, copies };
  }, [id]);
  const [edition, setEdition] = useState<Record<string, { note: string; app: string }>>({});
  if (!d) return <p>Chargement…</p>;
  const { dm, C, E, copies } = d;
  const now = new Date().toISOString();
  const lignes = E.map(({ e, c }) => {
    const brute = copies.find((x) => x.eleveId === e.id);
    const copie = brute ? recalculer(dm, sujetDm(dm, e.id, c.filiere), brute) : undefined;
    const r = noter(dm, copie);
    return { e, c, copie, r, st: statutSuivi(dm, copie, now) };
  });
  const rendus = lignes.filter((l) => l.st === 'rendu');
  const moyenne = rendus.length ? rendus.reduce((s, l) => s + l.r.note, 0) / rendus.length : null;
  const sauver = async (eleveId: string) => {
    const v = edition[eleveId];
    const n = v.note.trim() === '' ? null : Number(v.note.replace(',', '.'));
    if (n !== null && (!Number.isFinite(n) || n < 0 || n > 20)) return a.setErreur('La note doit être un nombre entre 0 et 20.');
    try {
      await a.service!.noterCopie(dm.id, eleveId, n, v.app);
      setEdition((x) => {
        const y = { ...x };
        delete y[eleveId];
        return y;
      });
      recharger();
    } catch (e) {
      a.setErreur((e as Error).message);
    }
  };
  return (
    <div>
      <div className="no-print">
        <Link to="/prof/dm" className="text-sm font-bold">
          ← Devoirs maison
        </Link>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black">{dm.titre}</h1>
          <p className="text-slate-600">
            {C.map((c) => c.nom).join(', ')} · du {dateFr(dm.ouverture)} au {dateFr(dm.limite)} · {dm.items.length} exercices · {dm.individualise ? 'sujets individualisés' : 'sujet commun'}
          </p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button type="button" className="btn sec petit" onClick={recharger}>
            Actualiser
          </button>
          {C.map((c) => (
            <button
              key={c.id}
              type="button"
              className="btn petit"
              onClick={() =>
                telecharger(
                  `notes-${c.nom.replace(/\s+/g, '-')}-${dm.titre.replace(/[^\p{L}\p{N}]+/gu, '-')}.csv`,
                  exportPronote(lignes.filter((l) => l.c.id === c.id).map((l) => ({ nom: l.e.nom, prenom: l.e.prenom, note: l.st === 'rendu' || l.copie?.noteFinale != null ? l.r.note : null, appreciation: l.copie?.appreciation })))
                )
              }
            >
              CSV Pronote {C.length > 1 ? c.nom : ''}
            </button>
          ))}
          <button type="button" className="btn sec petit" onClick={() => window.print()}>
            PDF
          </button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {(['non-commence', 'en-cours', 'rendu', 'en-retard'] as const).map((s) => (
          <div key={s} className="carte !py-2 text-center">
            <div className="text-xs font-bold text-slate-600">{LIBELLE_STATUT[s]}</div>
            <div className="text-2xl font-black">{lignes.filter((l) => l.st === s).length}</div>
          </div>
        ))}
        <div className="carte !py-2 text-center">
          <div className="text-xs font-bold text-slate-600">Moyenne des rendus</div>
          <div className="text-2xl font-black">{moyenne === null ? '—' : nf(Math.round(moyenne * 10) / 10)}</div>
        </div>
      </div>
      <div className="carte mt-3 overflow-x-auto">
        <table className="w-full text-left text-[15px]" data-testid="suivi-dm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="py-1">Élève</th>
              <th>Statut</th>
              <th>Points</th>
              <th>Note auto</th>
              <th>Note retenue</th>
              <th>Appréciation</th>
              <th className="no-print"></th>
            </tr>
          </thead>
          <tbody>
            {lignes
              .sort((x, y) => x.e.nom.localeCompare(y.e.nom, 'fr'))
              .map((l) => {
                const ed = edition[l.e.id];
                return (
                  <tr key={l.e.id} className="border-b border-slate-100 align-top">
                    <td className="py-1.5 font-bold">
                      {l.e.prenom} {l.e.nom}
                      {C.length > 1 && <span className="block text-xs text-slate-500">{l.c.nom}</span>}
                    </td>
                    <td>
                      <span className={`rounded px-1.5 text-sm font-bold ${l.st === 'rendu' ? 'bg-green-100 text-green-800' : l.st === 'en-retard' ? 'bg-red-100 text-red-800' : l.st === 'en-cours' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100'}`}>{LIBELLE_STATUT[l.st]}</span>
                    </td>
                    <td>
                      {nf(l.r.total)} / {l.r.max}
                    </td>
                    <td>{nf(l.r.sur20)}</td>
                    <td>
                      {ed ? (
                        <input className="champ-form !w-20 !py-1" value={ed.note} onChange={(e) => setEdition({ ...edition, [l.e.id]: { ...ed, note: e.target.value } })} aria-label="Note retenue" />
                      ) : (
                        <b>{nf(l.r.note)}</b>
                      )}
                    </td>
                    <td className="max-w-[260px]">
                      {ed ? (
                        <input className="champ-form !py-1" value={ed.app} onChange={(e) => setEdition({ ...edition, [l.e.id]: { ...ed, app: e.target.value } })} aria-label="Appréciation" />
                      ) : (
                        <span className="text-[14px]">{l.copie?.appreciation}</span>
                      )}
                    </td>
                    <td className="no-print text-right whitespace-nowrap">
                      {ed ? (
                        <button type="button" className="btn petit" onClick={() => sauver(l.e.id)}>
                          Enregistrer
                        </button>
                      ) : (
                        <button type="button" className="btn sec petit" onClick={() => setEdition({ ...edition, [l.e.id]: { note: l.copie?.noteFinale != null ? String(l.copie.noteFinale).replace('.', ',') : '', app: l.copie?.appreciation || '' } })}>
                          Noter
                        </button>
                      )}{' '}
                      <Link className="btn sec petit" to={`/prof/dm/${dm.id}/copie/${l.e.id}`}>
                        Copie
                      </Link>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        <p className="mt-2 text-sm text-slate-600">Note retenue vide = note automatique. Les réponses sont recorrigées à partir des saisies de l&apos;élève. Un devoir non rendu est exporté « N.Rdu » pour Pronote.</p>
      </div>
    </div>
  );
}
