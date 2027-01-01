import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { FILIERES, filiere, type FiliereId } from '../../data/filieres';
import { NIVEAUX, estCollege, type Niveau } from '../../content/index';

export default function Classes() {
  const a = useApp();
  const nav = useNavigate();
  const { d, recharger } = useDonnees((s) => s.classes());
  const [f, setF] = useState({ nom: '', niveau: '2de' as Niveau, filiere: 'commun' as FiliereId, annee: '2026-2027' });
  const [msg, setMsg] = useState<string | null>(null);
  const [archivees, setArchivees] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 className="text-2xl font-black">Classes</h1>
        <label className="mt-1 flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={archivees} onChange={(e) => setArchivees(e.target.checked)} /> Afficher les classes archivées
        </label>
        <div className="liste mt-3">
          {(d || [])
            .filter((c) => archivees || !c.archivee)
            .map((c) => (
              <Link key={c.id} to={`/prof/classes/${c.id}`} className="ligne">
                <span>
                  <b className="text-indigo-900">{c.nom}</b> {c.archivee && <span className="rounded bg-slate-200 px-1.5 text-xs">archivée</span>}
                  <span className="block text-sm text-slate-600">
                    {NIVEAUX.find((n) => n.id === c.niveau)?.nom}, {!estCollege(c.niveau) && `${filiere(c.filiere).nom}, `}
                    {c.annee}
                  </span>
                </span>
                <b className="code">{c.code}</b>
              </Link>
            ))}
        </div>
      </div>
      <form
        className="carte self-start"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            const c = await a.service!.creerClasse(f);
            recharger();
            nav(`/prof/classes/${c.id}`);
          } catch (err) {
            setMsg((err as Error).message);
          }
        }}
      >
        <h2 className="font-black">Créer une classe</h2>
        <label className="lbl" htmlFor="nom">
          Nom
        </label>
        <input id="nom" className="champ-form" required maxLength={60} placeholder="2PRO MRC" value={f.nom} onChange={(e) => setF({ ...f, nom: e.target.value })} />
        <label className="lbl" htmlFor="niv">
          Niveau
        </label>
        <select id="niv" className="champ-form" value={f.niveau} onChange={(e) => setF({ ...f, niveau: e.target.value as Niveau, filiere: estCollege(e.target.value) ? 'commun' : f.filiere })}>
          {NIVEAUX.map((n) => (
            <option key={n.id} value={n.id}>
              {n.nom}
            </option>
          ))}
        </select>
        {!estCollege(f.niveau) && (
          <>
        <label className="lbl" htmlFor="fil">
          Filière
        </label>
        <select id="fil" className="champ-form" value={f.filiere} onChange={(e) => setF({ ...f, filiere: e.target.value as FiliereId })}>
          {FILIERES.map((x) => (
            <option key={x.id} value={x.id}>
              {x.nom}
            </option>
          ))}
        </select>
          </>
        )}
        <label className="lbl" htmlFor="an">
          Année scolaire
        </label>
        <input id="an" className="champ-form" value={f.annee} onChange={(e) => setF({ ...f, annee: e.target.value })} />
        {msg && <p className="mt-2 font-bold text-red-700">{msg}</p>}
        <button className="btn mt-4 w-full">Créer la classe</button>
        <p className="mt-2 text-sm text-slate-600">Tous les chapitres du niveau sont ouverts par défaut. Le code classe est créé automatiquement.</p>
      </form>
    </div>
  );
}
