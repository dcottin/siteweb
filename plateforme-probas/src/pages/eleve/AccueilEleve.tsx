import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { CATALOGUE } from '../../content/index';
import { filiere } from '../../data/filieres';
import { Avancement, construireSequence, styleNiveau } from '../sequence/commun';
import MathText from '../../components/MathText';
import { OBJECTIF_JOUR, regularite, xp, xpDuJour } from './stats';
import { Bulle, Picto } from '../../components/Mascotte';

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
  const points = xp(a.tentatives);
  const jour = xpDuJour(a.tentatives);
  const mot =
    jour >= OBJECTIF_JOUR
      ? `Objectif du jour atteint : ${jour} points. Bravo !`
      : jour
        ? `Encore ${OBJECTIF_JOUR - jour} points pour atteindre l\u2019objectif du jour.`
        : r.serie
          ? `Série de ${r.serie} jour${r.serie > 1 ? 's' : ''}. Un exercice aujourd\u2019hui suffit pour la garder.`
          : 'Une activité peut être interrompue, puis reprise plus tard au même endroit.';
  return (
    <div className="page">
      <div className="tete">
        <h1>Bonjour {a.profil?.prenom}</h1>
        <p>
          {a.classe.nom}, {filiere(a.classe.filiere).nom.toLowerCase()}
        </p>
      </div>
      <Bulle humeur={jour >= OBJECTIF_JOUR ? 'bravo' : 'content'}>{mot}</Bulle>
      {!seqs.length && <p>Aucune séquence n&apos;est ouverte pour la classe pour le moment.</p>}
      {seqs.map((s) => {
        const c = construireSequence(a, s.id);
        const suite = c?.plan.find((e) => e.ouvert && !e.fait);
        const faites = c?.plan.filter((e) => e.suivi && e.fait).length || 0;
        return (
          <section key={s.id} className="chapitre" style={styleNiveau(s.niveau)} data-testid={`seq-${s.id}`}>
            <h2>
              <span className="picto" aria-hidden="true">
                🎲
              </span>
              <Link to={`/sequence/${s.id}`}>{s.titre}</Link>
            </h2>
            <MathText className="mt-2 max-w-[60ch]" src={s.resume} />
            {c && <Avancement faites={faites} total={c.plan.filter((e) => e.suivi).length} />}
            <div className="actions">
              {suite && (
                <Link to={suite.to} className="btn grand">
                  <small>{faites ? 'Continuer' : 'Commencer'}</small>
                  {suite.t}
                </Link>
              )}
              <Link to={`/sequence/${s.id}`} className="sommaire">
                Voir le sommaire
              </Link>
            </div>
          </section>
        );
      })}
      <div className="liste mt-8">
        <Link to="/dm" className="ligne">
          <Picto id="controle" />
          <span>
            Devoirs maison
            <span className="detail">À faire, en cours et rendus</span>
          </span>
        </Link>
        <Link to="/exerciseur" className="ligne">
          <Picto id="exerciseur" />
          <span>
            Exerciseur
            <span className="detail">S&apos;entraîner sur une seule compétence, autant que voulu</span>
          </span>
        </Link>
        <Link to="/acquis" className="ligne">
          <span className="picto" aria-hidden="true">
            🏅
          </span>
          <span>
            Mes acquis
            <span className="detail">{points ? `${points} points, ${r.serie} jour${r.serie > 1 ? 's' : ''} de suite` : 'Se remplit au fil des exercices'}</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
