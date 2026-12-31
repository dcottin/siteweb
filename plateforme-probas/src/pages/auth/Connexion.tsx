import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { MOT_DE_PASSE_DEMO } from '../../services/demo';

const COMPTES_DEMO: [string, string][] = [
  ['prof@demo.fr', 'Professeur'],
  ['eleve2de@demo.fr', 'Élève de Seconde (commerce)'],
  ['eleve1re@demo.fr', 'Élève de Première (industrie)'],
  ['eleveTle@demo.fr', 'Élève de Terminale (gestion)']
];

export default function Connexion() {
  const a = useApp();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [mdp, setMdp] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [occupe, setOccupe] = useState(false);
  if (a.profil) return <Navigate to="/" replace />;
  const go = async (e: string, m: string) => {
    if (!a.service) return;
    setOccupe(true);
    setMsg(null);
    try {
      const p = await a.service.connexion(e, m);
      await a.connecter(p);
      nav('/');
    } catch (err) {
      setMsg((err as Error).message);
    } finally {
      setOccupe(false);
    }
  };
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-3 text-2xl font-black">Se connecter</h1>
      <form
        className="carte"
        onSubmit={(e) => {
          e.preventDefault();
          go(email, mdp);
        }}
      >
        <label className="lbl" htmlFor="email">
          Adresse e-mail
        </label>
        <input id="email" className="champ-form" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="lbl" htmlFor="mdp">
          Mot de passe
        </label>
        <input id="mdp" className="champ-form" type="password" autoComplete="current-password" required value={mdp} onChange={(e) => setMdp(e.target.value)} />
        {msg && (
          <p className="mt-2 font-bold text-red-700" role="alert">
            {msg}
          </p>
        )}
        <button className="btn mt-4 w-full" disabled={occupe}>
          Se connecter
        </button>
        <p className="mt-3 text-center">
          Pas encore de compte ? <Link to="/inscription">S&apos;inscrire avec le code classe</Link>
        </p>
      </form>
      {a.demo && (
        <div className="carte mt-4" data-testid="comptes-demo">
          <h2 className="font-black">Mode démo : comptes prêts à l&apos;emploi</h2>
          <p className="text-sm text-slate-600">Les données restent dans ce navigateur. Mot de passe de tous les comptes : « {MOT_DE_PASSE_DEMO} ».</p>
          <div className="mt-2 grid gap-2">
            {COMPTES_DEMO.map(([e, t]) => (
              <button key={e} type="button" className="btn sec" onClick={() => go(e, MOT_DE_PASSE_DEMO)} disabled={occupe}>
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
