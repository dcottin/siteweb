import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { CATALOGUE_BREVET, defSequence } from '../../content/index';
import { construireSequence, styleNiveau } from '../sequence/commun';
import { Bulle } from '../../components/Mascotte';

/** Onglet « Automatismes du brevet » : 42 automatismes en six thèmes, chacun avec activité, cours et exercices. */
export default function Brevet() {
  const a = useApp();
  const themes = CATALOGUE_BREVET.filter((s) => a.ouvert(`seq:${s.id}`));
  return (
    <div className="colonne" style={styleNiveau('3e')}>
      <h1 className="text-2xl font-black">Automatismes du brevet</h1>
      <Bulle>Choisir un automatisme, puis faire son activité, son cours ou ses exercices.</Bulle>
      {!themes.length && <p className="carte mt-3">Les automatismes du brevet ne sont pas ouverts pour la classe.</p>}
      {themes.map((s) => {
        const c = construireSequence(a, s.id);
        return (
          <section key={s.id} className="mt-5" data-testid={`brevet-${s.k}`}>
            <h2 className="titre-section">
              <span aria-hidden="true">{s.ic}</span> <Link to={`/sequence/${s.id}`}>{s.titre}</Link>
            </h2>
            <div className="liste">
              {defSequence(s.id)?.parties.map((p, k) => {
                const E = c?.plan.filter((e) => e.partie === k) || [];
                if (!E.length) return null;
                const ex = E.find((e) => e.id.startsWith('ex'));
                return (
                  <div key={k} className="ligne automatisme">
                    <span>
                      {p.t}
                      {ex?.fait && <span className="detail">Trois niveaux validés</span>}
                    </span>
                    <span className="liens">
                      {E.map((e) =>
                        e.ouvert ? (
                          <Link key={e.id} to={e.to} className="btn sec petit">
                            {e.t.replace(/ \d+$/, '')}
                          </Link>
                        ) : null
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
