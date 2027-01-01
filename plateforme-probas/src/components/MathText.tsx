/**
 * Rendu mathématique des contenus : écriture courte (_x, u~n, {a|b}, *mot*, {{mot}}, ¬A, P[A](B)) → HTML typographié,
 * mise en forme des énoncés (une information par ligne, données en puces, consigne en gras),
 * cases de réponse insérées à leur place, jamais seules sur une ligne.
 */
import parse, { domToReact, Element, type DOMNode, type HTMLReactParserOptions } from 'html-react-parser';
import { Fragment, type ReactNode } from 'react';
import { cles, toHtml } from '../engine/mathText';
import { aere, aereQ, colle } from '../engine/enonces';

export type ModeTexte = 'texte' | 'situation' | 'question' | 'ligne';

/** Une case reste collée au mot qui la précède et à celui qui la suit (portage de « soigne »). */
export const soigne = (h: string): string =>
  h
    .replace(/([^\s<>]+[ \u00a0]?)?(<span data-f="\d+"><\/span>)([ \u00a0]?[^\s<>]+)?/g, (_m, a = '', c: string, b = '') => `<span class="nw">${a}${c}${b}</span>`)
    .replace(/([^\s<>]+[ \u00a0]?)?(<span class="trou" data-mot="[^"]*"><\/span>)([ \u00a0]?[^\s<>]+)?/g, (_m, a = '', c: string, b = '') => `<span class="nw">${a}${c}${b}</span>`);

/** HTML final d'un texte en écriture courte. */
export function htmlDe(src: string, mode: ModeTexte = 'texte', trous = false): string {
  let h = toHtml(src);
  if (mode === 'situation') h = aere(h);
  else if (mode === 'question') h = aereQ(h);
  else h = colle(h);
  return soigne(cles(h, trous ? 'trou' : 'cle'));
}

interface Props {
  src: string;
  mode?: ModeTexte;
  /** case de réponse n° k */
  champ?: (k: number) => ReactNode;
  /** mot du cours à compléter n° i */
  trou?: (mot: string, i: number) => ReactNode;
  className?: string;
  as?: 'div' | 'span';
  /** HTML déjà converti (pas d'écriture courte) */
  html?: boolean;
}

export function rendreHtml(h: string, champ?: Props['champ'], trou?: Props['trou']): ReactNode {
  let n = 0;
  const options: HTMLReactParserOptions = {
    replace(node: DOMNode) {
      if (!(node instanceof Element)) return undefined;
      if (node.name === 'span' && node.attribs['data-f'] !== undefined && champ) return <Fragment>{champ(Number(node.attribs['data-f']))}</Fragment>;
      if (node.name === 'span' && node.attribs.class === 'trou' && trou) return <Fragment>{trou(node.attribs['data-mot'] || '', n++)}</Fragment>;
      if (node.name === 'svg') return <span className="figure-html" dangerouslySetInnerHTML={{ __html: surligne(svgOuter(node)) }} />;
      return undefined;
    }
  };
  return parse(h, options);
}

/** Les figures SVG sont insérées telles quelles (plus rapide et fidèle que leur conversion en éléments React). */
function svgOuter(e: Element): string {
  const attrs = Object.entries(e.attribs)
    .map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`)
    .join(' ');
  const inner = (e.children as DOMNode[]).map(serialiser).join('');
  return `<svg ${attrs}>${inner}</svg>`;
}
function serialiser(n: DOMNode): string {
  if (n.type === 'text') return (n as unknown as { data: string }).data.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  if (n instanceof Element) {
    const attrs = Object.entries(n.attribs)
      .map(([k, v]) => ` ${k}="${String(v).replace(/"/g, '&quot;')}"`)
      .join('');
    return `<${n.name}${attrs}>${(n.children as DOMNode[]).map(serialiser).join('')}</${n.name}>`;
  }
  return '';
}

export default function MathText({ src, mode = 'texte', champ, trou, className, as = 'div', html }: Props) {
  const h = html ? soigne(src) : htmlDe(src, mode, !!trou);
  const T = as;
  return <T className={className}>{rendreHtml(h, champ, trou)}</T>;
}

/** ¬A dans une figure → A surligné : <tspan> dans un dessin (une balise HTML le couperait), <span> ailleurs */
const coordonnees = (balise: string): string =>
  balise.replace(/ (d|viewBox|points|transform|x|y|x1|x2|y1|y2|cx|cy|r|width|height|style)="[^"]*"/g, (a) => a.replace(/[\u00a0\u202f]|&nbsp;/g, ' ').replace(/−/g, '-'));
export const surligne = (html: string): string =>
  html
    // la typographie (espaces insécables, signe −) n'a pas sa place dans les coordonnées d'un dessin
    .replace(/<[a-z][^>]*>/gi, coordonnees)
    .split(/(<svg[^]*?<\/svg>)/)
    .map((z, k) => z.replace(/¬([A-Z])(?=[^<>]*<)/g, k % 2 ? '<tspan text-decoration="overline">$1</tspan>' : '<span class="ovl">$1</span>'))
    .join('');

/** Figure (SVG ou HTML déjà prêt). */
export function Figure({ html, className = '' }: { html?: string; className?: string }) {
  if (!html) return null;
  return <div className={`figure-html ${className}`} dangerouslySetInnerHTML={{ __html: surligne(html) }} />;
}

export { domToReact };
