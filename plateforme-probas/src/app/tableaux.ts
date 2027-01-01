/**
 * Tableaux étroits (téléphone) : les colonnes gardent la même largeur et aucun mot n'est coupé.
 * Si un intitulé ne tient pas, la première colonne s'élargit, puis, s'il le faut, tout le tableau, qui défile dans son cadre (.tw).
 */
const coupees = (t: HTMLTableElement) => [...t.querySelectorAll<HTMLTableCellElement>('th, td')].filter((x) => x.scrollWidth > x.clientWidth + 1);
function ajuster(t: HTMLTableElement) {
  const L = t.rows[0]?.cells.length || 0;
  if (L < 2 || !t.offsetParent || !t.parentElement) return;
  const entete = t.rows[0].cells[0];
  t.style.minWidth = '';
  entete.style.width = '';
  let c = coupees(t);
  if (!c.length) return;
  if (c.every((x) => !x.cellIndex)) {
    entete.style.width = `${Math.max(...c.map((x) => x.scrollWidth)) + 5}px`;
    if (!coupees(t).length) return;
    entete.style.width = '';
    c = coupees(t);
  }
  const premiere = t.rows[0].cells[0].offsetWidth / t.offsetWidth;
  const besoin = c.map((x) => (x.cellIndex ? ((x.scrollWidth + 5) * (L - 1)) / (1 - premiere) : (x.scrollWidth + 5) / premiere));
  t.style.minWidth = `${Math.ceil(Math.max(...besoin))}px`;
}

export function surveillerTableaux(racine: HTMLElement): () => void {
  let prevu = 0;
  const tout = () => {
    cancelAnimationFrame(prevu);
    prevu = requestAnimationFrame(() => racine.querySelectorAll<HTMLTableElement>('table.qt').forEach(ajuster));
  };
  const obs = new MutationObserver(tout);
  obs.observe(racine, { childList: true, subtree: true });
  window.addEventListener('resize', tout);
  document.fonts?.ready.then(tout);
  tout();
  return () => {
    obs.disconnect();
    window.removeEventListener('resize', tout);
    cancelAnimationFrame(prevu);
  };
}
