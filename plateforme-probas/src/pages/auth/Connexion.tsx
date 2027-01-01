import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { Mascotte } from '../../components/Mascotte';

const MOT_DE_PASSE_DEMO = 'demo';
const COMPTES_DEMO: [string, string][] = [
  ['prof@demo.fr', 'Professeur'],
  ['eleve2de@demo.fr', 'Élève de Seconde (commerce)'],
  ['eleve1re@demo.fr', 'Élève de Première (industrie)'],
  ['eleveTle@demo.fr', 'Élève de Terminale (gestion)'],
  ['eleve3e@demo.fr', 'Élève de Troisième'],
  ['eleve4e@demo.fr', 'Élève de Quatrième'],
  ['eleve5e@demo.fr', 'Élève de Cinquième'],
  ['eleve6e@demo.fr', 'Élève de Sixième']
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
    <div className="connexion">
      <div className="ouverture avec-pi">
        <Mascotte taille={130} saute />
        <div>
          <p>De la sixième à la terminale bac pro</p>
          <h1>Maths en série</h1>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(email, mdp);
        }}
      >
        <h2>Se connecter</h2>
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
        <div data-testid="comptes-demo">
          <h2>Essayer sans compte</h2>
          <p>Choisir un profil. Le travail reste sur cet appareil.</p>
          <div className="liste mt-3">
            {COMPTES_DEMO.map(([e, t]) => (
              <button key={e} type="button" className="ligne" onClick={() => go(e, MOT_DE_PASSE_DEMO)} disabled={occupe || !a.service}>
                {t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
