import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { FILIERES, type FiliereId } from '../../data/filieres';
import { NIVEAUX, estCollege, type Niveau } from '../../content/index';

export default function ClasseDetail() {
  const { id = '' } = useParams();
  const a = useApp();
  const { d, recharger } = useDonnees(async (s) => ({ c: await s.classe(id), E: await s.eleves(id) }), [id]);
  const [msg, setMsg] = useState<string | null>(null);
  const [purge, setPurge] = useState('');
  if (!d) return <p>Chargement…</p>;
  if (!d.c) return <p>Classe introuvable.</p>;
  const c = d.c;
  const s = a.service!;
  const agir = async (f: () => Promise<unknown>, ok?: string) => {
    try {
      const r = await f();
      setMsg(typeof r === 'string' ? r : ok || null);
      recharger();
    } catch (e) {
      setMsg((e as Error).message);
    }
  };
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
      <div>
        <Link to="/prof/classes" className="retour">
          Classes
        </Link>
        <h1 className="text-2xl font-black">{c.nom}</h1>
        {msg && (
          <p className="mt-2 rounded-lg bg-indigo-50 px-3 py-2 font-bold" role="status">
            {msg}
          </p>
        )}
        <div className="carte mt-3">
          <h2 className="font-black">Code classe</h2>
          <p className="mt-1 flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-indigo-50 px-3 py-1 text-2xl font-black tracking-wider" data-testid="code-classe">
              {c.code}
            </span>
            <button type="button" className="btn sec petit" onClick={() => navigator.clipboard?.writeText(c.code).then(() => setMsg('Code copié.'))}>
              Copier
            </button>
            <button type="button" className="btn sec petit" onClick={() => agir(() => s.regenererCode(c.id), 'Nouveau code créé : l\u2019ancien ne fonctionne plus.')}>
              Régénérer
            </button>
          </p>
          <p className="mt-1 text-sm text-slate-600">Les élèves s&apos;inscrivent avec ce code : il les rattache à la classe, à son niveau et à sa filière.</p>
        </div>
        <div className="carte mt-3">
          <div className="flex items-center justify-between">
            <h2 className="font-black">Élèves ({d.E.length})</h2>
            <Link className="btn petit" to={`/prof/suivi/${c.id}`}>
              Suivi de la classe
            </Link>
          </div>
          <div className="tw">
            <table className="mt-2 w-full text-left text-[15px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-1">Élève</th>
                  <th>Adresse</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {d.E.map((e) => (
                  <tr key={e.id} className="border-b border-slate-100">
                    <td className="py-1.5">
                      <Link to={`/prof/eleve/${c.id}/${e.id}`} className="font-bold">
                        {e.prenom} {e.nom}
                      </Link>
                    </td>
                    <td className="text-slate-600">{e.email}</td>
                    <td className="text-right whitespace-nowrap">
                      <button type="button" className="btn sec petit mr-1" onClick={() => agir(() => s.reinitialiserMotDePasse(e))}>
                        Mot de passe
                      </button>
                      <button type="button" className="btn danger petit" onClick={() => agir(() => s.retirerEleve(e.id), `${e.prenom} a été retiré de la classe et ses données supprimées.`)}>
                        Retirer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="grid content-start gap-3">
        <form
          className="carte"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            agir(() => s.modifierClasse(c.id, { nom: String(fd.get('nom')), niveau: fd.get('niveau') as Niveau, filiere: (estCollege(String(fd.get('niveau'))) ? 'commun' : fd.get('filiere')) as FiliereId, annee: String(fd.get('annee')) }), 'Classe modifiée.');
          }}
        >
          <h2 className="font-black">Modifier</h2>
          <label className="lbl" htmlFor="nom">
            Nom
          </label>
          <input id="nom" name="nom" className="champ-form" defaultValue={c.nom} required />
          <label className="lbl" htmlFor="niveau">
            Niveau
          </label>
          <select id="niveau" name="niveau" className="champ-form" defaultValue={c.niveau}>
            {NIVEAUX.map((n) => (
              <option key={n.id} value={n.id}>
                {n.nom}
              </option>
            ))}
          </select>
          <label className="lbl" htmlFor="filiere">
            Filière
          </label>
          <select id="filiere" name="filiere" className="champ-form" defaultValue={c.filiere}>
            {FILIERES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.nom}
              </option>
            ))}
          </select>
          <label className="lbl" htmlFor="annee">
            Année
          </label>
          <input id="annee" name="annee" className="champ-form" defaultValue={c.annee} />
          <button className="btn mt-3 w-full">Enregistrer</button>
          <button type="button" className="btn sec mt-2 w-full" onClick={() => agir(() => s.modifierClasse(c.id, { archivee: !c.archivee }), c.archivee ? 'Classe réactivée.' : 'Classe archivée : le code ne permet plus de s\u2019inscrire.')}>
            {c.archivee ? 'Réactiver la classe' : 'Archiver la classe'}
          </button>
        </form>
        <div className="carte border-2 border-red-100">
          <h2 className="font-black text-red-800">Fin d&apos;année (RGPD)</h2>
          <p className="text-sm">Supprime toutes les données des élèves de la classe (progression, réponses, copies de DM), les détache de la classe et archive la classe.</p>
          <label className="lbl" htmlFor="purge">
            Écrire le nom de la classe pour confirmer
          </label>
          <input id="purge" className="champ-form" value={purge} onChange={(e) => setPurge(e.target.value)} />
          <button type="button" className="btn danger mt-2 w-full" disabled={purge !== c.nom} onClick={() => agir(() => s.purgerClasse(c.id), 'Données supprimées et classe archivée.')}>
            Purger et archiver
          </button>
        </div>
      </div>
    </div>
  );
}
