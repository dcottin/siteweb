import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { LIBELLE_STATUT, statutSuivi, type Copie, type Devoir } from '../../dm/devoirs';

const date = (d: string) => new Date(d).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

export default function MesDM() {
  const a = useApp();
  const [L, setL] = useState<{ d: Devoir; c: Copie | null }[] | null>(null);
  useEffect(() => {
    if (!a.service || !a.classe || !a.profil) return;
    const s = a.service,
      p = a.profil;
    s.devoirsEleve(a.classe.id)
      .then((D) => Promise.all(D.map(async (d) => ({ d, c: await s.copie(d.id, p.id) }))))
      .then(setL)
      .catch((e) => a.setErreur(e.message));
  }, [a.service, a.classe, a.profil]); // eslint-disable-line react-hooks/exhaustive-deps
  const now = new Date().toISOString();
  const groupes: [string, (x: { d: Devoir; c: Copie | null }) => boolean][] = [
    ['À faire', (x) => !x.c || !Object.keys(x.c.reponses).length],
    ['En cours', (x) => !!x.c && x.c.statut === 'en-cours' && Object.keys(x.c.reponses).length > 0],
    ['Rendus', (x) => x.c?.statut === 'rendu']
  ];
  return (
    <div className="colonne">
      <h1 className="text-2xl font-black">Mes devoirs maison</h1>
      {!L ? (
        <p>Chargement…</p>
      ) : !L.length ? (
        <p className="carte mt-3">Aucun devoir pour le moment.</p>
      ) : (
        groupes.map(([t, f]) => {
          const G = L.filter(f);
          if (!G.length) return null;
          return (
            <section key={t} className="mt-4">
              <h2 className="mb-2 text-lg font-black">{t}</h2>
              <div className="grid gap-2">
                {G.map(({ d, c }) => {
                  const st = statutSuivi(d, c || undefined, now);
                  return (
                    <Link key={d.id} to={`/dm/${d.id}`} className="carte flex flex-wrap items-center justify-between gap-2 no-underline" data-testid="dm-eleve">
                      <span>
                        <b className="block text-indigo-900">{d.titre}</b>
                        <span className="text-sm text-slate-600">À rendre avant le {date(d.limite)}</span>
                      </span>
                      <span className={`rounded-md px-2 py-0.5 text-sm font-bold ${st === 'en-retard' ? 'bg-red-100 text-red-800' : st === 'rendu' ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'}`}>{LIBELLE_STATUT[st]}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
