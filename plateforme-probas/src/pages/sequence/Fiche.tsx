import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import '../../styles/fiche.css';
import { EcranSequence, type CtxSequence } from './commun';
import { useApp } from '../../app/contexte';
import FeuillesA4 from '../../pdf/FeuillesA4';
import { choixDocuments, construire, type SourceA4 } from '../../pdf/documents';

/** Fiche à imprimer : on choisit les documents, l'aperçu suit, le PDF se télécharge directement. */
export default function Fiche() {
  return (
    <EcranSequence etape="fiche" titre="Fiche à imprimer">
      {(c) => <Atelier key={c.sid} c={c} />}
    </EcranSequence>
  );
}

type Version = 'eleve' | 'corrige' | 'deux';
const VERSIONS: [Version, string][] = [
  ['eleve', 'Élève, à compléter'],
  ['corrige', 'Corrigé'],
  ['deux', 'Les deux']
];

/** nom de fichier sans accent ni espace */
const nomFichier = (t: string) => `${t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.pdf`;

function Atelier({ c }: { c: CtxSequence }) {
  const { filiere, apercu } = useApp();
  const [tirage, setTirage] = useState(1);
  const S = useMemo<SourceA4>(() => ({ sid: c.sid, info: c.info, seq: c.seq, filiere, tirage }), [c.sid, c.info, c.seq, filiere, tirage]);
  const etapes = c.plan.filter((e) => e.ouvert).map((e) => e.id).join(' ');
  const choix = useMemo(() => choixDocuments(S, (e) => etapes.split(' ').includes(e)).filter((d) => apercu || !d.prof), [S, etapes, apercu]);
  const [sel, setSel] = useState<string[]>(() => choix.filter((d) => d.cle.startsWith('cours')).slice(0, 3).map((d) => d.cle));
  const [version, setVersion] = useState<Version>(apercu ? 'eleve' : 'corrige');
  const pris = useMemo(() => choix.filter((d) => sel.includes(d.cle)), [choix, sel]);
  const docs = useMemo(
    () => (version === 'deux' ? [false, true] : [version === 'corrige']).flatMap((cor) => pris.map((d) => construire(S, d.cle, cor))),
    [S, pris, version]
  );
  const [n, setN] = useState(0);
  const pages = useRef<HTMLDivElement>(null);
  const [etat, setEtat] = useState<'' | 'encours' | 'erreur'>('');
  const [pdf, setPdf] = useState<{ url: string; fichier: File } | null>(null);
  // un choix modifié : le PDF précédent ne correspond plus
  useEffect(() => {
    setPdf(null);
    setEtat('');
  }, [docs]);
  useEffect(() => () => void (pdf && URL.revokeObjectURL(pdf.url)), [pdf]);
  const onPages = useCallback((x: number) => setN(x), []);
  const basculer = (L: string[], oui: boolean) => setSel((s) => (oui ? [...new Set([...s, ...L])] : s.filter((x) => !L.includes(x))));

  const partageable = (f: File) => window.matchMedia('(pointer: coarse)').matches && !!navigator.canShare?.({ files: [f] });
  const partager = (f: File) => navigator.share({ files: [f], title: f.name }).catch(() => undefined);
  const creer = async () => {
    const zone = pages.current;
    if (!zone) return;
    setEtat('encours');
    try {
      const { versPdf } = await import('../../pdf/versPdf');
      // les pages sont relues à leur taille réelle, même si l'aperçu est réduit
      zone.classList.add('reel');
      let octets: Uint8Array, manquants: string[];
      try {
        ({ octets, manquants } = await versPdf([...zone.querySelectorAll<HTMLElement>('.page')], c.info.titre));
      } finally {
        zone.classList.remove('reel');
      }
      if (manquants.length) console.error(`Signes absents du PDF : ${manquants.join(' ')}`);
      const fichier = new File([octets as BlobPart], nomFichier(pris.length === 1 ? `${c.info.titre} ${pris[0].t}` : c.info.titre), { type: 'application/pdf' });
      const url = URL.createObjectURL(fichier);
      setPdf({ url, fichier });
      setEtat('');
      if (!partageable(fichier)) Object.assign(document.createElement('a'), { href: url, download: fichier.name }).click();
    } catch (e) {
      console.error(e);
      setEtat('erreur');
    }
  };

  const groupes = [...new Set(choix.map((d) => d.groupe))];
  return (
    <>
      <div className="carte atelier no-print">
        <div className="groupes">
          {groupes.map((g) => {
            const D = choix.filter((d) => d.groupe === g), tous = D.every((d) => sel.includes(d.cle));
            return (
              <fieldset key={g}>
                <legend>{g}</legend>
                {D.map((d) => (
                  <label key={d.cle}>
                    <input type="checkbox" checked={sel.includes(d.cle)} onChange={(e) => basculer([d.cle], e.target.checked)} /> {d.t}
                  </label>
                ))}
                {D.length > 1 && (
                  <button type="button" className="lien" onClick={() => basculer(D.map((d) => d.cle), !tous)}>
                    {tous ? 'Tout décocher' : 'Tout cocher'}
                  </button>
                )}
              </fieldset>
            );
          })}
        </div>
        {apercu && (
          <div className="version" role="radiogroup" aria-label="Version">
            {VERSIONS.map(([v, t]) => (
              <label key={v}>
                <input type="radio" name="version" checked={version === v} onChange={() => setVersion(v)} /> {t}
              </label>
            ))}
            <button type="button" className="lien" onClick={() => setTirage((t) => t + 1)}>
              Changer les valeurs
            </button>
          </div>
        )}
        <div className="actions">
          <button type="button" className="btn" disabled={!n || !pris.length || etat === 'encours'} onClick={creer}>
            {etat === 'encours' ? 'Préparation du PDF…' : `Créer le PDF${pris.length && n ? ` (${n} page${n > 1 ? 's' : ''})` : ''}`}
          </button>
          {pdf && (
            <>
              {partageable(pdf.fichier) && (
                <button type="button" className="btn sec" onClick={() => partager(pdf.fichier)}>
                  Enregistrer ou imprimer
                </button>
              )}
              <a className="btn sec" href={pdf.url} target="_blank" rel="noreferrer" data-testid="ouvrir-pdf">
                Ouvrir le PDF
              </a>
            </>
          )}
        </div>
        {!pris.length && <p className="text-sm">Cocher au moins un document.</p>}
        {etat === 'erreur' && <p className="verdict ko">Le PDF n’a pas pu être créé. Vérifier la connexion, puis recommencer.</p>}
      </div>
      <FeuillesA4 docs={docs} chapitre={c.info.titre} refPages={pages} onPages={onPages} />
    </>
  );
}
