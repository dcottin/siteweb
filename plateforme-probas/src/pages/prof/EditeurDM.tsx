import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { defSequence, sequencesDe } from '../../content/index';
import ChoixSequence from '../../components/ChoixSequence';
import { competence, competencesSequence } from '../../exerciseur/moteur';
import { EXOS_TABLEUR } from '../../tableur/exercices';
import { NIV, SEQX } from '../../engine/registre';
import ChoixExercicesDM from './ChoixExercicesDM';
import { cleItem, groupeItem, problemeDe, sujetDm, type Devoir, type ItemDm } from '../../dm/devoirs';
import { nouvelId } from '../../services/types';
import MathText, { Figure } from '../../components/MathText';
import { solution } from '../../engine/questions';
import { nf } from '../../engine/format';

const versLocal = (iso: string) => {
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

type Mode = 'exercices' | 'competence' | 'tableur';

function AjoutItem({ onAjout, onRetrait, deja, filiere, depart }: { onAjout: (L: ItemDm[]) => void; onRetrait: (L: ItemDm[]) => void; deja: ItemDm[]; filiere: string; depart: { sid: string; partie: number; lv: number } }) {
  const [type, setType] = useState<Mode>('exercices');
  const [sid, setSid] = useState(depart.sid);
  const comps = useMemo(() => competencesSequence(sid), [sid]);
  const [comp, setComp] = useState('');
  const [lv, setLv] = useState(1);
  const [pts, setPts] = useState(2);
  const [exo, setExo] = useState(EXOS_TABLEUR[0].id);
  const c = comp || comps[0]?.id;
  return (
    <div className="rounded border border-dashed border-indigo-200 p-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['exercices', 'Exercices de la séquence'],
            ['competence', 'Générateur de l\u2019exerciseur'],
            ['tableur', 'Exercice tableur']
          ] as const
        ).map(([t, l]) => (
          <button key={t} type="button" className={`btn petit ${type === t ? '' : 'sec'}`} onClick={() => setType(t)}>
            {l}
          </button>
        ))}
      </div>
      {type === 'exercices' ? (
        <ChoixExercicesDM depart={depart} filiere={filiere} deja={deja} onAjout={onAjout} onRetrait={onRetrait} />
      ) : (
        <>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {type === 'competence' && (
              <>
                <label className="block">
                  <span className="lbl">Séquence</span>
                  <ChoixSequence valeur={sid} onChange={(v) => (setSid(v), setComp(''))} />
                </label>
                <label className="block">
                  <span className="lbl">Compétence</span>
                  <select className="champ-form" value={c} onChange={(e) => setComp(e.target.value)}>
                    {comps.map((k) => (
                      <option key={k.id} value={k.id}>
                        Partie {k.partie + 1} : {k.titre}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
            {type === 'tableur' && (
              <label className="block sm:col-span-2">
                <span className="lbl">Exercice</span>
                <select className="champ-form" value={exo} onChange={(e) => setExo(e.target.value)}>
                  {EXOS_TABLEUR.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.niveau}, {e.titre}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="block">
              <span className="lbl">Difficulté</span>
              <select className="champ-form" value={lv} onChange={(e) => setLv(Number(e.target.value))}>
                {[1, 2, 3].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="lbl">Points</span>
              <input type="number" min={0.5} max={20} step={0.5} className="champ-form" value={pts} onChange={(e) => setPts(Number(e.target.value))} />
            </label>
          </div>
          <button type="button" className="btn mt-3" onClick={() => onAjout([type === 'competence' ? { type, competence: c!, lv, points: pts } : { type, exo, lv, points: pts }])}>
            Ajouter au DM
          </button>
        </>
      )}
    </div>
  );
}

const libelle = (it: ItemDm) => {
  switch (it.type) {
    case 'competence':
      return `Exerciseur : ${competence(it.competence)?.titre || it.competence}, difficulté ${it.lv}`;
    case 'tableur':
      return `Tableur : ${EXOS_TABLEUR.find((e) => e.id === it.exo)?.titre}, difficulté ${it.lv}`;
    case 'probleme':
      return `Problème : ${problemeDe(it.pb, 'commun')?.t || it.pb}`;
    case 'exercice':
      return `${SEQX[it.serie]?.t || it.serie}, niveau ${it.lv} : exercice${it.source === 'filiere' ? ' de la filière' : ''}`;
    default:
      return `${SEQX[it.serie]?.t || it.serie}, niveau ${NIV[it.serie]?.[it.i]} : `;
  }
};

/** Questions courtes qui se suivent dans une même série : une seule ligne, comme un exercice à plusieurs questions. */
const groupeLigne = (it: ItemDm): string | undefined => (it.type === 'serie' ? `courtes:${it.serie}:${NIV[it.serie]?.[it.i]}:${it.points}` : groupeItem(it));
const compte = (it: ItemDm, n: number): string => (it.type === 'serie' ? (n > 1 ? `${n} questions courtes` : 'une question courte') : groupeItem(it) ? ` (${n} question${n > 1 ? 's' : ''})` : '');
/** Lignes de la liste : un exercice à plusieurs questions tient sur une seule ligne. */
const lignes = (I: ItemDm[]): number[][] => {
  const L: number[][] = [];
  I.forEach((it, k) => {
    const g = groupeLigne(it), d = L[L.length - 1];
    if (g && d && groupeLigne(I[d[0]]) === g) d.push(k);
    else L.push([k]);
  });
  return L;
};

export default function EditeurDM() {
  const { id } = useParams();
  const a = useApp();
  const nav = useNavigate();
  const [url] = useSearchParams();
  const { d } = useDonnees(async (s) => ({ C: (await s.classes()).filter((c) => !c.archivee), D: await s.devoirs() }));
  const [dm, setDm] = useState<Devoir | null>(null);
  const [apercu, setApercu] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  if (!d) return <p>Chargement…</p>;
  const courant: Devoir =
    dm ||
    d.D.find((x) => x.id === id) || {
      id: nouvelId(),
      enseignantId: a.profil!.id,
      titre: '',
      consignes: 'Faire les exercices dans l\u2019ordre. Le travail est enregistré automatiquement.',
      items: [],
      individualise: true,
      essais: 2,
      corrige: 'apres-rendu',
      ouverture: new Date().toISOString(),
      limite: new Date(Date.now() + 7 * 86400000).toISOString(),
      classes: [],
      creeLe: new Date().toISOString()
    };
  const set = (p: Partial<Devoir>) => setDm({ ...courant, ...p });
  const total = courant.items.reduce((s, it) => s + it.points, 0);
  const filiereApercu = d.C.find((c) => courant.classes.includes(c.id))?.filiere || 'commun';
  // depuis l'écran des exercices : la séquence, la partie et le niveau sont déjà choisis
  const sidUrl = url.get('sequence') || '';
  const niveauClasse = d.C.find((c) => courant.classes.includes(c.id))?.niveau || d.C[0]?.niveau;
  const depart = defSequence(sidUrl)
    ? { sid: sidUrl, partie: Math.min(Number(url.get('partie')) || 0, defSequence(sidUrl)!.parties.length - 1), lv: Math.min(3, Math.max(1, Number(url.get('niveau')) || 1)) }
    : { sid: (niveauClasse && sequencesDe(niveauClasse)[0]?.id) || 'probas-2de', partie: 0, lv: 1 };
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
      <form
        className="carte self-start"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!courant.items.length) return setMsg('Ajouter au moins un exercice.');
          if (!courant.classes.length) return setMsg('Choisir au moins une classe.');
          if (courant.limite <= courant.ouverture) return setMsg('La date limite doit être après la date d\u2019ouverture.');
          try {
            await a.service!.enregistrerDevoir(courant);
            nav(`/prof/dm/${courant.id}`);
          } catch (err) {
            setMsg((err as Error).message);
          }
        }}
      >
        <h1 className="text-2xl font-black">{id ? 'Modifier le DM' : 'Nouveau DM'}</h1>
        <label className="lbl" htmlFor="titre">
          Titre
        </label>
        <input id="titre" className="champ-form" required maxLength={120} value={courant.titre} onChange={(e) => set({ titre: e.target.value })} />
        <label className="lbl" htmlFor="consignes">
          Consignes
        </label>
        <textarea id="consignes" className="champ-form" rows={3} value={courant.consignes} onChange={(e) => set({ consignes: e.target.value })} />
        <p className="lbl">Classes</p>
        <div className="flex flex-wrap gap-3">
          {d.C.map((c) => (
            <label key={c.id} className="flex items-center gap-1 font-bold">
              <input type="checkbox" checked={courant.classes.includes(c.id)} onChange={(e) => set({ classes: e.target.checked ? [...courant.classes, c.id] : courant.classes.filter((x) => x !== c.id) })} />
              {c.nom}
            </label>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="block">
            <span className="lbl">Ouverture</span>
            <input type="datetime-local" className="champ-form" value={versLocal(courant.ouverture)} onChange={(e) => set({ ouverture: new Date(e.target.value).toISOString() })} />
          </label>
          <label className="block">
            <span className="lbl">Date limite</span>
            <input type="datetime-local" className="champ-form" value={versLocal(courant.limite)} onChange={(e) => set({ limite: new Date(e.target.value).toISOString() })} />
          </label>
          <label className="block">
            <span className="lbl">Essais par question</span>
            <select className="champ-form" value={courant.essais} onChange={(e) => set({ essais: Number(e.target.value) })}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="lbl">Corrigé visible</span>
            <select className="champ-form" value={courant.corrige} onChange={(e) => set({ corrige: e.target.value as Devoir['corrige'] })}>
              <option value="apres-rendu">après le rendu</option>
              <option value="apres-date">après la date limite</option>
            </select>
          </label>
          <label className="block">
            <span className="lbl">Tolérance d&apos;arrondi</span>
            <select className="champ-form" value={courant.tolerance || 0} onChange={(e) => set({ tolerance: Number(e.target.value) || undefined })}>
              <option value={0}>valeur exacte ou arrondie au dix-millième</option>
              <option value={0.001}>0,001</option>
              <option value={0.01}>0,01</option>
            </select>
          </label>
        </div>
        <label className="mt-3 flex items-center gap-2 font-bold">
          <input type="checkbox" checked={courant.individualise} onChange={(e) => set({ individualise: e.target.checked })} /> Sujets individualisés (mêmes compétences, valeurs différentes pour chaque élève)
        </label>
        <h2 className="mt-4 font-black">
          {courant.items.length} question{courant.items.length > 1 ? 's' : ''} : total {nf(total)} point{total > 1 ? 's' : ''}, ramené sur 20
        </h2>
        <ol className="mt-1 grid gap-1">
          {lignes(courant.items).map((K) => {
            const it = courant.items[K[0]];
            return (
              <li key={K[0]} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-[15px]">
                <span>
                  {K.length > 1 ? `${K[0] + 1} à ${K[K.length - 1] + 1}` : K[0] + 1}. {libelle(it)}
                  {compte(it, K.length)}
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <input type="number" min={0.5} step={0.5} className="champ-form !w-20 !py-1" value={it.points} aria-label={K.length > 1 ? 'Points par question' : 'Points'} title={K.length > 1 ? 'Points par question' : 'Points'} onChange={(e) => set({ items: courant.items.map((x, j) => (K.includes(j) ? { ...x, points: Number(e.target.value) } : x)) })} />
                  <button type="button" className="btn danger petit" onClick={() => set({ items: courant.items.filter((_, j) => !K.includes(j)) })} aria-label="Retirer">
                    ✕
                  </button>
                </span>
              </li>
            );
          })}
        </ol>
        <div className="mt-3">
          <AjoutItem key={depart.sid} depart={depart} filiere={filiereApercu} deja={courant.items} onRetrait={(L) => { const C = new Set(L.map(cleItem)); set({ items: courant.items.filter((x) => !C.has(cleItem(x))) }); }} onAjout={(L) => set({ items: [...courant.items, ...L] })} />
        </div>
        {msg && <p className="mt-2 font-bold text-red-700">{msg}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="btn">Enregistrer le DM</button>
          <button type="button" className="btn sec" onClick={() => setApercu(!apercu)}>
            {apercu ? 'Masquer l\u2019aperçu' : 'Aperçu d\u2019un sujet'}
          </button>
        </div>
      </form>
      {apercu && (
        <div className="carte self-start">
          <h2 className="font-black">Aperçu d&apos;un sujet (élève fictif) et corrigé</h2>
          <ol className="mt-2 grid gap-3">
            {sujetDm(courant, 'apercu-' + Math.floor(Date.now() / 60000), filiereApercu).map((q) => (
              <li key={q.k} className="border-b border-slate-100 pb-2">
                <b>
                  {q.k + 1}. {q.titre} ({q.item.points} pts)
                </b>
                {q.intro && !q.precedentes?.length && <MathText src={q.intro} mode="situation" />}
                {q.introFig && !q.precedentes?.length && <Figure html={q.introFig} />}
                {q.question.fig && <Figure html={q.question.fig} />}
                <MathText src={q.question.q} mode="question" />
                {q.question.kind === 'multi' && <MathText src={q.question.body.replace(/<span data-f="\d+"><\/span>/g, '…')} />}
                <p className="text-green-800">
                  Réponse : <MathText as="span" src={solution(q.question)} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
