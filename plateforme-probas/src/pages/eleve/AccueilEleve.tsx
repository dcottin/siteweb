import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { CATALOGUE } from '../../content/index';
import { filiere } from '../../data/filieres';
import { regularite, xp } from './stats';

export default function AccueilEleve() {
  const a = useApp();
  if (!a.classe)
    return (
      <div className="carte colonne">
        <h1 className="text-2xl font-black">Bienvenue {a.profil?.prenom}</h1>
        <p className="mt-2">Ce compte n&apos;est rattaché à aucune classe. Un compte professeur doit être validé par l&apos;administrateur du site ; un élève doit s&apos;inscrire avec le code classe donné par son professeur.</p>
      </div>
    );
  const seqs = CATALOGUE.filter((s) => a.ouvert(`seq:${s.id}`));
  const r = regularite(a.tentatives);
  const f = filiere(a.classe.filiere);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold text-indigo-700 uppercase">
            {a.classe.nom} · {f.ic} {f.nom}
          </p>
          <h1 className="text-3xl font-black">Bonjour {a.profil?.prenom} !</h1>
        </div>
        <div className="flex gap-2">
          <div className="carte !py-2 text-center">
            <div className="text-xs font-bold text-slate-600">XP</div>
            <div className="text-xl font-black">{xp(a.tentatives)}</div>
          </div>
          <div className="carte !py-2 text-center">
            <div className="text-xs font-bold text-slate-600">Jours de suite</div>
            <div className="text-xl font-black">{r.serie} 🔥</div>
          </div>
        </div>
      </div>
      <h2 className="mb-2 text-xl font-black">Mes séquences</h2>
      {seqs.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {seqs.map((s) => (
            <Link key={s.id} to={`/sequence/${s.id}`} className="carte block no-underline hover:ring-2 hover:ring-indigo-300" data-testid={`seq-${s.id}`}>
              <span className="text-3xl">{s.ic}</span>
              <h3 className="mt-1 text-lg font-black text-indigo-900">{s.titre}</h3>
              <p className="text-[15px] text-slate-700">{s.resume}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="carte">Aucune séquence n&apos;est ouverte pour la classe pour le moment.</p>
      )}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Link to="/exerciseur" className="carte block font-black no-underline">
          🎯 Exerciseur : s&apos;entraîner sur une compétence
        </Link>
        <Link to="/dm" className="carte block font-black no-underline">
          📝 Mes devoirs maison
        </Link>
        <Link to="/tableur" className="carte block font-black no-underline">
          📊 Tableur : feuille libre
        </Link>
      </div>
    </div>
  );
}
