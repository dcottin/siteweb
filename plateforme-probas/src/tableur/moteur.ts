/**
 * Moteur du tableur : HyperFormula 3 (GPL v3) configuré en français.
 * Séparateur d'arguments « ; », virgule décimale, noms de fonctions de LibreOffice Calc / Excel en français.
 * Quatre fonctions absentes d'HyperFormula 3 sont ajoutées : FREQUENCE, ORDONNEE.ORIGINE, PREVISION, PREVISION.LINEAIRE.
 */
import {
  HyperFormula,
  FunctionPlugin,
  FunctionArgumentType,
  SimpleRangeValue,
  ArraySize,
  CellError,
  ErrorType,
  DetailedCellError,
  type SimpleCellAddress,
  type RawCellContent
} from 'hyperformula';
import frFR from 'hyperformula/i18n/languages/frFR';
import { nf } from '../engine/format';

type Ast = { args: unknown[] };
type Etat = unknown;

const nombres = (r: SimpleRangeValue): number[] =>
  r
    .valuesFromTopLeftCorner()
    .filter((v): v is number => typeof v === 'number');

const regression = (xs: number[], ys: number[]): { a: number; b: number } | CellError => {
  if (xs.length !== ys.length) return new CellError(ErrorType.NA);
  const n = xs.length;
  if (n < 2) return new CellError(ErrorType.DIV_BY_ZERO);
  const mx = xs.reduce((s, x) => s + x, 0) / n,
    my = ys.reduce((s, y) => s + y, 0) / n;
  let sxy = 0,
    sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  if (sxx === 0) return new CellError(ErrorType.DIV_BY_ZERO);
  const a = sxy / sxx;
  return { a, b: my - a * mx };
};

/** Paires de valeurs numériques (y, x) alignées. */
const paires = (ys: SimpleRangeValue, xs: SimpleRangeValue): [number[], number[]] | CellError => {
  const Y = ys.valuesFromTopLeftCorner(),
    X = xs.valuesFromTopLeftCorner();
  if (X.length !== Y.length) return new CellError(ErrorType.NA);
  const a: number[] = [],
    b: number[] = [];
  X.forEach((x, i) => {
    if (typeof x === 'number' && typeof Y[i] === 'number') {
      a.push(x);
      b.push(Y[i] as number);
    }
  });
  return [a, b];
};

