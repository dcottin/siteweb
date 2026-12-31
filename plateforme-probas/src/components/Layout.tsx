import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../app/contexte';
import { FILIERES } from '../data/filieres';

export default function Layout({ children }: { children: ReactNode }) {
  const a = useApp();
  const nav = useNavigate();
  const p = a.profil;
  const liens: [string, string][] = !p
    ? []
    : p.role === 'teacher'
      ? [
          ['/prof', 'Tableau de bord'],
          ['/prof/classes', 'Classes'],
          ['/prof/activation', 'Activation'],
          ['/prof/dm', 'DM'],
          ['/prof/apercu', 'Aperçu élève'],
          ['/tableur', 'Tableur']
        ]
      : [
          ['/eleve', 'Mes séquences'],
          ['/exerciseur', 'Exerciseur'],
          ['/dm', 'Mes DM'],
          ['/acquis', 'Mes acquis'],
          ['/tableur', 'Tableur']
        ];
  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-30 border-b border-indigo-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2">
          <Link to="/" className="flex items-center gap-2 font-black text-indigo-800 no-underline">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-700 font-serif text-lg text-yellow-300 italic">P</span>
            <span>Probabilités Bac Pro</span>
          </Link>
          <nav className="order-3 flex w-full gap-1 overflow-x-auto pb-1 text-[15px] sm:order-none sm:w-auto sm:flex-1" aria-label="Menu principal">
            {liens.map(([to, t]) => (
              <NavLink key={to} to={to} end={to === '/prof'} className={({ isActive }) => `rounded-lg px-2.5 py-1.5 font-bold whitespace-nowrap no-underline ${isActive ? 'bg-indigo-100 text-indigo-800' : 'text-slate-700'}`}>
                {t}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 text-sm">
            {a.demo && <span className="rounded-md bg-amber-100 px-2 py-0.5 font-bold whitespace-nowrap text-amber-800">Démo</span>}
            {p?.role === 'teacher' && (
              <select aria-label="Filière de l'aperçu" className="max-w-[9rem] rounded-md border border-indigo-200 px-1 py-1 text-sm" value={a.filiere} onChange={(e) => a.setFiliereApercu(e.target.value as never)}>
                {FILIERES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.ic} {f.court}
                  </option>
                ))}
              </select>
            )}
            {p && (
              <button
                type="button"
                className="btn sec petit whitespace-nowrap"
                onClick={async () => {
                  await a.deconnecter();
                  nav('/connexion');
                }}
              >
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>
      {a.erreur && (
        <div className="no-print mx-auto mt-2 max-w-3xl rounded-lg bg-red-50 px-3 py-2 font-bold text-red-800" role="alert">
          {a.erreur}{' '}
          <button className="underline" onClick={() => a.setErreur(null)}>
            Fermer
          </button>
        </div>
      )}
      <main className="mx-auto max-w-[1500px] px-3 py-4 sm:px-5">{children}</main>
    </div>
  );
}
