/* Contenu migré depuis Maths en série (src/texte.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { V, FR, nf } from './content';
export const plain: any = (s?: any) => String(s).replace(/<[^>]+>/g, '');
export const UNI: any = 'cm²|cm³|m²|m³|dm²|dm³|mm²|km²|cm|mm|dm|km\\/h|km|m|€|%|kg|g|cL|mL|L|h|min|s|°C|pas';
export const uns: any = (s?: any) =>
  s == null
    ? s
    : s
        .split(/(<[^>]+>)/)
        .map((t?: any) =>
          t[0] === '<'
            ? t
            : t
                .replace(/(^|[\s(])-(?=\d)/g, '$1−')
                .replace(new RegExp(`(\\d) (?=(?:${UNI})(?![a-zà-ü]))`, 'g'), '$1\u00a0')
                .replace(/ ([?!:;»])/g, '\u00a0$1')
                .replace(/« /g, '«\u00a0')
                .replace(/ ([×=−+≈]) ?/g, (m?: any, o?: any, i?: any, t?: any) => '\u00a0' + o + (m.length > 2 ? '\u00a0' : ''))
        )
        .join('')
        .replace(/\u00a0([=≈+−])\u00a0/g, ' $1\u00a0')
        .replace(/(^|[^\d,\u202f])1(<i class="v">)/g, '$1$2');
export const cz: any = (s?: any) =>
  s
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
    .replace(/\*([^*]+)\*/g, '<b class="def">$1</b>')
    .replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>')
    .replace(/\b([uvq])~(\(?)([a-z])\b/g, (_?: any, u?: any, p?: any, n?: any) => `${V(u)}<sub>${V(n)}</sub>`)
    .replace(/\b([uv])~(\d+)/g, (_?: any, u?: any, n?: any) => `${V(u)}<sub>${n}</sub>`)
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_?: any, a?: any, b?: any) => FR(a, b))
    .replace(/_([a-zA-Z])(?![a-zA-Z])/g, (_?: any, l?: any) => V(l));
export const de_: any = (m?: any) => (/^[aeiouyhéèêâîôAEIOUYHÉÈÊ]/.test(m) ? "d'" : 'de ') + m;
export const PLUR: any = (n?: any, a?: any, b: any = a + 's') => `${nf(n)} ${Math.abs(n) >= 2 ? b : a}`;
