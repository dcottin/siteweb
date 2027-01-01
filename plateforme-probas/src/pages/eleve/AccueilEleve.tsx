import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { CATALOGUE, CATALOGUE_BREVET, estCollege } from '../../content/index';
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
  const brevet = CATALOGUE_BREVET.filter((s) => a.ouvert(`seq:${s.id}`));
  const etats = seqs.flatMap((s) => {
    const c = construireSequence(a, s.id);
    if (!c) return [];
    const S = c.plan.filter((e) => e.suivi);
    return [{ s, suite: c.plan.find((e) => e.ouvert && !e.fait), faites: S.filter((e) => e.fait).length, total: S.length }];
  });
  // le chapitre commencé le plus avancé, sinon le premier
  const courant = etats.filter((e) => e.faites && e.faites < e.total).sort((x, y) => y.faites - x.faites)[0] || etats[0];
  const autres = etats.filter((e) => e !== courant);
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
          {a.classe.nom}
          {!estCollege(a.classe.niveau) && `, ${filiere(a.classe.filiere).nom.toLowerCase()}`}
        </p>
      </div>
      <Bulle humeur={jour >= OBJECTIF_JOUR ? 'bravo' : 'content'}>{mot}</Bulle>
      {!seqs.length && <p>Aucune séquence n&apos;est ouverte pour la classe pour le moment.</p>}
      {courant && (
        <section className="chapitre" style={styleNiveau(courant.s.niveau)} data-testid={`seq-${courant.s.id}`}>
          <h2>
            <span className="picto" aria-hidden="true">
              {courant.s.ic}
            </span>
            <Link to={`/sequence/${courant.s.id}`}>{courant.s.titre}</Link>
          </h2>
          <MathText className="mt-2 max-w-[60ch]" src={courant.s.resume} />
          <Avancement faites={courant.faites} total={courant.total} />
          <div className="actions">
            {courant.suite && (
              <Link to={courant.suite.to} className="btn grand">
                <small>{courant.faites ? 'Continuer' : 'Commencer'}</small>
                {courant.suite.t}
              </Link>
            )}
            <Link to={`/sequence/${courant.s.id}`} className="sommaire">
              Voir le sommaire
            </Link>
          </div>
        </section>
      )}
      {autres.length > 0 && (
        <>
          <h2 className="titre-section">Tous les chapitres</h2>
          <div className="liste">
            {autres.map((e) => (
              <Link key={e.s.id} to={`/sequence/${e.s.id}`} className="ligne" style={styleNiveau(e.s.niveau)} data-testid={`seq-${e.s.id}`}>
                <span className="picto" aria-hidden="true">
                  {e.s.ic}
                </span>
                <span>
                  {e.s.titre}
                  <span className="detail">{e.faites ? `${e.faites} étape${e.faites > 1 ? 's' : ''} sur ${e.total}` : e.s.parties.length + ' parties'}</span>
                </span>
              </Link>
            ))}
          </div>
        </>
      )}
      {brevet.length > 0 && (
        <Link to="/brevet" className="ligne carte-ligne mt-4">
          <span className="picto" aria-hidden="true">
            🎓
          </span>
          <span>
            Automatismes du brevet
            <span className="detail">{brevet.reduce((n, s) => n + s.parties.length, 0)} automatismes, à travailler toute l&apos;année</span>
          </span>
        </Link>
      )}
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
