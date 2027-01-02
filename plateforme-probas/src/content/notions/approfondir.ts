/**
 * Petits exercices supplémentaires des niveaux 2 et 3 : ils évitent de reposer les formes du niveau 1 et font
 * vraiment monter la difficulté (plusieurs étapes, question à l'envers, erreur à expliquer, choix de la méthode).
 * PLUS(notion, niveau, générateur) ; le générateur renvoie [énoncé, question, question…], comme dans petits.ts.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { MN1 } from './petits';
import type { BlocQuestion } from '../../engine/blocks';

export const PLUS = (id: string, lv: 1 | 2 | 3, g: () => [string | [string, string], ...BlocQuestion[]]): void => MN1(id, lv, g);

/** Programme Python affiché tel quel. */
export const PY = (...l: string[]): string =>
  `<pre class="py">${l.map((z) => z.replace(/</g, '&lt;').replace(/\*/g, '&#42;').replace(/ /g, '&nbsp;')).join('<br>')}</pre>`;