class FonctionsFrancaises extends FunctionPlugin {
  public ordonneeOrigine(ast: Ast, state: Etat) {
    // @ts-expect-error signature interne d'HyperFormula (ast, state)
    return this.runFunction(ast.args, state, this.metadata('INTERCEPT.FR'), (ys: SimpleRangeValue, xs: SimpleRangeValue) => {
      const p = paires(ys, xs);
      if (p instanceof CellError) return p;
      const r = regression(p[0], p[1]);
      return r instanceof CellError ? r : r.b;
    });
  }
  public previsionLineaire(ast: Ast, state: Etat) {
    // @ts-expect-error signature interne d'HyperFormula (ast, state)
    return this.runFunction(ast.args, state, this.metadata('FORECAST.FR'), (x: number, ys: SimpleRangeValue, xs: SimpleRangeValue) => {
      const p = paires(ys, xs);
      if (p instanceof CellError) return p;
      const r = regression(p[0], p[1]);
      return r instanceof CellError ? r : r.a * x + r.b;
    });
  }
  public frequence(ast: Ast, state: Etat) {
    // @ts-expect-error signature interne d'HyperFormula (ast, state)
    return this.runFunction(ast.args, state, this.metadata('FREQUENCY.FR'), (data: SimpleRangeValue, bins: SimpleRangeValue) => {
      const d = nombres(data),
        b = nombres(bins).slice().sort((x, y) => x - y);
      const res = new Array(b.length + 1).fill(0);
      d.forEach((v) => {
        const k = b.findIndex((s) => v <= s);
        res[k < 0 ? b.length : k]++;
      });
      return SimpleRangeValue.onlyNumbers(res.map((v) => [v]));
    });
  }
  public frequenceTaille(ast: Ast, state: Etat) {
    if (ast.args.length !== 2) return ArraySize.error();
    // @ts-expect-error méthode interne d'HyperFormula
    const t = this.arraySizeForAst(ast.args[1], state) as ArraySize;
    return new ArraySize(1, t.width * t.height + 1);
  }
}
(FonctionsFrancaises as unknown as { implementedFunctions: unknown }).implementedFunctions = {
  'INTERCEPT.FR': { method: 'ordonneeOrigine', parameters: [{ argumentType: FunctionArgumentType.RANGE }, { argumentType: FunctionArgumentType.RANGE }] },
  'FORECAST.FR': {
    method: 'previsionLineaire',
    parameters: [{ argumentType: FunctionArgumentType.NUMBER }, { argumentType: FunctionArgumentType.RANGE }, { argumentType: FunctionArgumentType.RANGE }]
  },
  'FORECAST.LINEAR.FR': {
    method: 'previsionLineaire',
    parameters: [{ argumentType: FunctionArgumentType.NUMBER }, { argumentType: FunctionArgumentType.RANGE }, { argumentType: FunctionArgumentType.RANGE }]
  },
  'FREQUENCY.FR': {
    method: 'frequence',
    sizeOfResultArrayMethod: 'frequenceTaille',
    parameters: [{ argumentType: FunctionArgumentType.RANGE }, { argumentType: FunctionArgumentType.RANGE }]
  }
};

let pret = false;
function initialiser(): void {
  if (pret) return;
  pret = true;
  HyperFormula.registerLanguage('frFR', frFR);
  HyperFormula.registerFunctionPlugin(FonctionsFrancaises as never, {
    frFR: { 'INTERCEPT.FR': 'ORDONNEE.ORIGINE', 'FORECAST.FR': 'PREVISION', 'FORECAST.LINEAR.FR': 'PREVISION.LINEAIRE', 'FREQUENCY.FR': 'FREQUENCE' },
    enGB: { 'INTERCEPT.FR': 'INTERCEPT', 'FORECAST.FR': 'FORECAST', 'FORECAST.LINEAR.FR': 'FORECAST.LINEAR', 'FREQUENCY.FR': 'FREQUENCY' }
  });
}

export const CONFIG = {
  language: 'frFR',
  functionArgSeparator: ';',
  decimalSeparator: ',' as const,
  thousandSeparator: ' ' as const,
  arrayColumnSeparator: ';' as const,
  arrayRowSeparator: '|' as const,
  licenseKey: 'gpl-v3',
  undoLimit: 200,
  useColumnIndex: true
};

