/**
 * Pages A4 affichées à l'écran → PDF vectoriel (texte sélectionnable, figures nettes), fabriqué dans le navigateur.
 * Chaque page est un élément de 794 × 1123 px ; on relit la position de chaque mot, cadre et tracé, puis on l'écrit dans le PDF.
 * Rien n'est envoyé à un serveur : cela marche aussi sur téléphone, sans fenêtre d'impression.
 */
import fontkit from '@pdf-lib/fontkit';
import {
  PDFDocument, LineCapStyle, TextRenderingMode, appendBezierCurve, beginText, clip, closePath, concatTransformationMatrix, endPath, endText, fill, lineTo, moveTo, popGraphicsState, pushGraphicsState, rgb,
  setFillingRgbColor, setFontAndSize, setLineWidth, setStrokingRgbColor, setTextMatrix, setTextRenderingMode, showText, stroke,
  type PDFFont, type PDFImage, type PDFName, type PDFPage
} from 'pdf-lib';

export const LARGEUR = 794;
export const HAUTEUR = 1123;
const A4: [number, number] = [595.276, 841.89];
const K = A4[0] / LARGEUR;

/** polices du PDF, les mêmes que celles de la feuille affichée (voir src/styles/fiche.css) */
const POLICES = ['sans-400', 'sans-700', 'sans-800', 'stix-400', 'stix-700', 'stix-400i', 'stix-700i', 'signes'] as const;
type NomPolice = (typeof POLICES)[number];
interface Police {
  nom: NomPolice;
  pdf: PDFFont;
  a: (c: string) => boolean;
  montee: number;
}
type Rvb = [number, number, number, number];

const url = (f: string) => new URL(`pdf/${f}`, document.baseURI).href;
const charger = async (f: string): Promise<ArrayBuffer> => {
  const r = await fetch(url(f));
  if (!r.ok) throw new Error(`Fichier introuvable : ${f}`);
  return r.arrayBuffer();
};

const memoCouleur = new Map<string, Rvb>();
let pinceau: CanvasRenderingContext2D | null = null;
/** couleur CSS, quelle que soit son écriture (rgb, oklch, color-mix…) */
function couleur(c: string): Rvb {
  const vu = memoCouleur.get(c);
  if (vu) return vu;
  const m = c.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/);
  let v: Rvb;
  if (m) v = [+m[1] / 255, +m[2] / 255, +m[3] / 255, m[4] === undefined ? 1 : +m[4]];
  else {
    pinceau ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
    pinceau.clearRect(0, 0, 1, 1);
    pinceau.fillStyle = c;
    pinceau.fillRect(0, 0, 1, 1);
    const d = pinceau.getImageData(0, 0, 1, 1).data;
    v = [d[0] / 255, d[1] / 255, d[2] / 255, d[3] / 255];
  }
  memoCouleur.set(c, v);
  return v;
}
/** couleur posée sur du blanc : évite les transparences pour les fonds et les textes */
const surBlanc = ([r, g, b, a]: Rvb, o = 1): [number, number, number] => [r, g, b].map((x) => 1 - (1 - x) * a * o) as [number, number, number];

/** caractères que les polices n'ont pas : même dessin, autre code */
const AUTRES: Record<string, string> = { '\u202f': '\u00a0', '\u2009': '\u00a0', '\u2011': '-', '⟂': '⊥', '⩽': '≤', '⩾': '≥' };

class Feuille {
  private cles = new Map<string, PDFName>();
  constructor(
    private page: PDFPage,
    private origine: DOMRect,
    private polices: Map<NomPolice, Police>,
    private images: Map<string, PDFImage>,
    readonly manquants: Set<string>
  ) {}
  private get z() {
    return this.origine.width / LARGEUR;
  }
  X = (x: number) => ((x - this.origine.left) / this.z) * K;
  Y = (y: number) => A4[1] - ((y - this.origine.top) / this.z) * K;

  private cle(p: Police): PDFName {
    let k = this.cles.get(p.nom);
    if (!k) this.cles.set(p.nom, (k = this.page.node.newFontDictionary(p.nom, p.pdf.ref)));
    return k;
  }

  private rang(st: CSSStyleDeclaration): Police[] {
    const ital = st.fontStyle === 'italic', w = +st.fontWeight || 400;
    const stix = (g: boolean): NomPolice => (ital ? (g ? 'stix-700i' : 'stix-400i') : g ? 'stix-700' : 'stix-400');
    const S = stix(w >= 600), D: NomPolice = w >= 800 ? 'sans-800' : w >= 600 ? 'sans-700' : 'sans-400';
    const L: NomPolice[] = ital || /stix/i.test(st.fontFamily.split(',')[0]) ? [S, D, 'signes'] : [D, S, 'signes'];
    return L.map((n) => this.polices.get(n)!);
  }

