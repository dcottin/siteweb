import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { corrigeVisible, essaisRestants, noter, nouvelleCopie, questionOuverte, rendre, repondre, sujetDm, type Copie, type Devoir } from '../../dm/devoirs';
import QuestionView from '../../components/QuestionView';
import MathText from '../../components/MathText';
import { Bulle } from '../../components/Mascotte';
import Chargement from '../../components/Chargement';
import { nf } from '../../engine/format';


export default function FaireDM() {
  const { id = '' } = useParams();
  const a = useApp();
  const [dm, setDm] = useState<Devoir | null>(null);
  const [copie, setCopie] = useState<Copie | null>(null);
  const [k, setK] = useState(0);
  const [confirmer, setConfirmer] = useState(false);
  const copieRef = useRef<Copie | null>(null);
  useEffect(() => {
    if (!a.service || !a.classe || !a.profil) return;
    const s = a.service,
      p = a.profil;
    s.devoirsEleve(a.classe.id)
      .then(async (D) => {
        const d = D.find((x) => x.id === id) || null;
        setDm(d);
        if (d) {
          const c = (await s.copie(d.id, p.id)) || nouvelleCopie(d, p.id, new Date().toISOString());
          copieRef.current = c;
          setCopie(c);
        }
      })
      .catch((e) => a.setErreur(e.message));
  }, [a.service, a.classe, a.profil, id]); // eslint-disable-line react-hooks/exhaustive-deps
  const sujet = useMemo(() => (dm && a.profil ? sujetDm(dm, a.profil.id, a.filiere) : []), [dm, a.profil, a.filiere]);
  if (!dm || !copie) return <Chargement />;
  const now = new Date().toISOString();
  const rendue = copie.statut === 'rendu';
  const corrige = corrigeVisible(dm, copie, now);
  const res = noter(dm, copie);
  const q = sujet[k];
  const sauver = async (c: Copie) => {
    copieRef.current = c;
    setCopie(c);
    try {
      await a.service!.enregistrerCopie(c);
    } catch (e) {
      a.setErreur((e as Error).message);
    }
  };
  return (
    <div>
      <div className="colonne mb-3">
        <Link to="/dm" className="retour">
          Mes DM
        </Link>
        <h1 className="text-2xl font-black">{dm.titre}</h1>
        {dm.consignes && <MathText className="text-slate-700" src={dm.consignes} />}
        <p className="mt-1 text-slate-600">
          À rendre avant le {new Date(dm.limite).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })} ({dm.essais} essai{dm.essais > 1 ? 's' : ''} par question). Le travail est enregistré automatiquement.
        </p>
      </div>
      <nav className="plan colonne" aria-label="Questions du devoir">
        {sujet.map((x, i) => {
          const r = copie.reponses[i];
          return (
            <button key={i} type="button" data-ferme={questionOuverte(dm, sujet, copie, i) ? undefined : ''} onClick={() => setK(i)} className={k === i ? 'actif' : ''}>
              Question {i + 1}
              <span className="block text-sm font-normal">{r ? (corrige ? (r.ok ? 'juste' : r.part ? 'en partie juste' : 'faux') : 'répondu') : `${x.item.points} pt${x.item.points > 1 ? 's' : ''}`}</span>
            </button>
          );
        })}
      </nav>
      {q && !questionOuverte(dm, sujet, copie, k) && (
        <div className="colonne">
          <Bulle humeur="reflechit">Cette question fait partie d&apos;un exercice. Elle s&apos;ouvre quand les questions précédentes de l&apos;exercice sont terminées.</Bulle>
          <button type="button" className="btn mt-3" onClick={() => setK(sujet.findIndex((x, j) => x.groupe === q.groupe && essaisRestants(dm, copie, j) > 0))}>
            Aller à la question à faire
          </button>
        </div>
      )}
      {q && questionOuverte(dm, sujet, copie, k) && (
        <QuestionView
          key={`${k}:${copie.devoirId}`}
          q={q.question}
          intro={q.intro}
          introFig={q.introFig}
          precedentes={q.precedentes}
          aides={q.aides}
          numero={`Question ${k + 1} : ${q.titre}`}
          essais={dm.essais}
          lectureSeule={rendue || essaisRestants(dm, copie, k) <= 0}
          deja={copie.reponses[k]?.essais}
          correction={corrige}
          tolerance={dm.tolerance || undefined}
          onEssai={(rep) => {
            const c = copieRef.current!;
            const r = repondre(dm, sujet, c, k, rep, new Date().toISOString());
            if (r.accepte) sauver(r.copie);
          }}
          onSuivant={k + 1 < sujet.length ? () => setK(k + 1) : undefined}
          labelSuivant="Question suivante"
        />
      )}
      <div className="colonne mt-6 border-t border-slate-300 pt-5">
        {rendue ? (
          <div className="carte border-2 border-green-200" data-testid="dm-rendu">
            <p className="font-black">Devoir rendu le {new Date(copie.renduLe!).toLocaleString('fr-FR')}.</p>
            {corrige ? (
              <p className="mt-1 text-xl font-black">
                Note : {nf(res.note)} / 20
              </p>
            ) : (
              <p>La correction et la note seront visibles après la date limite.</p>
            )}
            {copie.appreciation && corrige && <p className="mt-1">Appréciation : {copie.appreciation}</p>}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {!confirmer ? (
              <button type="button" className="btn sec" onClick={() => setConfirmer(true)}>
                Rendre le devoir
              </button>
            ) : (
              <>
                <span className="font-bold">
                  {sujet.length - Object.keys(copie.reponses).length > 0 ? `${sujet.length - Object.keys(copie.reponses).length} question(s) sans réponse. ` : ''}Une fois rendu, le devoir ne peut plus être modifié.
                </span>
                <button type="button" className="btn ok" onClick={() => sauver(rendre(copieRef.current!, new Date().toISOString()))}>
                  Confirmer le rendu
                </button>
                <button type="button" className="btn sec" onClick={() => setConfirmer(false)}>
                  Annuler
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