/** Fonctions proposées par l'auto-complétion, avec leur syntaxe en français. */
export const AIDE_FONCTIONS: { nom: string; syntaxe: string; role: string }[] = [
  { nom: 'SOMME', syntaxe: 'SOMME(plage)', role: 'Somme des nombres' },
  { nom: 'MOYENNE', syntaxe: 'MOYENNE(plage)', role: 'Moyenne des nombres' },
  { nom: 'NB', syntaxe: 'NB(plage)', role: 'Nombre de cellules contenant un nombre' },
  { nom: 'NBVAL', syntaxe: 'NBVAL(plage)', role: 'Nombre de cellules non vides' },
  { nom: 'NB.SI', syntaxe: 'NB.SI(plage;critère)', role: 'Nombre de cellules qui vérifient le critère' },
  { nom: 'NB.SI.ENS', syntaxe: 'NB.SI.ENS(plage1;critère1;plage2;critère2)', role: 'Nombre de cellules qui vérifient plusieurs critères' },
  { nom: 'SOMME.SI', syntaxe: 'SOMME.SI(plage;critère;plage_somme)', role: 'Somme des cellules qui vérifient le critère' },
  { nom: 'ALEA', syntaxe: 'ALEA()', role: 'Nombre au hasard entre 0 et 1' },
  { nom: 'ALEA.ENTRE.BORNES', syntaxe: 'ALEA.ENTRE.BORNES(min;max)', role: 'Entier au hasard entre min et max' },
  { nom: 'FREQUENCE', syntaxe: 'FREQUENCE(données;classes)', role: 'Effectifs par classe (formule matricielle)' },
  { nom: 'SI', syntaxe: 'SI(test;valeur_si_vrai;valeur_si_faux)', role: 'Valeur selon une condition' },
  { nom: 'ARRONDI', syntaxe: 'ARRONDI(nombre;décimales)', role: 'Arrondi' },
  { nom: 'MAX', syntaxe: 'MAX(plage)', role: 'Plus grande valeur' },
  { nom: 'MIN', syntaxe: 'MIN(plage)', role: 'Plus petite valeur' },
  { nom: 'MEDIANE', syntaxe: 'MEDIANE(plage)', role: 'Médiane' },
  { nom: 'ECARTYPE', syntaxe: 'ECARTYPE(plage)', role: 'Écart type d\u2019un échantillon' },
  { nom: 'PENTE', syntaxe: 'PENTE(y;x)', role: 'Coefficient directeur de la droite d\u2019ajustement' },
  { nom: 'ORDONNEE.ORIGINE', syntaxe: 'ORDONNEE.ORIGINE(y;x)', role: 'Ordonnée à l\u2019origine de la droite d\u2019ajustement' },
  { nom: 'COEFFICIENT.CORRELATION', syntaxe: 'COEFFICIENT.CORRELATION(x;y)', role: 'Coefficient de corrélation linéaire' },
  { nom: 'PREVISION', syntaxe: 'PREVISION(x;y;x_connus)', role: 'Prévision par la droite d\u2019ajustement' },
  { nom: 'PREVISION.LINEAIRE', syntaxe: 'PREVISION.LINEAIRE(x;y;x_connus)', role: 'Prévision par la droite d\u2019ajustement' },
  { nom: 'SOMMEPROD', syntaxe: 'SOMMEPROD(plage1;plage2)', role: 'Somme des produits' },
  { nom: 'ET', syntaxe: 'ET(test1;test2)', role: 'Vrai si tous les tests sont vrais' },
  { nom: 'OU', syntaxe: 'OU(test1;test2)', role: 'Vrai si un test est vrai' }
];