  /** découpe un mot selon la police qui possède chaque caractère */
  private morceaux(t: string, L: Police[]): { t: string; p: Police }[] {
    const M: { t: string; p: Police }[] = [];
    for (const c0 of t) {
      const c = L.some((p) => p.a(c0)) ? c0 : (AUTRES[c0] ?? c0);
      const p = L.find((q) => q.a(c));
      if (!p) {
        if (!/[\ufe0f\u200b\u00ad]/.test(c)) this.manquants.add(c);
        continue;
      }
      const d = M[M.length - 1];
      if (d && d.p === p) d.t += c;
      else M.push({ t: c, p });
    }
    return M;
  }

  /** trait au-dessus d'une lettre */
  private barre(x1: number, x2: number, y: number, corps: number, c: [number, number, number]) {
    const h = y + corps * 0.82, m = corps * 0.04;
    this.page.pushOperators(setStrokingRgbColor(...c), setLineWidth(corps * 0.08), moveTo(x1 + m, h), lineTo(x2 - m, h), stroke());
  }

  /** écrit un mot : (x, y) = début de la ligne de base, en points ; `m` = repère de la figure */
  private ecrire(t: string, x: number, y: number, corps: number, st: CSSStyleDeclaration, c: [number, number, number], rot = 0, halo?: { c: [number, number, number]; w: number }) {
    // A suivi d'une barre combinante (événement contraire, moyenne) : la lettre, puis un trait au-dessus
    const B = t.match(/^([^]*?)(.)[\u0304\u0305]([^]*)$/u);
    if (B) {
      const L = this.rang(st), l = (u: string) => this.morceaux(u, L).reduce((w, m) => w + m.p.pdf.widthOfTextAtSize(m.t, corps), 0);
      this.ecrire(B[1], x, y, corps, st, c, rot, halo);
      this.ecrire(B[2], x + l(B[1]), y, corps, st, c, rot, halo);
      this.barre(x + l(B[1]), x + l(B[1] + B[2]), y, corps, c);
      this.ecrire(B[3], x + l(B[1] + B[2]), y, corps, st, c, rot, halo);
      return;
    }
    for (const { t: s, p } of this.morceaux(t, this.rang(st))) {
      const r = (rot * Math.PI) / 180, co = Math.cos(r), si = Math.sin(r);
      const pose = [setFontAndSize(this.cle(p), corps), setTextMatrix(co, si, -si, co, x, y)];
      const code = p.pdf.encodeText(s);
      if (halo) this.page.pushOperators(pushGraphicsState(), beginText(), ...pose, setTextRenderingMode(TextRenderingMode.Outline), setLineWidth(halo.w), setStrokingRgbColor(...halo.c), showText(code), endText(), popGraphicsState());
      this.page.pushOperators(beginText(), ...pose, setFillingRgbColor(...c), showText(code), endText());
      const l = p.pdf.widthOfTextAtSize(s, corps);
      x += l * co;
      y += l * si;
    }
  }

  private cadre(x: number, y: number, w: number, h: number, r: number) {
    r = Math.min(r, w / 2, h / 2);
    const k = r * 0.4477;
    if (r < 0.1) return [moveTo(x, y), lineTo(x + w, y), lineTo(x + w, y + h), lineTo(x, y + h), closePath()];
    return [
      moveTo(x + r, y), lineTo(x + w - r, y), appendBezierCurve(x + w - k, y, x + w, y + k, x + w, y + r),
      lineTo(x + w, y + h - r), appendBezierCurve(x + w, y + h - k, x + w - k, y + h, x + w - r, y + h),
      lineTo(x + r, y + h), appendBezierCurve(x + k, y + h, x, y + h - k, x, y + h - r),
      lineTo(x, y + r), appendBezierCurve(x, y + k, x + k, y, x + r, y), closePath()
    ];
  }

