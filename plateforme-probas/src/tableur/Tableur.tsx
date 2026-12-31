/**
 * Tableur intégré (chargé à la demande) : moteur HyperFormula configuré en français, interface façon Calc / Excel.
 * Barre de formule fx avec auto-complétion des fonctions françaises, sélection de plages à la souris,
 * poignée de recopie (références relatives et absolues avec $), Ctrl+Z / Ctrl+Y, copier-coller compatible
 * Calc / Excel (texte tabulé), insertion de références à la souris pendant la saisie d'une formule,
 * graphiques SVG mis à jour à chaque modification.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as KE } from 'react';
import { AIDE_FONCTIONS, Classeur, convertirSaisie, lettreColonne, nomCellule } from './moteur';
import GraphiqueTableur, { type TypeGraphique } from './GraphiqueTableur';
import type { Feuille } from './modeles';

interface Plage {
  c1: number;
  r1: number;
  c2: number;
  r2: number;
}
const norm = (a: { col: number; row: number }, b: { col: number; row: number }): Plage => ({
  c1: Math.min(a.col, b.col),
  r1: Math.min(a.row, b.row),
  c2: Math.max(a.col, b.col),
  r2: Math.max(a.row, b.row)
});
const nomPlage = (p: Plage) => (p.c1 === p.c2 && p.r1 === p.r2 ? nomCellule(p.c1, p.r1) : `${nomCellule(p.c1, p.r1)}:${nomCellule(p.c2, p.r2)}`);
const sansAccent = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();

interface Props {
  initial?: Feuille;
  hauteur?: number;
  compact?: boolean;
  /** clé d'enregistrement local (feuille libre) */
  stockage?: string;
}

