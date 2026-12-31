/**
 * Tableaux étroits (téléphone) : les colonnes gardent la même largeur et aucun mot n'est coupé.
 * Si un intitulé ne tient pas, tout le tableau s'élargit et défile dans son cadre (.tw).
 */
function ajuster(t: HTMLTableElement) {
  const L = t.rows[0]?.cells.length || 0;
  if (L < 2 || !t.offsetParent || !t.parentElement) return;
  t.style.minWidth = '';
  const c = [...t.querySelectorAll<HTMLElement>('th, td')].filter((x) => x.scrollWidth > x.clientWidth + 1);
  if (!c.length) return;
  const premiere = t.rows[0].cells[0].offsetWidth / t.offsetWidth;
  const besoin = c.map((x) => ((x as HTMLTableCellElement).cellIndex ? ((x.scrollWidth + 5) * (L - 1)) / (1 - premiere) : (x.scrollWidth + 5) / premiere));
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
