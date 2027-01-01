import { useEffect, useRef, type ReactNode } from 'react';
import { surveillerTableaux } from '../app/tableaux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../app/contexte';
import { CATALOGUE_BREVET } from '../content/index';
import { FILIERES } from '../data/filieres';
import { Compteurs, Mascotte } from './Mascotte';
import { OBJECTIF_JOUR, regularite, xp, xpDuJour } from '../pages/eleve/stats';

export default function Layout({ children }: { children: ReactNode }) {
  const a = useApp();
  const nav = useNavigate();
  const page = useRef<HTMLElement>(null);
  useEffect(() => (page.current ? surveillerTableaux(page.current) : undefined), []);
  const p = a.profil;
  const liens: [string, string, string][] = !p
    ? []
    : p.role === 'teacher'
      ? [
          ['/prof', 'Accueil', '🏠'],
          ['/prof/classes', 'Classes', '👥'],
          ['/prof/activation', 'Activation', '🔓'],
          ['/prof/dm', 'DM', '📝'],
          ['/prof/apercu', 'Aperçu', '👀'],
          ['/tableur', 'Tableur', '📊']
        ]
      : [
          ['/eleve', 'Chapitres', '🧭'],
          ...(CATALOGUE_BREVET.some((s) => a.ouvert(`seq:${s.id}`)) ? [['/brevet', 'Brevet', '🎓'] as [string, string, string]] : []),
          ['/exerciseur', 'Exerciseur', '🎯'],
          ['/dm', 'Mes DM', '📝'],
          ['/acquis', 'Acquis', '🏅'],
          ['/tableur', 'Tableur', '📊']
        ];
  return (
    <div className="min-h-screen">
      <header className="entete no-print">
        <div className="large">
          <Link to="/" className="marque" aria-label="Maths en série, accueil">
            <span className="rond">
              <Mascotte taille={44} />
            </span>
            <span className="nom-site">
              Maths <span>en série</span>
            </span>
          </Link>
          {p && (
            <nav aria-label="Menu principal">
              {liens.map(([to, t, ic]) => (
                <NavLink key={to} to={to} end={to === '/prof'} className={({ isActive }) => (isActive ? 'actif' : '')}>
                  <span className="ic" aria-hidden="true">
                    {ic}
                  </span>
                  {t}
                </NavLink>
              ))}
            </nav>
          )}
          {p && (
            <div className="compte">
              {p.role === 'student' && a.classe && <Compteurs serie={regularite(a.tentatives).serie} points={xp(a.tentatives)} jour={xpDuJour(a.tentatives)} objectif={OBJECTIF_JOUR} />}
              {p.role === 'teacher' && (
                <select aria-label="Filière de l'aperçu" value={a.filiere} onChange={(e) => a.setFiliereApercu(e.target.value as never)}>
                  {FILIERES.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.court}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={async () => {
                  await a.deconnecter();
                  nav('/connexion');
                }}
              >
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </header>
      {a.demo && p && <p className="bandeau-demo no-print">Démo : le travail reste sur cet appareil.</p>}
      {a.erreur && (
        <div className="no-print mx-auto mt-2 max-w-3xl rounded-lg bg-red-50 px-3 py-2 font-bold text-red-800" role="alert">
          {a.erreur}{' '}
          <button className="underline" onClick={() => a.setErreur(null)}>
            Fermer
          </button>
        </div>
      )}
      <main ref={page} className="large">{children}</main>
    </div>
  );
}