  /** fond et bordures d'un élément */
  private boite(e: Element, st: CSSStyleDeclaration, o: number) {
    const b = e.getBoundingClientRect();
    if (b.width < 0.5 || (b.height < 0.5 && !parseFloat(st.borderBottomWidth) && !parseFloat(st.borderTopWidth))) return;
    const x = this.X(b.left), y = this.Y(b.bottom), w = this.X(b.right) - x, h = this.Y(b.top) - y;
    const r = (st.borderTopLeftRadius.endsWith('%') ? (parseFloat(st.borderTopLeftRadius) / 100) * Math.min(b.width, b.height) / this.z : parseFloat(st.borderTopLeftRadius) || 0) * K;
    const f = couleur(st.backgroundColor);
    if (f[3] > 0.01) this.page.pushOperators(setFillingRgbColor(...surBlanc(f, o)), ...this.cadre(x, y, w, h, r), fill());
    const cotes = (['Top', 'Right', 'Bottom', 'Left'] as const).map((s) => {
      const style = st[`border${s}Style`];
      return { w: style === 'none' || style === 'hidden' ? 0 : parseFloat(st[`border${s}Width`]) * K, c: couleur(st[`border${s}Color`]) };
    });
    if (!cotes.some((c) => c.w > 0 && c.c[3] > 0.01)) return;
    const [T, R, B, L] = cotes, m = T.w;
    const tour = cotes.every((c) => c.w > 0 && c.c.join() === T.c.join()) && T.w === R.w && R.w === B.w;
    if (tour) {
      this.page.pushOperators(setStrokingRgbColor(...surBlanc(T.c, o)), setLineWidth(m), ...this.cadre(x + m / 2, y + m / 2, w - m, h - m, Math.max(0, r - m / 2)), stroke());
      if (L.w > m) this.page.pushOperators(pushGraphicsState(), ...this.cadre(x, y, w, h, r), clip(), endPath(), setFillingRgbColor(...surBlanc(L.c, o)), ...this.cadre(x, y, L.w, h, 0), fill(), popGraphicsState());
      return;
    }
    const plein = (c: Rvb, X: number, Y: number, W: number, H: number) => c[3] > 0.01 && W > 0 && H > 0 && this.page.pushOperators(setFillingRgbColor(...surBlanc(c, o)), ...this.cadre(X, Y, W, H, 0), fill());
    plein(T.c, x, y + h - T.w, w, T.w);
    plein(B.c, x, y, w, B.w);
    plein(L.c, x, y, L.w, h);
    plein(R.c, x + w - R.w, y, R.w, h);
  }

  private texte(n: Text, st: CSSStyleDeclaration, deco: '' | 'over' | 'under', o: number) {
    const corps = parseFloat(st.fontSize), c = surBlanc(couleur(st.color), o), maj = st.textTransform === 'uppercase';
    const montee = Math.round(this.rang(st)[0].montee * corps), lettre = !!parseFloat(st.letterSpacing);
    const R = document.createRange();
    const poser = (i: number, j: number) => {
      R.setStart(n, i);
      R.setEnd(n, j);
      const B = [...R.getClientRects()].filter((b) => b.width > 0);
      if (!B.length) return;
      if (j - i > 1 && (lettre || B.length > 1)) {
        for (let k = i; k < j; k++) poser(k, k + 1);
        return;
      }
      const b = B[0], x = this.X(b.left), y = this.Y(b.top + montee * this.z), t = n.data.slice(i, j);
      this.ecrire(maj ? t.toUpperCase() : t, x, y, corps * K, st, c);
      if (deco === 'over') this.barre(x, this.X(b.right), y, corps * K, c);
      else if (deco) {
        const h = y - corps * K * 0.12;
        this.page.pushOperators(setStrokingRgbColor(...c), setLineWidth(corps * K * 0.07), moveTo(x, h), lineTo(this.X(b.right), h), stroke());
      }
    };
    for (const m of n.data.matchAll(/\S+/g)) poser(m.index, m.index + m[0].length);
  }

