import { lazy, Suspense, type ReactNode } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './app/contexte';
import Layout from './components/Layout';
import Connexion from './pages/auth/Connexion';
import Inscription from './pages/auth/Inscription';
import MotDePasse from './pages/auth/MotDePasse';
import AccueilEleve from './pages/eleve/AccueilEleve';
import Sommaire from './pages/sequence/Sommaire';
import Rappels from './pages/sequence/Rappels';
import Controle from './pages/sequence/Controle';
import Activite from './pages/sequence/Activite';
import Cours from './pages/sequence/Cours';
import Exercices from './pages/sequence/Exercices';
import Problemes from './pages/sequence/Problemes';
import SeanceFiliere from './pages/sequence/SeanceFiliere';
import Simulation from './pages/sequence/Simulation';
import Jeux from './pages/sequence/Jeux';
import Bilan from './pages/sequence/Bilan';
import Fiche from './pages/sequence/Fiche';
import Exerciseur from './pages/eleve/Exerciseur';
import MesDM from './pages/eleve/MesDM';
import FaireDM from './pages/eleve/FaireDM';
import MesAcquis from './pages/eleve/MesAcquis';
import Brevet from './pages/eleve/Brevet';
import Chargement from './components/Chargement';

const FeuilleLibre = lazy(() => import('./pages/FeuilleLibre'));
const Prof = lazy(() => import('./pages/prof/routes'));

function Garde({ role, children }: { role?: 'student' | 'teacher'; children: ReactNode }) {
  const { profil, pret } = useApp();
  if (!pret) return <Chargement />;
  if (!profil) return <Navigate to="/connexion" replace />;
  if (role && profil.role !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function Accueil() {
  const { profil, pret } = useApp();
  if (!pret) return <Chargement />;
  if (!profil) return <Navigate to="/connexion" replace />;
  return <Navigate to={profil.role === 'teacher' ? '/prof' : '/eleve'} replace />;
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <Suspense fallback={<Chargement />}>
            <Routes>
              <Route path="/" element={<Accueil />} />
              <Route path="/connexion" element={<Connexion />} />
              <Route path="/inscription" element={<Inscription />} />
              <Route path="/mot-de-passe" element={<MotDePasse />} />
              <Route path="/eleve" element={<Garde role="student"><AccueilEleve /></Garde>} />
              <Route path="/sequence/:sid" element={<Garde><Sommaire /></Garde>} />
              <Route path="/sequence/:sid/rappels" element={<Garde><Rappels /></Garde>} />
              <Route path="/sequence/:sid/controle" element={<Garde><Controle /></Garde>} />
              <Route path="/sequence/:sid/activite/:k" element={<Garde><Activite /></Garde>} />
              <Route path="/sequence/:sid/cours/:k" element={<Garde><Cours /></Garde>} />
              <Route path="/sequence/:sid/exercices/:k" element={<Garde><Exercices /></Garde>} />
              <Route path="/sequence/:sid/exercices/:k/:lv" element={<Garde><Exercices /></Garde>} />
              <Route path="/sequence/:sid/problemes" element={<Garde><Problemes /></Garde>} />
              <Route path="/sequence/:sid/filiere" element={<Garde><SeanceFiliere /></Garde>} />
              <Route path="/sequence/:sid/simulation" element={<Garde><Simulation /></Garde>} />
              <Route path="/sequence/:sid/jeux" element={<Garde><Jeux /></Garde>} />
              <Route path="/sequence/:sid/bilan" element={<Garde><Bilan /></Garde>} />
              <Route path="/sequence/:sid/fiche" element={<Garde><Fiche /></Garde>} />
              <Route path="/brevet" element={<Garde><Brevet /></Garde>} />
              <Route path="/exerciseur" element={<Garde><Exerciseur /></Garde>} />
              <Route path="/tableur" element={<Garde><FeuilleLibre /></Garde>} />
              <Route path="/dm" element={<Garde role="student"><MesDM /></Garde>} />
              <Route path="/dm/:id" element={<Garde role="student"><FaireDM /></Garde>} />
              <Route path="/acquis" element={<Garde role="student"><MesAcquis /></Garde>} />
              <Route path="/prof/*" element={<Garde role="teacher"><Prof /></Garde>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
}
