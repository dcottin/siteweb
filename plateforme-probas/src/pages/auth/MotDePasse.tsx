import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../app/contexte';

/** Choix d'un nouveau mot de passe (après le lien reçu par e-mail, ou depuis son compte). */
export default function MotDePasse() {
  const a = useApp();
  const nav = useNavigate();
  const [m, setM] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-3 text-2xl font-black">Choisir un nouveau mot de passe</h1>
      <form
        className="carte"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await a.service?.changerMotDePasse(m);
            await a.recharger();
            setMsg('Mot de passe enregistré.');
            setTimeout(() => nav('/'), 800);
          } catch (err) {
            setMsg((err as Error).message);
          }
        }}
      >
        <label className="lbl" htmlFor="n">
          Nouveau mot de passe (8 caractères ou plus)
        </label>
        <input id="n" className="champ-form" type="password" minLength={8} required autoComplete="new-password" value={m} onChange={(e) => setM(e.target.value)} />
        {msg && (
          <p className="mt-2 font-bold" role="status">
            {msg}
          </p>
        )}
        <button className="btn mt-4 w-full">Enregistrer</button>
      </form>
    </div>
  );
}
