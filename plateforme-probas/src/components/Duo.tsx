/**
 * Mise en page 1/3 – 2/3 : dès 1080 px, le contexte (situation, données, tableau, schéma) reste visible à gauche
 * (min 340 px, défilement indépendant) et la question, la réponse, l'aide et la correction sont à droite.
 * Sans contexte, ou sur tablette et smartphone, une seule colonne.
 */
import type { ReactNode } from 'react';

export default function Duo({ gauche, children, className = '' }: { gauche?: ReactNode; children: ReactNode; className?: string }) {
  if (!gauche) return <div className={`colonne ${className}`}>{children}</div>;
  return (
    <div className={`duo actif ${className}`} data-disposition="duo">
      <aside className="duo-g document" aria-label="Situation et données">
        {gauche}
      </aside>
      <div className="duo-d">{children}</div>
    </div>
  );
}
