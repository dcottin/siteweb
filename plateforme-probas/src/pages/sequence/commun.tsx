/** Outils communs aux écrans d'une séquence : données, état d'avancement, plan toujours en haut. */
import type { ReactNode } from 'react';
import { Link, NavLink, Navigate, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { defSequence, infoSequence, type SequenceInfo } from '../../content/index';
import type { SequenceDef } from '../../engine/registre';
import { prerequisAcquis } from '../../engine/sequence';
import { cleProgression, type ProgActivite, type ProgControle, type ProgCours, type ProgSerie } from '../../services/progression';

export interface EtapePlan {
  id: string;
  to: string;
  t: string;
  ouvert: boolean;
  fait: boolean;
  partie?: number;
}

export interface CtxSequence {
  sid: string;
  info: SequenceInfo;
  seq: SequenceDef;
  plan: EtapePlan[];
  controleReussi: boolean;
  etape: (id: string) => EtapePlan | undefined;
}

export function useSequence(): CtxSequence | null {
  const { sid = '' } = useParams();
  const a = useApp();
  const info = infoSequence(sid);
  const seq = defSequence(sid);
  if (!info || !seq) return null;
  const P = (c: string) => a.prog<unknown>(c);
  const ctrl = P(cleProgression.controle(sid)) as ProgControle | undefined;
  const controleReussi = a.apercu || (!!ctrl && prerequisAcquis(ctrl.meilleure, seq));
  const base = `/sequence/${sid}`;
  const rappelsVus = ((P(cleProgression.rappels(sid)) as { vus?: number[] } | undefined)?.vus || []).length >= seq.rappels.length;
  const plan: EtapePlan[] = [
    { id: 'rappels', to: `${base}/rappels`, t: 'Rappels', ouvert: a.ouvert(`seq:${sid}`), fait: rappelsVus },
    { id: 'controle', to: `${base}/controle`, t: 'Contrôle des prérequis', ouvert: a.ouvert(`seq:${sid}`), fait: !!ctrl && prerequisAcquis(ctrl.meilleure, seq) }
  ];
  seq.parties.forEach((p, k) => {
    if (!a.ouvert(`partie:${sid}:${k}`)) return;
    const act = P(cleProgression.activite(sid, k)) as ProgActivite | undefined;
    const crs = P(cleProgression.cours(sid, k)) as ProgCours | undefined;
    const series = [1, 2, 3].map((lv) => P(cleProgression.serie(sid, k, lv)) as ProgSerie | undefined);
    const base2 = controleReussi;
    if (a.ouvert(`act:${sid}:${k}`)) plan.push({ id: `act${k}`, to: `${base}/activite/${k}`, t: `Activité ${k + 1}`, ouvert: base2, fait: !!act?.fini, partie: k });
    if (a.ouvert(`cours:${sid}:${k}`)) plan.push({ id: `cours${k}`, to: `${base}/cours/${k}`, t: `Cours ${k + 1}`, ouvert: base2, fait: !!crs?.vu, partie: k });
    if (a.ouvert(`ex:${sid}:${k}`))
      plan.push({ id: `ex${k}`, to: `${base}/exercices/${k}`, t: `Exercices ${k + 1}`, ouvert: base2 && (a.apercu || !!act?.fini || !!crs?.vu), fait: series.every((s) => s?.valide), partie: k });
  });
  if (info.niveau === '2de') plan.push({ id: 'simulation', to: `${base}/simulation`, t: 'Simulation', ouvert: controleReussi, fait: false });
  plan.push(
    { id: 'problemes', to: `${base}/problemes`, t: 'Problèmes', ouvert: controleReussi, fait: false },
    { id: 'filiere', to: `${base}/filiere`, t: 'Ma filière', ouvert: controleReussi, fait: !!(P(cleProgression.filiere(sid)) as { fini?: boolean } | undefined)?.fini },
    { id: 'jeux', to: `${base}/jeux`, t: 'Jeux de mots', ouvert: controleReussi, fait: false },
    { id: 'bilan', to: `${base}/bilan`, t: 'Bilan', ouvert: controleReussi, fait: !!(P(cleProgression.bilan(sid)) as { meilleure?: number } | undefined)?.meilleure },
    { id: 'fiche', to: `${base}/fiche`, t: 'Fiche à imprimer', ouvert: controleReussi, fait: false }
  );
  if (a.ouvert(`exo:${sid}`)) plan.push({ id: 'exerciseur', to: `/exerciseur?sequence=${sid}`, t: 'Exerciseur', ouvert: controleReussi, fait: false });
  return { sid, info, seq, plan, controleReussi, etape: (id) => plan.find((e) => e.id === id) };
}

/** Plan de la séquence : toujours en haut de l'écran, jamais dans une barre latérale. */
export function PlanSequence({ c }: { c: CtxSequence }) {
  return (
    <nav className="plan no-print" aria-label="Plan de la séquence" data-testid="plan">
      <Link to={`/sequence/${c.sid}`}>☰ Sommaire</Link>
      {c.plan.map((e) => (
        <NavLink key={e.id} to={e.to} className={({ isActive }) => `${isActive ? 'actif' : ''} ${e.fait ? 'fait' : ''} ${e.ouvert ? '' : 'ferme'}`} aria-disabled={!e.ouvert}>
          {e.ouvert ? '' : '🔒 '}
          {e.t}
        </NavLink>
      ))}
    </nav>
  );
}

/** Cadre d'un écran de séquence : plan en haut, titre, contenu ; redirige si l'étape est fermée. */
export function EcranSequence({ etape, titre, sous, children }: { etape: string; titre: string; sous?: string; children: (c: CtxSequence) => ReactNode }) {
  const c = useSequence();
  if (!c) return <Navigate to="/" replace />;
  const e = c.etape(etape);
  return (
    <div>
      <PlanSequence c={c} />
      <div className="mt-2 mb-3">
        <p className="text-sm font-extrabold tracking-wide text-indigo-700 uppercase">
          {c.info.ic} {c.info.titre}
        </p>
        <h1 className="text-2xl leading-tight font-black">{titre}</h1>
        {sous && <p className="text-slate-600">{sous}</p>}
      </div>
      {e && !e.ouvert ? <Ferme c={c} /> : children(c)}
    </div>
  );
}

function Ferme({ c }: { c: CtxSequence }) {
  return (
    <div className="carte colonne">
      <p className="font-bold">Cette étape n&apos;est pas encore ouverte.</p>
      <p>{c.controleReussi ? 'Terminer d\u2019abord l\u2019activité ou le cours de la partie.' : 'Réussir d\u2019abord le contrôle des prérequis (plus de 15 sur 20).'}</p>
      <Link className="btn mt-3" to={c.controleReussi ? `/sequence/${c.sid}` : `/sequence/${c.sid}/controle`}>
        {c.controleReussi ? 'Revenir au sommaire' : 'Aller au contrôle'}
      </Link>
    </div>
  );
}