  /** figure SVG : chaque forme est redessinée dans son propre repère */
  private svg(e: SVGElement, o: number) {
    const nom = e.tagName.toLowerCase();
    if (/^(defs|marker|clippath|title|desc|style|lineargradient|radialgradient|mask|metadata)$/.test(nom)) return;
    const st = getComputedStyle(e);
    if (st.display === 'none' || st.visibility === 'hidden') return;
    o *= +st.opacity;
    if (nom === 'text') return this.texteSvg(e as SVGTextElement, o);
    const d = chemin(e, nom);
    if (d) {
      const m = (e as SVGGraphicsElement).getScreenCTM();
      if (!m) return;
      const peindre = (v: string, a: string): { c: [number, number, number]; o: number } | null => {
        if (v === 'none' || v.startsWith('url(')) return null;
        const c = couleur(v), op = c[3] * +a * o;
        return op < 0.01 ? null : { c: [c[0], c[1], c[2]], o: op };
      };
      const f = nom === 'line' ? null : peindre(st.fill, st.fillOpacity), s = peindre(st.stroke, st.strokeOpacity), w = parseFloat(st.strokeWidth);
      if (!f && !(s && w)) return;
      this.page.pushOperators(pushGraphicsState(), this.repere(m));
      const tirets = st.strokeDasharray === 'none' ? undefined : st.strokeDasharray.split(/[ ,]+/).map(parseFloat);
      this.page.drawSvgPath(d, {
        x: 0, y: 0,
        ...(f ? { color: rgb(...f.c), ...(f.o < 1 ? { opacity: f.o } : {}) } : {}),
        ...(s && w ? { borderColor: rgb(...s.c), borderWidth: w, ...(s.o < 1 ? { borderOpacity: s.o } : {}), borderLineCap: st.strokeLinecap === 'round' ? LineCapStyle.Round : LineCapStyle.Butt, ...(tirets && tirets.some((t) => t > 0) ? { borderDashArray: tirets } : {}) } : {})
      });
      if (nom === 'line' && s && st.markerEnd !== 'none' && st.markerEnd) this.pointe(e as SVGLineElement, s.c, w);
      this.page.pushOperators(popGraphicsState());
      return;
    }
    for (const f of e.children) this.svg(f as SVGElement, o);
  }
  /** repère d'un élément SVG → repère de la page (l'axe vertical des tracés de pdf-lib est déjà retourné) */
  private repere(m: DOMMatrix) {
    const k = K / this.z;
    return concatTransformationMatrix(m.a * k, -m.b * k, -m.c * k, m.d * k, this.X(m.e), this.Y(m.f));
  }
  /** pointe de flèche au bout d'une branche d'arbre */
  private pointe(l: SVGLineElement, c: [number, number, number], w: number) {
    const [x1, y1, x2, y2] = (['x1', 'y1', 'x2', 'y2'] as const).map((a) => l[a].baseVal.value);
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, u = (x2 - x1) / L, v = (y2 - y1) / L, t = 7 * w;
    const P = [[x2, y2], [x2 - u * t - (v * t) / 2, y2 - v * t + (u * t) / 2], [x2 - u * t + (v * t) / 2, y2 - v * t - (u * t) / 2]];
    this.page.drawSvgPath(`M${P.map((p) => p.join(' ')).join(' L')} Z`, { x: 0, y: 0, color: rgb(...c) });
  }

  private texteSvg(e: SVGTextElement, o: number) {
    const m = e.getScreenCTM();
    if (!m) return;
    // caractères affichés, avec l'élément qui donne leur style
    const C: { c: string; e: Element }[] = [];
    const W = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let n = W.nextNode() as Text | null; n; n = W.nextNode() as Text | null) for (let i = 0; i < n.data.length; i++) C.push({ c: n.data[i], e: n.parentElement! });
    const N = e.getNumberOfChars();
    let L = C;
    if (L.length !== N) {
      L = C.map((z) => (/[\t\n\r ]/.test(z.c) ? { ...z, c: ' ' } : z)).filter((z, i, t) => z.c !== ' ' || (i > 0 && t[i - 1].c !== ' '));
      while (L.length && L[L.length - 1].c === ' ') L.pop();
    }
    this.page.pushOperators(pushGraphicsState(), this.repere(m));
    for (let i = 0; i < Math.min(N, L.length); ) {
      if (!L[i].c.trim()) {
        i++;
        continue;
      }
      let j = i + 1;
      while (j < L.length && j < N && L[j].c.trim() && L[j].e === L[i].e) j++;
      const st = getComputedStyle(L[i].e), p = e.getStartPositionOfChar(i);
      const s = couleur(st.stroke === 'none' ? 'rgba(0, 0, 0, 0)' : st.stroke), f = couleur(st.fill === 'none' ? 'rgba(0, 0, 0, 0)' : st.fill);
      if (f[3] > 0.01) this.ecrire(L.slice(i, j).map((z) => z.c).join(''), p.x, -p.y, parseFloat(st.fontSize), st, surBlanc(f, o * +st.fillOpacity), -e.getRotationOfChar(i), s[3] > 0.01 && parseFloat(st.strokeWidth) ? { c: surBlanc(s), w: parseFloat(st.strokeWidth) } : undefined);
      if (/overline/.test(st.textDecorationLine)) this.barre(p.x, e.getEndPositionOfChar(j - 1).x, -p.y, parseFloat(st.fontSize), surBlanc(f, o));
      i = j;
    }
    this.page.pushOperators(popGraphicsState());
  }

  parcourir(e: Element, deco: '' | 'over' | 'under' = '', o = 1) {
    if (e instanceof SVGElement) return this.svg(e, o);
    const st = getComputedStyle(e);
    if (st.display === 'none' || st.visibility === 'hidden') return;
    o *= +st.opacity;
    if (st.display !== 'contents') this.boite(e, st, o);
    if (e instanceof HTMLImageElement) {
      const im = this.images.get(e.src), b = e.getBoundingClientRect();
      if (im) this.page.drawImage(im, { x: this.X(b.left), y: this.Y(b.bottom), width: this.X(b.right) - this.X(b.left), height: this.Y(b.top) - this.Y(b.bottom) });
      return;
    }
    if (e.matches('.dn > li, .pu > li')) {
      // la puce des données est un décor de la feuille de style : elle est redessinée ici
      const b = e.getBoundingClientRect(), c = surBlanc(couleur(getComputedStyle(e, '::before').backgroundColor)), t = 5 * K;
      this.page.pushOperators(setFillingRgbColor(...c), ...this.cadre(this.X(b.left) + 4 * K, this.Y(b.top) - 9.5 * K - t / 2, t, t, t / 2), fill());
    }
    if (/overline/.test(st.textDecorationLine)) deco = 'over';
    else if (/underline/.test(st.textDecorationLine)) deco = 'under';
    for (const n of e.childNodes) {
      if (n.nodeType === Node.TEXT_NODE) this.texte(n as Text, st, deco, o);
      else if (n.nodeType === Node.ELEMENT_NODE) this.parcourir(n as Element, deco, o);
    }
  }
}