export const lettreColonne = (c: number): string => {
  let s = '';
  for (let n = c + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
export const nomCellule = (col: number, row: number): string => lettreColonne(col) + (row + 1);
export const lireAdresse = (s: string): { col: number; row: number } | null => {
  const m = s.trim().toUpperCase().replace(/\$/g, '').match(/^([A-Z]+)(\d+)$/);
  if (!m) return null;
  let col = 0;
  for (const ch of m[1]) col = col * 26 + (ch.charCodeAt(0) - 64);
  return { col: col - 1, row: Number(m[2]) - 1 };
};

export type Valeur = number | string | boolean | null | { erreur: string };

/** Un classeur d'une feuille, utilisé par l'interface et par les exercices. */
export class Classeur {
  readonly hf: HyperFormula;
  readonly feuille = 0;
  constructor(donnees: RawCellContent[][] = [[]]) {
    initialiser();
    this.hf = HyperFormula.buildFromArray(donnees, CONFIG as never);
  }
  private a(col: number, row: number): SimpleCellAddress {
    return { sheet: this.feuille, col, row };
  }
  /** Saisie d'un élève : formule (« = »), nombre français (« 0,25 », « 12 % ») ou texte. */
  saisir(col: number, row: number, brut: string): void {
    this.hf.setCellContents(this.a(col, row), [[convertirSaisie(brut)]]);
  }
  remplirPlage(col: number, row: number, valeurs: RawCellContent[][]): void {
    this.hf.setCellContents(this.a(col, row), valeurs);
  }
  valeur(col: number, row: number): Valeur {
    const v = this.hf.getCellValue(this.a(col, row));
    if (v instanceof DetailedCellError) return { erreur: v.value };
    return v as Valeur;
  }
  /** Contenu tel qu'il s'affiche dans la barre de formule. */
  contenu(col: number, row: number): string {
    const f = this.hf.getCellFormula(this.a(col, row));
    if (f) return f;
    const v = this.hf.getCellSerialized(this.a(col, row));
    if (v === null || v === undefined) return '';
    return typeof v === 'number' ? String(v).replace('.', ',') : String(v);
  }
  /** Valeur affichée dans la grille (virgule décimale, 10 chiffres significatifs au plus). */
  affichage(col: number, row: number): string {
    const v = this.valeur(col, row);
    if (v === null) return '';
    if (typeof v === 'object') return v.erreur;
    if (typeof v === 'number') return nf(Number(v.toPrecision(10)));
    if (typeof v === 'boolean') return v ? 'VRAI' : 'FAUX';
    return v;
  }
  /** Recopie (poignée) : la source est copiée vers chaque cellule de la cible ; les références relatives s'adaptent, les $ restent fixes. Une seule action à annuler. */
  recopier(source: { col: number; row: number }, cible: { c1: number; r1: number; c2: number; r2: number }): void {
    this.recopierPlage({ c1: source.col, r1: source.row, c2: source.col, r2: source.row }, cible);
  }
  /** Recopie d'une plage vers une zone plus grande (poignée de recopie vers le bas ou la droite). */
  recopierPlage(src: { c1: number; r1: number; c2: number; r2: number }, cible: { c1: number; r1: number; c2: number; r2: number }): void {
    const h = src.r2 - src.r1 + 1,
      w = src.c2 - src.c1 + 1;
    const out: RawCellContent[][] = [];
    for (let r = cible.r1; r <= cible.r2; r++) {
      const l: RawCellContent[] = [];
      for (let c = cible.c1; c <= cible.c2; c++) {
        const sr = src.r1 + (((r - src.r1) % h) + h) % h,
          sc = src.c1 + (((c - src.c1) % w) + w) % w;
        const f = this.hf.getCellFormula(this.a(sc, sr));
        l.push(f ? decalerFormule(f, c - sc, r - sr) : (this.hf.getCellSerialized(this.a(sc, sr)) as RawCellContent));
      }
      out.push(l);
    }
    this.hf.setCellContents(this.a(cible.c1, cible.r1), out);
  }
  copierInterne(p: { c1: number; r1: number; c2: number; r2: number }): void {
    this.hf.copy({ start: this.a(p.c1, p.r1), end: this.a(p.c2, p.r2) });
  }
  collerInterne(col: number, row: number): boolean {
    if (this.hf.isClipboardEmpty()) return false;
    this.hf.paste(this.a(col, row));
    return true;
  }
  /** Texte tabulé compatible Calc / Excel (valeurs affichées). */
  versTSV(p: { c1: number; r1: number; c2: number; r2: number }, formules = false): string {
    const L: string[] = [];
    for (let r = p.r1; r <= p.r2; r++) {
      const l: string[] = [];
      for (let c = p.c1; c <= p.c2; c++) l.push(formules ? this.contenu(c, r) : this.affichage(c, r).replace(/\u202f/g, ''));
      L.push(l.join('\t'));
    }
    return L.join('\n');
  }
  /** Collage d'un texte copié depuis Calc / Excel. */
  collerTSV(col: number, row: number, texte: string): void {
    const L = texte.replace(/\r/g, '').replace(/\n$/, '').split('\n').map((l) => l.split('\t').map(convertirSaisie));
    this.hf.setCellContents(this.a(col, row), L);
  }
  effacer(p: { c1: number; r1: number; c2: number; r2: number }): void {
    const vide: RawCellContent[][] = Array.from({ length: p.r2 - p.r1 + 1 }, () => Array(p.c2 - p.c1 + 1).fill(null));
    this.hf.setCellContents(this.a(p.c1, p.r1), vide);
  }
  annuler(): boolean {
    if (!this.hf.isThereSomethingToUndo()) return false;
    this.hf.undo();
    return true;
  }
  retablir(): boolean {
    if (!this.hf.isThereSomethingToRedo()) return false;
    this.hf.redo();
    return true;
  }
  /** Valeurs numériques d'une plage (pour les graphiques). */
  nombres(p: { c1: number; r1: number; c2: number; r2: number }): (number | null)[] {
    const out: (number | null)[] = [];
    for (let r = p.r1; r <= p.r2; r++)
      for (let c = p.c1; c <= p.c2; c++) {
        const v = this.valeur(c, r);
        out.push(typeof v === 'number' ? v : null);
      }
    return out;
  }
  dimensions(): { lignes: number; colonnes: number } {
    const d = this.hf.getSheetDimensions(this.feuille);
    return { lignes: d.height, colonnes: d.width };
  }
  /** Évalue une formule sans l'écrire dans la feuille (correction des exercices). */
  calculer(formule: string): Valeur {
    const v = this.hf.calculateFormula(formule.startsWith('=') ? formule : '=' + formule, this.feuille);
    if (v instanceof DetailedCellError) return { erreur: v.value };
    if (Array.isArray(v)) return null;
    return v as Valeur;
  }
  /** Nouveau tirage des fonctions ALEA (touche F9 des tableurs). */
  recalculer(): void {
    this.hf.rebuildAndRecalculate();
  }
  /** Contenus (formules comprises) de toute la feuille, pour l'enregistrer. */
  exporter(): string[][] {
    const { lignes, colonnes } = this.dimensions();
    return Array.from({ length: lignes }, (_, r) => Array.from({ length: colonnes }, (_, c) => this.contenu(c, r)));
  }
  detruire(): void {
    this.hf.destroy();
  }
}

/** « 0,25 » → 0.25 ; « 12 % » → 0.12 ; « =… » reste une formule ; le reste est du texte. */
export function convertirSaisie(brut: string): RawCellContent {
  const s = String(brut);
  if (s.trim() === '') return null;
  if (s.startsWith('=')) return s;
  const t = s.trim().replace(/[\s\u202f\u00a0]/g, '').replace(/[−–]/g, '-');
  if (/^-?\d+(,\d+)?%$/.test(t)) return Number(t.slice(0, -1).replace(',', '.')) / 100;
  if (/^-?\d+(,\d+)?$/.test(t)) return Number(t.replace(',', '.'));
  if (/^-?\d+\.\d+$/.test(t)) return Number(t);
  return s;
}

/** Décale les références relatives d'une formule (A1 → A2 en recopiant vers le bas) ; $A$1 ne bouge pas. */
export function decalerFormule(f: string, dc: number, dr: number): string {
  return f
    .split(/("[^"]*")/)
    .map((morceau) =>
      morceau.startsWith('"')
        ? morceau
        : morceau.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)(?![\d(A-Z.])/g, (m, dcol: string, lettres: string, dlig: string, ligne: string, pos: number, tout: string) => {
            if (pos > 0 && /[A-Z0-9_.]/i.test(tout[pos - 1])) return m;
            let col = 0;
            for (const ch of lettres) col = col * 26 + (ch.charCodeAt(0) - 64);
            const c = dcol ? col - 1 : col - 1 + dc,
              r = dlig ? Number(ligne) - 1 : Number(ligne) - 1 + dr;
            if (c < 0 || r < 0) return '#REF!';
            return `${dcol}${lettreColonne(c)}${dlig}${r + 1}`;
          })
    )
    .join('');
}
