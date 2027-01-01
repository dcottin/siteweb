/**
 * Boîte à outils des fichiers de contenu migrés depuis « Maths en série ».
 * Les contenus historiques manipulent des listes hétérogènes : `pick` et `shuffle` y renvoient donc
 * des valeurs non typées. Le moteur (src/engine) reste, lui, entièrement typé.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { pick as pickT, shuffle as shuffleT } from '../engine/random';

export { R, alea } from '../engine/random';
export { nf, rnd } from '../engine/format';
export { X, N, C, Y, Z, D, H, ACT_, SIT, EXO, AN, br, tk, FR, T } from '../engine/blocks';
export { K, CL, VIO, fg, tt, rc, ci, ln, sect, repere, fle, svg } from '../engine/svg';
export { arbre, order } from '../engine/questions';
export { SEQ, SEQX, F, NIV, G, NO, EX, PBS2, FILMS, SITU, ex, fmtMi } from '../engine/registre';

export const pick = (a: readonly any[]): any => pickT(a);
export const shuffle = (a: readonly any[]): any[] => shuffleT(a);