const num = (e: Element, a: string) => parseFloat(e.getAttribute(a) || '0') || 0;
/** forme SVG → tracé */
function chemin(e: SVGElement, nom: string): string | null {
  const v = (a: string) => num(e, a);
  const pts = () => (e.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
  const rond = (x: number, y: number, a: number, b: number) => `M${x - a} ${y} A${a} ${b} 0 1 0 ${x + a} ${y} A${a} ${b} 0 1 0 ${x - a} ${y} Z`;
  switch (nom) {
    case 'path':
      return e.getAttribute('d');
    case 'line':
      return `M${v('x1')} ${v('y1')} L${v('x2')} ${v('y2')}`;
    case 'circle':
      return rond(v('cx'), v('cy'), v('r'), v('r'));
    case 'ellipse':
      return rond(v('cx'), v('cy'), v('rx'), v('ry'));
    case 'polygon':
    case 'polyline': {
      const P = pts(), L: string[] = [];
      for (let i = 0; i + 1 < P.length; i += 2) L.push(`${P[i]} ${P[i + 1]}`);
      return L.length ? `M${L.join(' L')}${nom === 'polygon' ? ' Z' : ''}` : null;
    }
    case 'rect': {
      const x = v('x'), y = v('y'), w = v('width'), h = v('height'), r = Math.min(v('rx') || v('ry'), w / 2, h / 2);
      if (!r) return `M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`;
      return `M${x + r} ${y} L${x + w - r} ${y} A${r} ${r} 0 0 1 ${x + w} ${y + r} L${x + w} ${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} L${x + r} ${y + h} A${r} ${r} 0 0 1 ${x} ${y + h - r} L${x} ${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
    }
    default:
      return null;
  }
}

/** Fabrique le PDF des pages affichées. `manquants` : caractères sans dessin (contrôlé par les tests). */
export async function versPdf(pages: HTMLElement[], titre: string): Promise<{ octets: Uint8Array; manquants: string[] }> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(titre);
  doc.setLanguage('fr');
  const polices = new Map<NomPolice, Police>();
  await Promise.all(
    POLICES.map(async (nom) => {
      const b = await charger(`${nom}.ttf`);
      const f = fontkit.create(new Uint8Array(b));
      const pdf = await doc.embedFont(b, { features: { liga: false, kern: false } });
      polices.set(nom, { nom, pdf, a: (c) => f.hasGlyphForCodePoint(c.codePointAt(0)!), montee: f.ascent / f.unitsPerEm });
    })
  );
  const images = new Map<string, PDFImage>();
  for (const src of new Set(pages.flatMap((p) => [...p.querySelectorAll('img')].map((i) => i.src)))) images.set(src, await doc.embedJpg(await (await fetch(src)).arrayBuffer()));
  const manquants = new Set<string>();
  for (const p of pages) {
    const f = new Feuille(doc.addPage(A4), p.getBoundingClientRect(), polices, images, manquants);
    f.parcourir(p);
    // laisse l'écran respirer entre deux pages
    await new Promise((r) => setTimeout(r));
  }
  return { octets: await doc.save(), manquants: [...manquants] };
}
