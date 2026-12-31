import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { useDonnees } from './donnees';
import { CATALOGUE, defSequence } from '../../content/index';
import { competence, competencesSequence } from '../../exerciseur/moteur';
import { EXOS_TABLEUR } from '../../tableur/exercices';
import { planSerie } from '../../engine/series';
import { F, SEQX } from '../../engine/registre';
import { avecGraine } from '../../engine/random';
import { visible, toHtml } from '../../engine/mathText';
import { sujetDm, type Devoir, type ItemDm } from '../../dm/devoirs';
import { nouvelId } from '../../services/types';
import MathText from '../../components/MathText';
import { solution } from '../../engine/questions';

const versLocal = (iso: string) => {
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

function AjoutItem({ onAjout }: { onAjout: (it: ItemDm) => void }) {
  const [type, setType] = useState<ItemDm['type']>('competence');
  const [sid, setSid] = useState(CATALOGUE[0].id);
  const comps = useMemo(() => competencesSequence(sid), [sid]);
  const [comp, setComp] = useState('');
  const [lv, setLv] = useState(1);
  const [pts, setPts] = useState(2);
  const [partie, setPartie] = useState(0);
  const [qi, setQi] = useState<number | null>(null);
  const [exo, setExo] = useState(EXOS_TABLEUR[0].id);
  const seq = defSequence(sid)!;
  const x = seq.parties[partie]?.x;
  const questions = useMemo(
    () =>
      x
        ? planSerie(x, lv)
            .filter((it) => it.t === 'q')
            .map((it) => (it.t === 'q' ? { i: it.i, texte: visible(toHtml(avecGraine(`apercu:${it.i}`, () => F[x][it.i]()).q)).slice(0, 140) } : null))
            .filter((z): z is { i: number; texte: string } => !!z)
        : [],
    [x, lv]
  );
  const c = comp || comps[0]?.id;
  return (
    <div className="rounded-xl border-2 border-dashed border-indigo-200 p-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['competence', 'Générateur de l\u2019exerciseur'],
            ['serie', 'Exercice de séance'],
            ['tableur', 'Exercice tableur']
          ] as const
        ).map(([t, l]) => (
          <button key={t} type="button" className={`btn petit ${type === t ? '' : 'sec'}`} onClick={() => setType(t)}>
            {l}
          </button>
        ))}
      </div>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {type !== 'tableur' && (
          <label className="block">
            <span className="lbl">Séquence</span>
            <select className="champ-form" value={sid} onChange={(e) => (setSid(e.target.value), setComp(''), setQi(null))}>
              {CATALOGUE.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.niveau} · {s.titre}
                </option>
              ))}
            </select>
          </label>
        )}
        {type === 'competence' && (
          <label className="block">
            <span className="lbl">Compétence</span>
            <select className="champ-form" value={c} onChange={(e) => setComp(e.target.value)}>
              {comps.map((k) => (
                <option key={k.id} value={k.id}>
                  P{k.partie + 1} · {k.titre}
                </option>
              ))}
            </select>
          </label>
        )}
        {type === 'serie' && (
          <label className="block">
            <span className="lbl">Partie</span>
            <select className="champ-form" value={partie} onChange={(e) => (setPartie(Number(e.target.value)), setQi(null))}>
              {seq.parties.map((p, k) => (
                <option key={k} value={k}>
                  {k + 1}. {p.t}
                </option>
              ))}
            </select>
          </label>
        )}
        {type === 'tableur' && (
          <label className="block sm:col-span-2">
            <span className="lbl">Exercice</span>
            <select className="champ-form" value={exo} onChange={(e) => setExo(e.target.value)}>
              {EXOS_TABLEUR.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.niveau} · {e.titre}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className="lbl">Difficulté</span>
          <select className="champ-form" value={lv} onChange={(e) => (setLv(Number(e.target.value)), setQi(null))}>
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
      {type === 'serie' && (
        <div className="mt-2 max-h-56 overflow-y-auto rounded-lg border border-slate-200">
          {questions.map((q) => (
            <label key={q.i} className={`flex gap-2 border-b border-slate-100 px-2 py-1.5 text-[14px] ${qi === q.i ? 'bg-indigo-50' : ''}`}>
              <input type="radio" name="qi" checked={qi === q.i} onChange={() => setQi(q.i)} />
              <span>{q.texte}…</span>
            </label>
          ))}
          {!questions.length && <p className="p-2 text-sm">Aucune question à ce niveau.</p>}
        </div>
      )}
      <button
        type="button"
        className="btn mt-3"
        disabled={type === 'serie' && qi === null}
        onClick={() =>
          onAjout(
            type === 'competence' ? { type, competence: c!, lv, points: pts } : type === 'tableur' ? { type, exo, lv, points: pts } : { type: 'serie', serie: x!, i: qi!, points: pts }
          )
        }
      >
        Ajouter au DM
      </button>
    </div>
  );
}

const libelle = (it: ItemDm) =>
  it.type === 'competence'
    ? `Exerciseur · ${competence(it.competence)?.titre || it.competence} · difficulté ${it.lv}`
    : it.type === 'tableur'
      ? `Tableur · ${EXOS_TABLEUR.find((e) => e.id === it.exo)?.titre} · difficulté ${it.lv}`
      : `Séance · ${SEQX[it.serie]?.t || it.serie} · question ${it.i + 1}`;

export default function EditeurDM() {
  const { id } = useParams();
  const a = useApp();
  const nav = useNavigate();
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
          Exercices ({courant.items.length}) · total {total} points, ramené sur 20
        </h2>
        <ol className="mt-1 grid gap-1">
          {courant.items.map((it, k) => (
            <li key={k} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-[15px]">
              <span>
                {k + 1}. {libelle(it)}
              </span>
              <span className="flex shrink-0 items-center gap-1">
                <input type="number" min={0.5} step={0.5} className="champ-form !w-20 !py-1" value={it.points} aria-label="Points" onChange={(e) => set({ items: courant.items.map((x, j) => (j === k ? { ...x, points: Number(e.target.value) } : x)) })} />
                <button type="button" className="btn danger petit" onClick={() => set({ items: courant.items.filter((_, j) => j !== k) })} aria-label="Retirer">
                  ✕
                </button>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-3">
          <AjoutItem onAjout={(it) => set({ items: [...courant.items, it] })} />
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
