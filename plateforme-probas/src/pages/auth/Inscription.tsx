import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';

export default function Inscription() {
  const a = useApp();
  const nav = useNavigate();
  const [f, setF] = useState({ prenom: '', nom: '', email: '', motDePasse: '', code: '', professeur: false });
  const [msg, setMsg] = useState<string | null>(null);
  const [occupe, setOccupe] = useState(false);
  if (a.profil) return <Navigate to="/" replace />;
  const ch = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: k === 'professeur' ? e.target.checked : e.target.value });
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-3 text-2xl font-black">Créer un compte</h1>
      <form
        className="carte"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!a.service) return;
          setOccupe(true);
          setMsg(null);
          try {
            const p = await a.service.inscription(f);
            await a.connecter(p);
            nav('/');
          } catch (err) {
            setMsg((err as Error).message);
          } finally {
            setOccupe(false);
          }
        }}
      >
        <label className="lbl" htmlFor="prenom">
          Prénom
        </label>
        <input id="prenom" className="champ-form" required maxLength={60} autoComplete="given-name" value={f.prenom} onChange={ch('prenom')} />
        <label className="lbl" htmlFor="nom">
          Nom (ou initiale)
        </label>
        <input id="nom" className="champ-form" required maxLength={60} autoComplete="family-name" value={f.nom} onChange={ch('nom')} />
        <label className="lbl" htmlFor="email">
          Adresse e-mail
        </label>
        <input id="email" className="champ-form" type="email" required autoComplete="email" value={f.email} onChange={ch('email')} />
        <label className="lbl" htmlFor="mdp">
          Mot de passe (8 caractères ou plus)
        </label>
        <input id="mdp" className="champ-form" type="password" required minLength={8} autoComplete="new-password" value={f.motDePasse} onChange={ch('motDePasse')} />
        {!f.professeur && (
          <>
            <label className="lbl" htmlFor="code">
              Code classe (donné par le professeur)
            </label>
            <input id="code" className="champ-form uppercase" required maxLength={10} value={f.code} onChange={ch('code')} />
          </>
        )}
        <label className="mt-3 flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={f.professeur} onChange={ch('professeur')} /> Je suis professeur
        </label>
        {f.professeur && !a.demo && <p className="mt-1 text-sm text-slate-600">Le compte devient « professeur » une fois validé par l&apos;administrateur du site (voir DEPLOIEMENT.md).</p>}
        {msg && (
          <p className="mt-2 font-bold text-red-700" role="alert">
            {msg}
          </p>
        )}
        <button className="btn mt-4 w-full" disabled={occupe}>
          Créer le compte
        </button>
        <p className="mt-3 text-center text-sm text-slate-600">
          Les données servent uniquement au suivi en classe. Elles sont supprimées en fin d&apos;année par le professeur. <Link to="/connexion">Déjà inscrit ?</Link>
        </p>
      </form>
    </div>
  );
}
