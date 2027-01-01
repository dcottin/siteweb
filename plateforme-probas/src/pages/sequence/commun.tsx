/** Outils communs aux écrans d'une séquence : données, état d'avancement, plan toujours en haut. */
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, Navigate, useLocation, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { defSequence, estCollege, infoSequence, type SequenceInfo } from '../../content/index';
import type { SequenceDef } from '../../engine/registre';
import { prerequisAcquis } from '../../engine/sequence';
import { cleProgression, type ProgActivite, type ProgControle, type ProgCours, type ProgSerie } from '../../services/progression';
import { Bulle } from '../../components/Mascotte';

export interface EtapePlan {
  id: string;
  to: string;
  t: string;
  ouvert: boolean;
  fait: boolean;
  partie?: number;
  /** étape dont l'élève peut venir à bout (les autres ne comptent pas dans l'avancement) */
  suivi?: boolean;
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
  return construireSequence(useApp(), sid);
}

/** Étapes d'une séquence et avancement de l'élève (aussi utilisé par l'accueil pour « Continuer »). */
export function construireSequence(a: ReturnType<typeof useApp>, sid: string): CtxSequence | null {
  const info = infoSequence(sid);
  const seq = defSequence(sid);
  if (!info || !seq) return null;
  const P = (c: string) => a.prog<unknown>(c);
  const ctrl = P(cleProgression.controle(sid)) as ProgControle | undefined;
  const controleReussi = a.apercu || !!info.brevet || (!!ctrl && prerequisAcquis(ctrl.meilleure, seq));
  const base = `/sequence/${sid}`;
  const rappelsVus = ((P(cleProgression.rappels(sid)) as { vus?: number[] } | undefined)?.vus || []).length >= seq.rappels.length;
  const plan: EtapePlan[] = info.brevet ? [] : [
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
  if (sid === 'probas-2de') plan.push({ id: 'simulation', to: `${base}/simulation`, t: 'Simulation', ouvert: controleReussi, fait: false });
  if (!info.brevet) plan.push(
    { id: 'problemes', to: `${base}/problemes`, t: 'Problèmes', ouvert: controleReussi, fait: false },
    ...(estCollege(info.niveau) ? [] : [{ id: 'filiere', to: `${base}/filiere`, t: 'Ma filière', ouvert: controleReussi, fait: !!(P(cleProgression.filiere(sid)) as { fini?: boolean } | undefined)?.fini }]),
    { id: 'jeux', to: `${base}/jeux`, t: 'Jeux de mots', ouvert: controleReussi, fait: false },
    { id: 'bilan', to: `${base}/bilan`, t: 'Bilan', ouvert: controleReussi, fait: !!(P(cleProgression.bilan(sid)) as { meilleure?: number } | undefined)?.meilleure }
  );
  plan.push({ id: 'fiche', to: `${base}/fiche`, t: 'Fiche à imprimer', ouvert: controleReussi, fait: false });
  if (a.ouvert(`exo:${sid}`)) plan.push({ id: 'exerciseur', to: `/exerciseur?sequence=${sid}`, t: 'Exerciseur', ouvert: controleReussi, fait: false });
  const LIBRES = ['simulation', 'problemes', 'jeux', 'fiche', 'exerciseur'];
  plan.forEach((e) => (e.suivi = !LIBRES.includes(e.id)));
  return { sid, info, seq, plan, controleReussi, etape: (id) => plan.find((e) => e.id === id) };
}

/** Couleur de chaque niveau, la même que dans « Maths en série ». */
export const COULEUR_NIVEAU: Record<string, [string, string]> = { '6e': ['#0B7A8C', '#075968'], '5e': ['#6741D9', '#4C2EA6'], '4e': ['#B8489B', '#8A3173'], '3e': ['#1971C2', '#115293'], '2de': ['#0B8F6B', '#08704F'], '1re': ['#D9480F', '#A93609'], tle: ['#C2255C', '#951A45'] };
export const styleNiveau = (niveau: string) => {
  const [c, ombre] = COULEUR_NIVEAU[niveau.toLowerCase()] || COULEUR_NIVEAU['2de'];
  return { '--c': c, '--c2': ombre } as CSSProperties;
};

/** Barre d'avancement de la séquence. */
export function Avancement({ faites, total }: { faites: number; total: number }) {
  return (
    <div className="avancement">
      <progress className="avance" max={Math.max(1, total)} value={faites} aria-label="Avancement de la séquence" />
      <span>
        {faites} étape{faites > 1 ? 's' : ''} sur {total}
      </span>
    </div>
  );
}

/** Plan de la séquence : toujours en haut de l'écran, jamais dans une barre latérale. Étapes groupées par partie. */
export function PlanSequence({ c }: { c: CtxSequence }) {
  const ref = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  // sur téléphone, l'étape en cours est amenée au milieu du plan
  useEffect(() => {
    const nav = ref.current;
    const actif = nav?.querySelector<HTMLElement>('.actif');
    if (nav && actif) nav.scrollLeft = actif.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft - (nav.clientWidth - actif.offsetWidth) / 2;
  }, [pathname]);
  const groupes: { t: string; E: EtapePlan[] }[] = [
    { t: 'Pour commencer', E: c.plan.filter((e) => ['rappels', 'controle'].includes(e.id)) },
    ...c.seq.parties.map((_, k) => ({ t: c.info.brevet ? `${k + 1}` : `Partie ${k + 1}`, E: c.plan.filter((e) => e.partie === k) })),
    { t: 'Pour finir', E: c.plan.filter((e) => e.partie === undefined && !['rappels', 'controle', 'exerciseur'].includes(e.id)) }
  ];
  return (
    <nav ref={ref} className="plan-seq no-print" aria-label="Plan de la séquence" data-testid="plan">
      <div className="groupe">
        <span className="nom">Séquence</span>
        <div>
          <NavLink end to={`/sequence/${c.sid}`} className={({ isActive }) => (isActive ? 'actif' : '')}>
            Sommaire
          </NavLink>
        </div>
      </div>
      {groupes
        .filter((g) => g.E.length)
        .map((g) => (
          <div key={g.t} className="groupe">
            <span className="nom">{g.t}</span>
            <div>
            {g.E.map((e) => (
              <NavLink key={e.id} to={e.to} aria-label={e.t} className={({ isActive }) => `${isActive ? 'actif' : ''} ${e.fait ? 'fait' : ''} ${e.ouvert ? '' : 'ferme'}`} aria-disabled={!e.ouvert} tabIndex={e.ouvert ? undefined : -1}>
                {COURT[e.id] || e.t.replace(/ \d$/, '')}
              </NavLink>
            ))}
            </div>
          </div>
        ))}
    </nav>
  );
}
const COURT: Record<string, string> = { controle: 'Contrôle', filiere: 'Filière', jeux: 'Jeux', fiche: 'Fiche' };

/** Cadre d'un écran de séquence : plan en haut, titre, contenu ; redirige si l'étape est fermée. */
export function EcranSequence({ etape, titre, sous, children }: { etape: string; titre: string; sous?: string | ((c: CtxSequence) => string | undefined); children: (c: CtxSequence) => ReactNode }) {
  const c = useSequence();
  if (!c) return <Navigate to="/" replace />;
  const e = c.etape(etape);
  const s = typeof sous === 'function' ? sous(c) : sous;
  return (
    <div style={styleNiveau(c.info.niveau)}>
      <PlanSequence c={c} />
      <div className="tete">
        <h1>{titre}</h1>
        {s && <p>{s}</p>}
      </div>
      {e && !e.ouvert ? <Ferme c={c} /> : children(c)}
    </div>
  );
}

function Ferme({ c }: { c: CtxSequence }) {
  return (
    <div className="colonne">
      <Bulle humeur="reflechit">{c.controleReussi ? 'Cette étape s\u2019ouvre après l\u2019activité ou le cours de la partie.' : 'Cette étape s\u2019ouvre après le contrôle des prérequis, avec plus de 15 sur 20.'}</Bulle>
      <Link className="btn mt-3" to={c.controleReussi ? `/sequence/${c.sid}` : `/sequence/${c.sid}/controle`}>
        {c.controleReussi ? 'Revenir au sommaire' : 'Aller au contrôle'}
      </Link>
    </div>
  );
}