export default function Tableur({ initial = [], hauteur = 460, compact = false, stockage }: Props) {
  const classeur = useMemo(() => {
    let d: Feuille = initial;
    if (stockage) {
      try {
        const s = localStorage.getItem(stockage);
        if (s) d = JSON.parse(s);
      } catch {
        /* feuille illisible : on repart de la feuille initiale */
      }
    }
    return new Classeur(d.map((l) => l.map((v) => (typeof v === 'number' ? v : convertirSaisie(String(v))))));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => classeur.detruire(), [classeur]);
  const [version, setVersion] = useState(0);
  const maj = useCallback(() => {
    setVersion((v) => v + 1);
    if (stockage) localStorage.setItem(stockage, JSON.stringify(classeur.exporter()));
  }, [classeur, stockage]);
  const [ancre, setAncre] = useState({ col: 0, row: 0 });
  const [fin, setFin] = useState({ col: 0, row: 0 });
  const [edit, setEdit] = useState<{ col: number; row: number; texte: string } | null>(null);
  const [glisse, setGlisse] = useState<null | 'sel' | 'ref' | 'recopie'>(null);
  const [cibleRecopie, setCibleRecopie] = useState<Plage | null>(null);
  const [refDepart, setRefDepart] = useState<{ col: number; row: number; base: string } | null>(null);
  const [sugg, setSugg] = useState(0);
  const [graphe, setGraphe] = useState<{ p: Plage; type: TypeGraphique } | null>(null);
  const [message, setMessage] = useState('');
  const grille = useRef<HTMLDivElement>(null);
  const champEdit = useRef<HTMLInputElement>(null);
  const dernierCopie = useRef<string>('');
  const sel = norm(ancre, fin);
  const dims = classeur.dimensions();
  const NC = Math.min(26, Math.max(compact ? 8 : 12, dims.colonnes + 2, sel.c2 + 2));
  const NR = Math.min(1000, Math.max(compact ? 25 : 40, dims.lignes + 8, sel.r2 + 4));

  const texteFx = edit ? edit.texte : classeur.contenu(ancre.col, ancre.row);
  // auto-complétion : nom de fonction en cours de saisie
  const enFormule = !!edit && edit.texte.startsWith('=');
  const jeton = enFormule ? (edit!.texte.match(/(?:^=|[(;+\-*/^&<>=])\s*([A-Za-zÀ-ÿ.]+)$/)?.[1] ?? '') : '';
  const propositions = jeton ? AIDE_FONCTIONS.filter((f) => sansAccent(f.nom).startsWith(sansAccent(jeton))).slice(0, 8) : [];
  const fonctionCourante = useMemo(() => {
    if (!enFormule) return null;
    let prof = 0;
    const t = edit!.texte;
    for (let i = t.length - 1; i >= 0; i--) {
      if (t[i] === ')') prof++;
      else if (t[i] === '(') {
        if (prof === 0) {
          const m = t.slice(0, i).match(/([A-Za-zÀ-ÿ.]+)$/);
          return m ? AIDE_FONCTIONS.find((f) => sansAccent(f.nom) === sansAccent(m[1])) || null : null;
        }
        prof--;
      }
    }
    return null;
  }, [enFormule, edit]);
  const peutInsererRef = enFormule && /[=(;+\-*/^&<>:]\s*$/.test(edit!.texte);

  const valider = (deplacement: [number, number] = [0, 1]) => {
    if (edit) {
      classeur.saisir(edit.col, edit.row, edit.texte);
      setEdit(null);
      maj();
    }
    const c = { col: Math.max(0, ancre.col + deplacement[0]), row: Math.max(0, ancre.row + deplacement[1]) };
    setAncre(c);
    setFin(c);
    grille.current?.focus();
  };
  const commencerEdition = (texte?: string) => {
    setEdit({ col: ancre.col, row: ancre.row, texte: texte ?? classeur.contenu(ancre.col, ancre.row) });
    setSugg(0);
    setTimeout(() => champEdit.current?.focus(), 0);
  };
  const completer = (nom: string) => {
    if (!edit) return;
    setEdit({ ...edit, texte: edit.texte.slice(0, edit.texte.length - jeton.length) + nom + '(' });
    setSugg(0);
    setTimeout(() => champEdit.current?.focus(), 0);
  };

  const clavierEdition = (e: KE<HTMLInputElement>) => {
    if (propositions.length && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      setSugg((s) => (s + (e.key === 'ArrowDown' ? 1 : propositions.length - 1)) % propositions.length);
      return;
    }
    if (propositions.length && e.key === 'Tab') {
      e.preventDefault();
      completer(propositions[sugg].nom);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      valider([0, e.shiftKey ? -1 : 1]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      valider([e.shiftKey ? -1 : 1, 0]);
    } else if (e.key === 'Escape') {
      setEdit(null);
      grille.current?.focus();
    }
  };

  const clavierGrille = (e: KE<HTMLDivElement>) => {
    if (edit) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const deplacer = (dc: number, dr: number) => {
      e.preventDefault();
      const base = e.shiftKey ? fin : ancre;
      const c = { col: Math.max(0, Math.min(25, base.col + dc)), row: Math.max(0, Math.min(999, base.row + dr)) };
      if (e.shiftKey) setFin(c);
      else {
        setAncre(c);
        setFin(c);
      }
    };
    if (ctrl && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (classeur.annuler()) maj();
    } else if (ctrl && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      if (classeur.retablir()) maj();
    } else if (ctrl && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      if (sel.r2 > sel.r1) {
        classeur.recopierPlage({ c1: sel.c1, r1: sel.r1, c2: sel.c2, r2: sel.r1 }, sel);
        maj();
      }
    } else if (ctrl && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      setAncre({ col: 0, row: 0 });
      setFin({ col: Math.max(0, dims.colonnes - 1), row: Math.max(0, dims.lignes - 1) });
    } else if (e.key === 'ArrowDown') deplacer(0, 1);
    else if (e.key === 'ArrowUp') deplacer(0, -1);
    else if (e.key === 'ArrowLeft') deplacer(-1, 0);
    else if (e.key === 'ArrowRight') deplacer(1, 0);
    else if (e.key === 'Enter') deplacer(0, e.shiftKey ? -1 : 1);
    else if (e.key === 'Tab') deplacer(e.shiftKey ? -1 : 1, 0);
    else if (e.key === 'F2') {
      e.preventDefault();
      commencerEdition();
    } else if (e.key === 'F9') {
      e.preventDefault();
      classeur.recalculer();
      maj();
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      classeur.effacer(sel);
      maj();
    } else if (e.key.length === 1 && !ctrl && !e.altKey) {
      e.preventDefault();
      commencerEdition(e.key);
    }
  };

  // copier-coller compatible Calc / Excel : texte tabulé ; entre deux cellules du site, les formules s'adaptent
  useEffect(() => {
    const g = grille.current;
    if (!g) return;
    const copie = (e: ClipboardEvent) => {
      if (edit) return;
      const t = classeur.versTSV(sel);
      e.clipboardData?.setData('text/plain', t);
      e.preventDefault();
      dernierCopie.current = t;
      classeur.copierInterne(sel);
      setMessage(`${nomPlage(sel)} copié`);
    };
    const coupe = (e: ClipboardEvent) => {
      copie(e);
      classeur.effacer(sel);
      maj();
    };
    const colle = (e: ClipboardEvent) => {
      if (edit) return;
      const t = e.clipboardData?.getData('text/plain') || '';
      e.preventDefault();
      if (t && t === dernierCopie.current && classeur.collerInterne(ancre.col, ancre.row)) {
        /* collage interne : références relatives décalées */
      } else if (t) classeur.collerTSV(ancre.col, ancre.row, t);
      maj();
    };
    g.addEventListener('copy', copie);
    g.addEventListener('cut', coupe);
    g.addEventListener('paste', colle);
    return () => {
      g.removeEventListener('copy', copie);
      g.removeEventListener('cut', coupe);
      g.removeEventListener('paste', colle);
    };
  });

  useEffect(() => {
    const haut = () => {
      if (glisse === 'recopie' && cibleRecopie) {
        classeur.recopierPlage(sel, cibleRecopie);
        setAncre({ col: cibleRecopie.c1, row: cibleRecopie.r1 });
        setFin({ col: cibleRecopie.c2, row: cibleRecopie.r2 });
        maj();
      }
      setGlisse(null);
      setCibleRecopie(null);
      setRefDepart(null);
    };
    window.addEventListener('mouseup', haut);
    return () => window.removeEventListener('mouseup', haut);
  });

  const baisse = (col: number, row: number, e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if (peutInsererRef || (glisse === null && refDepart)) {
      e.preventDefault();
      const base = edit!.texte;
      setRefDepart({ col, row, base });
      setEdit({ ...edit!, texte: base + nomCellule(col, row) });
      setGlisse('ref');
      setTimeout(() => champEdit.current?.focus(), 0);
      return;
    }
    if (edit) valider([0, 0]);
    if (e.shiftKey) setFin({ col, row });
    else {
      setAncre({ col, row });
      setFin({ col, row });
    }
    setGlisse('sel');
    grille.current?.focus();
  };
  const survol = (col: number, row: number) => {
    if (glisse === 'sel') setFin({ col, row });
    else if (glisse === 'ref' && refDepart && edit) {
      const p = norm(refDepart, { col, row });
      setEdit({ ...edit, texte: refDepart.base + nomPlage(p) });
    } else if (glisse === 'recopie') {
      const dr = row - sel.r2,
        dc = col - sel.c2;
      if (dr >= dc && dr > 0) setCibleRecopie({ c1: sel.c1, r1: sel.r1, c2: sel.c2, r2: row });
      else if (dc > 0) setCibleRecopie({ c1: sel.c1, r1: sel.r1, c2: col, r2: sel.r2 });
      else setCibleRecopie(null);
    }
  };
  const double = (col: number, row: number) => {
    setAncre({ col, row });
    setFin({ col, row });
    setEdit({ col, row, texte: classeur.contenu(col, row) });
    setTimeout(() => champEdit.current?.focus(), 0);
  };

  const exporterCSV = () => {
    const d = classeur.dimensions();
    const t = classeur.versTSV({ c1: 0, r1: 0, c2: Math.max(0, d.colonnes - 1), r2: Math.max(0, d.lignes - 1) }).replace(/\t/g, ';');
    const b = new Blob(['\ufeff' + t], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = 'feuille.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  void version;
  const dansSel = (c: number, r: number) => c >= sel.c1 && c <= sel.c2 && r >= sel.r1 && r <= sel.r2;
  const dansCible = (c: number, r: number) => !!cibleRecopie && c >= cibleRecopie.c1 && c <= cibleRecopie.c2 && r >= cibleRecopie.r1 && r <= cibleRecopie.r2;
  return (
    <div className="tableur rounded-xl border border-slate-300 bg-white text-[14px]" data-testid="tableur">
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1">
        <button type="button" className="rounded px-2 py-1 font-bold hover:bg-slate-200" title="Annuler (Ctrl+Z)" onClick={() => classeur.annuler() && maj()}>
          ↶ Annuler
        </button>
        <button type="button" className="rounded px-2 py-1 font-bold hover:bg-slate-200" title="Rétablir (Ctrl+Y)" onClick={() => classeur.retablir() && maj()}>
          ↷ Rétablir
        </button>
        <button type="button" className="rounded px-2 py-1 font-bold hover:bg-slate-200" title="Nouveau tirage des ALEA (F9)" onClick={() => (classeur.recalculer(), maj())}>
          ⟳ Recalculer
        </button>
        <button type="button" className="rounded px-2 py-1 font-bold hover:bg-slate-200" title="Recopier la première ligne vers le bas (Ctrl+D)" onClick={() => sel.r2 > sel.r1 && (classeur.recopierPlage({ ...sel, r2: sel.r1 }, sel), maj())}>
          ⇩ Recopier
        </button>
        <span className="mx-1 h-5 w-px bg-slate-300" />
        {(['barres', 'courbe', 'nuage'] as TypeGraphique[]).map((t) => (
          <button key={t} type="button" className="rounded px-2 py-1 font-bold hover:bg-slate-200" onClick={() => setGraphe({ p: sel, type: t })}>
            {t === 'barres' ? '📊 Barres' : t === 'courbe' ? '📈 Courbe' : '⁘ Nuage'}
          </button>
        ))}
        {!compact && (
          <button type="button" className="rounded px-2 py-1 font-bold hover:bg-slate-200" onClick={exporterCSV}>
            ⬇ CSV
          </button>
        )}
        {message && <span className="ml-auto text-xs text-slate-500">{message}</span>}
      </div>
      <div className="relative flex items-center gap-1 border-b border-slate-200 px-2 py-1">
        <span className="w-24 shrink-0 rounded border border-slate-300 px-1 text-center font-mono text-[13px]" aria-label="Zone de nom" data-testid="zone-nom">
          {nomPlage(sel)}
        </span>
        <span className="font-serif font-bold text-slate-600 italic">fx</span>
        <input
          ref={champEdit}
          className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1 font-mono text-[14px]"
          aria-label="Barre de formule"
          data-testid="barre-formule"
          value={texteFx}
          onFocus={() => !edit && setEdit({ col: ancre.col, row: ancre.row, texte: classeur.contenu(ancre.col, ancre.row) })}
          onChange={(e) => {
            setEdit({ col: edit?.col ?? ancre.col, row: edit?.row ?? ancre.row, texte: e.target.value });
            setSugg(0);
          }}
          onKeyDown={clavierEdition}
          spellCheck={false}
          autoComplete="off"
        />
        {(propositions.length > 0 || fonctionCourante) && (
          <div className="absolute top-full left-28 z-20 mt-1 w-[min(420px,80vw)] rounded-lg border border-slate-300 bg-white shadow-lg">
            {propositions.length > 0 ? (
              <ul role="listbox" aria-label="Fonctions">
                {propositions.map((f, i) => (
                  <li key={f.nom} role="option" aria-selected={i === sugg}>
                    <button type="button" className={`block w-full px-2 py-1 text-left ${i === sugg ? 'bg-indigo-100' : ''}`} onMouseDown={(e) => (e.preventDefault(), completer(f.nom))}>
                      <b className="font-mono">{f.nom}</b> <span className="text-slate-600">· {f.role}</span>
                    </button>
                  </li>
                ))}
                <li className="px-2 py-0.5 text-xs text-slate-500">Tab pour compléter</li>
              </ul>
            ) : (
              fonctionCourante && (
                <p className="px-2 py-1">
                  <b className="font-mono">{fonctionCourante.syntaxe}</b>
                  <span className="block text-slate-600">{fonctionCourante.role}</span>
                  {peutInsererRef && <span className="block text-xs text-indigo-700">Cliquer ou glisser sur la feuille pour insérer une cellule ou une plage.</span>}
                </p>
              )
            )}
          </div>
        )}
      </div>
      <div ref={grille} tabIndex={0} onKeyDown={clavierGrille} className="overflow-auto outline-none select-none" style={{ maxHeight: hauteur }} aria-label="Feuille de calcul" role="grid">
        <table className="border-collapse" style={{ tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: 40 }} />
            {Array.from({ length: NC }).map((_, c) => (
              <col key={c} style={{ width: 92 }} />
            ))}
          </colgroup>
          <thead className="sticky top-0 z-10">
            <tr>
              <th className="border border-slate-300 bg-slate-100" />
              {Array.from({ length: NC }).map((_, c) => (
                <th key={c} className={`border border-slate-300 font-semibold ${c >= sel.c1 && c <= sel.c2 ? 'bg-indigo-100' : 'bg-slate-100'}`}>
                  {lettreColonne(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: NR }).map((_, r) => (
              <tr key={r}>
                <th className={`sticky left-0 border border-slate-300 text-[12px] font-semibold ${r >= sel.r1 && r <= sel.r2 ? 'bg-indigo-100' : 'bg-slate-100'}`}>{r + 1}</th>
                {Array.from({ length: NC }).map((__, c) => {
                  const actif = ancre.col === c && ancre.row === r;
                  const enEdition = edit && edit.col === c && edit.row === r;
                  const v = classeur.valeur(c, r);
                  const nombre = typeof v === 'number';
                  return (
                    <td
                      key={c}
                      data-cell={nomCellule(c, r)}
                      onMouseDown={(e) => baisse(c, r, e)}
                      onMouseEnter={() => survol(c, r)}
                      onDoubleClick={() => double(c, r)}
                      className={`relative h-[24px] overflow-hidden border border-slate-200 px-1 whitespace-nowrap ${nombre ? 'text-right' : ''} ${dansSel(c, r) ? 'bg-indigo-50' : ''} ${dansCible(c, r) ? 'outline outline-1 outline-dashed outline-indigo-500' : ''} ${actif ? 'outline-2 outline-indigo-600' : ''} ${typeof v === 'object' && v ? 'text-red-700' : ''}`}
                    >
                      {enEdition ? (
                        <input
                          className="absolute inset-0 w-full border-0 px-1 font-mono outline-2 outline-indigo-600"
                          value={edit!.texte}
                          autoFocus
                          onChange={(e) => (setEdit({ ...edit!, texte: e.target.value }), setSugg(0))}
                          onKeyDown={clavierEdition}
                          aria-label={`Saisie ${nomCellule(c, r)}`}
                          spellCheck={false}
                        />
                      ) : (
                        classeur.affichage(c, r)
                      )}
                      {c === sel.c2 && r === sel.r2 && !edit && (
                        <span
                          className="absolute right-[-3px] bottom-[-3px] z-10 h-[7px] w-[7px] cursor-crosshair border border-white bg-indigo-600"
                          title="Poignée de recopie"
                          data-testid="poignee"
                          onMouseDown={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            setGlisse('recopie');
                          }}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {graphe && (
        <div className="border-t border-slate-200 p-2">
          <div className="mb-1 flex items-center justify-between">
            <b>Graphique de {nomPlage(graphe.p)}</b>
            <button type="button" className="text-sm font-bold underline" onClick={() => setGraphe(null)}>
              Fermer
            </button>
          </div>
          <GraphiqueTableur classeur={classeur} plage={graphe.p} type={graphe.type} version={version} />
        </div>
      )}
    </div>
  );
}
