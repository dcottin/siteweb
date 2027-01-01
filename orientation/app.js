// « Ma boussole d'orientation » : interface élève et espace professeur.
// Page gardée en mémoire par le navigateur avec des fichiers plus récents : la recharger une fois (même numéro que dans index.html).
const OR_V = '20270101e';
if (window.OR_PAGE !== OR_V && !location.search.includes(OR_V)) { location.replace(location.pathname + '?maj=' + OR_V + location.hash); throw new Error('rechargement'); }
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Math.random().toString(36).slice(2, 10);
  const frDate = d => { if (!d) return ''; const x = new Date(d.length === 10 ? d + 'T12:00:00' : d); return isNaN(x) ? esc(d) : x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const depuis = t => { if (!t) return 'jamais'; const m = Math.round((Date.now() - t) / 60000); if (m < 2) return 'à l\u2019instant'; if (m < 60) return 'il y a ' + m + ' min'; const h = Math.round(m / 60); if (h < 24) return 'il y a ' + h + ' h'; const j = Math.round(h / 24); return j === 1 ? 'hier' : 'il y a ' + j + ' jours'; };

  let S = { sess: API.session(), me: null };
  const D = () => S.me.data;

  // ---------- Enregistrement automatique ----------
  let tSave = null, saving = false, dirty = false;
  function changed() {
    dirty = true; setSaveState('…');
    clearTimeout(tSave); tSave = setTimeout(flush, 700);
  }
  async function flush() {
    if (!dirty || saving || !S.sess) return;
    saving = true; dirty = false;
    try { await API.saveMe(S.sess, D()); setSaveState('Enregistré ✓'); }
    catch (e) { dirty = true; setSaveState('Non enregistré : ' + e.message, true); if (e.status === 401) return logout(); }
    finally { saving = false; if (dirty) { clearTimeout(tSave); tSave = setTimeout(flush, 1500); } }
  }
  window.addEventListener('beforeunload', e => { if (dirty) { flush(); e.preventDefault(); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  function setSaveState(t, bad) { const el = $('#save'); if (el) { el.textContent = t; el.classList.toggle('bad', !!bad); } }

  function toast(t, bad) {
    const el = document.createElement('div'); el.className = 'toast' + (bad ? ' bad' : ''); el.textContent = t; document.body.appendChild(el);
    setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3100);
  }

  // ---------- Progression ----------
  function scores(d) {
    const sc = Object.fromEntries(Object.keys(OR.PROFILS).map(k => [k, 0]));
    OR.GOUTS.forEach((g, i) => { const v = d.gouts && d.gouts[i]; if (typeof v === 'number') sc[g[0]] += v; });
    return Object.entries(sc).map(([k, v]) => ({ k, v, pct: Math.round(v / 8 * 100) })).sort((a, b) => b.v - a.v);
  }
  function nGouts(d) { return d.gouts ? Object.keys(d.gouts).length : 0; }
  function nQuiz(d) { return d.quiz ? Object.keys(d.quiz).length : 0; }
  function etat(d) {
    const g = nGouts(d), q = nQuiz(d), f = (d.favoris || []).length, dc = (d.decouvertes || []).length, v = (d.voeux || []).length;
    return {
      moi: { pct: Math.round((g + Math.min((d.qualites || []).length, 3) * 2) / (OR.GOUTS.length + 6) * 100), done: g === OR.GOUTS.length && (d.qualites || []).length >= 3 },
      chemins: { pct: Math.round(((d.cheminsVus || []).length + q) / (OR.CHEMINS.length + OR.QUIZ.length) * 100), done: q === OR.QUIZ.length },
      metiers: { pct: Math.min(100, Math.round(f / 3 * 100)), done: f >= 3 },
      decouvertes: { pct: Math.min(100, dc * 50), done: dc >= 2 },
      voeux: { pct: Math.min(100, Math.round(v / 3 * 100)), done: v >= 3 }
    };
  }
  function suggestions(d) {
    if (nGouts(d) < OR.GOUTS.length) return [];
    const top = scores(d).slice(0, 2).map(x => x.k);
    return OR.toutes().map(f => ({ f, m: f.p.reduce((t, p) => t + (p === top[0] ? 2 : p === top[1] ? 1 : 0), 0) })).filter(x => x.m > 0).sort((a, b) => b.m - a.m).map(x => x.f);
  }
  const famille = id => OR.toutes().find(f => f.id === id);
  function calendrier(me) { try { const c = JSON.parse(me.calendar || ''); if (Array.isArray(c) && c.length) return c; } catch {} return OR.CALENDRIER; }

  // ---------- Gabarits ----------
  function shell(title, body, opts = {}) {
    const nav = S.me && !opts.noNav ? `
      <nav class="bas" aria-label="Menu">
        <a href="#/" class="${opts.tab === 'home' ? 'on' : ''}"><span>🏠</span>Accueil</a>
        <a href="#/formations" class="${opts.tab === 'form' ? 'on' : ''}"><span>📍</span>Formations</a>
        <a href="#/calendrier" class="${opts.tab === 'cal' ? 'on' : ''}"><span>📅</span>Calendrier</a>
        <a href="#/bilan" class="${opts.tab === 'bilan' ? 'on' : ''}"><span>📄</span>Ma fiche</a>
      </nav>` : '';
    app.innerHTML = `
      <header class="haut"><a class="logo" href="#/">🧭 <b>Ma boussole</b><small>d\u2019orientation</small></a>
        ${S.me && !location.hash.startsWith('#/prof') ? `<span class="qui">${esc(S.me.pseudo)}<span id="save" class="save"></span></span>` : ''}</header>
      ${API.DEMO && !opts.noDemo ? '<div class="demo">Mode démo : les comptes restent sur cet appareil. Code de classe <b>DEMO3E</b> · espace professeur : <b>demo</b></div>' : ''}
      <main class="${opts.wide ? 'large' : ''}">${opts.back ? `<a class="retour" href="${opts.back}">← Retour</a>` : ''}${title ? `<h1>${title}</h1>` : ''}${body}</main>${nav}`;
    window.scrollTo(0, 0);
  }
  const barre = (pct, c) => `<div class="barre"><i style="width:${Math.max(0, Math.min(100, pct))}%;${c ? 'background:' + c : ''}"></i></div>`;
  const chips = (list, sel, attr, max) => `<div class="chips">${list.map(x => `<button class="chip ${sel.includes(x) ? 'on' : ''}" data-${attr}="${esc(x)}" ${max ? `data-max="${max}"` : ''}>${esc(x)}</button>`).join('')}</div>`;
  function bindChips(attr, key, max) {
    app.querySelectorAll(`[data-${attr}]`).forEach(b => b.onclick = () => {
      const v = b.dataset[attr], arr = D()[key] = D()[key] || [];
      const i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else { if (max && arr.length >= max) return toast('Maximum ' + max + ' choix : en retirer un d\u2019abord.'); arr.push(v); }
      b.classList.toggle('on'); changed(); const c = $(`#n-${key}`); if (c) c.textContent = arr.length;
    });
  }

  // ---------- Connexion ----------
  function viewLogin(mode = 'new') {
    shell('', `
      <section class="accueil">
        <div class="hero"><div class="big">🧭</div><h1>Ma boussole d\u2019orientation</h1>
          <p>Un parcours en 5 étapes pour réfléchir à son avenir après la 3e : ses goûts, les formations, les métiers, les découvertes et les vœux.</p></div>
        <div class="carte">
          <div class="onglets"><button class="${mode === 'new' ? 'on' : ''}" data-m="new">Créer mon compte</button><button class="${mode === 'old' ? 'on' : ''}" data-m="old">J\u2019ai déjà un compte</button></div>
          <form id="f" autocomplete="off">
            <label>Code de la classe <small>(donné par le professeur)</small><input name="code" required maxlength="8" autocapitalize="characters" placeholder="Exemple : K7P2QX" value="${API.DEMO ? 'DEMO3E' : ''}"></label>
            <label>Prénom et initiale du nom<input name="pseudo" required maxlength="24" placeholder="Exemple : Inès B."></label>
            <label>Code secret à 4 chiffres<input name="pin" required inputmode="numeric" pattern="\\d{4}" maxlength="4" type="password" placeholder="••••"></label>
            ${mode === 'new' ? '<p class="aide">Choisir un code facile à retenir, et ne le donner à personne. Ne pas écrire son nom de famille en entier.</p>' : ''}
            <p class="erreur" id="err" role="alert"></p>
            <button class="btn" type="submit">${mode === 'new' ? 'Créer mon compte' : 'Me connecter'}</button>
          </form>
        </div>
        <p class="liens"><a href="#/formations">Voir les formations autour de chez moi</a> · <a href="#/donnees">Mes données personnelles</a> · <a href="#/prof">Espace professeur</a></p>
      </section>`, { noNav: true });
    app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => viewLogin(b.dataset.m));
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = new FormData(e.target), btn = e.target.querySelector('button[type=submit]');
      btn.disabled = true; $('#err').textContent = '';
      try {
        const r = await (mode === 'new' ? API.register : API.login)(f.get('code').trim(), f.get('pseudo').trim(), f.get('pin').trim());
        S.sess = { id: r.id, token: r.token }; API.setSession(S.sess); await loadMe(); location.hash = '#/';
        route(); if (mode === 'new') toast('Compte créé. Bienvenue, ' + r.pseudo + ' !');
      } catch (er) { $('#err').textContent = er.message; btn.disabled = false; }
    };
  }
  async function loadMe() { S.me = await API.me(S.sess); S.me.data = S.me.data || {}; }
  function logout() { S.sess = null; S.me = null; API.setSession(null); location.hash = '#/'; route(); }

  // ---------- Accueil élève ----------
  let lastMe = Date.now();
  function refreshMeta() {
    if (Date.now() - lastMe < 30000) return;
    lastMe = Date.now();
    API.me(S.sess).then(m => { const ch = m.comment !== S.me.comment || m.calendar !== S.me.calendar; Object.assign(S.me, { comment: m.comment, commentAt: m.commentAt, calendar: m.calendar, className: m.className }); if (ch && /^#?\/?$/.test(location.hash)) viewHome(); }).catch(() => {});
  }
  function viewHome() {
    refreshMeta();
    const d = D(), e = etat(d), cal = calendrier(S.me), fait = d.cal || {};
    const next = cal.find(c => !fait[c.id]);
    const nbDone = OR.ETAPES.filter(x => e[x.id].done).length;
    const prochaine = OR.ETAPES.find(x => !e[x.id].done);
    shell('', `
      <p class="bonjour">Bonjour <b>${esc(S.me.pseudo.split(' ')[0])}</b> 👋 <span class="classe">${esc(S.me.className)}</span></p>
      ${S.me.comment ? `<div class="message"><b>💌 Message du professeur</b><p>${esc(S.me.comment).replace(/\n/g, '<br>')}</p><small>${S.me.commentAt ? frDate(new Date(S.me.commentAt).toISOString().slice(0, 10)) : ''}</small></div>` : ''}
      <div class="carte resume"><div><b>${nbDone} étape${nbDone > 1 ? 's' : ''} sur 5</b> terminée${nbDone > 1 ? 's' : ''}</div>${barre(nbDone / 5 * 100)}
        ${prochaine ? `<a class="btn" href="#/etape/${prochaine.id}">Continuer : ${prochaine.nom}</a>` : '<p>🎉 Toutes les étapes sont faites. Relire <a href="#/bilan">ma fiche</a> avec ma famille.</p>'}</div>
      <h2>Mon parcours</h2>
      <ol class="etapes">${OR.ETAPES.map((x, i) => `
        <li><a href="#/etape/${x.id}" class="etape ${e[x.id].done ? 'ok' : ''}"><span class="num">${e[x.id].done ? '✓' : i + 1}</span><span class="em">${x.emoji}</span>
          <span class="txt"><b>${x.nom}</b><small>${x.court}</small>${barre(e[x.id].pct)}</span></a></li>`).join('')}</ol>
      <h2>Mieux me connaître</h2><a class="carte echeance" href="#/tests"><b>🔍 Mes tests : ${nTests(d)} sur ${OR.TESTS.length}</b><span>Six tests courts pour trouver mes points forts et des pistes de métiers.</span></a>
      <h2>Près de chez moi</h2><a class="carte echeance" href="#/formations"><b>📍 Les formations autour de chez moi</b><span>Choisir une ville et un rayon en km, puis noter les portes ouvertes.</span></a>
      ${next ? `<h2>Prochaine échéance</h2><a class="carte echeance" href="#/calendrier"><b>${esc(next.quand)}</b><span>${esc(next.quoi)}</span></a>` : ''}
      <p class="liens"><a href="#/donnees">Mes données</a> · <button class="lien" id="out">Me déconnecter</button></p>`, { tab: 'home' });
    $('#out').onclick = () => { flush(); logout(); };
  }

  // ---------- Étape 1 : Qui suis-je ? ----------
  function viewMoi(q) {
    const d = D(); d.gouts = d.gouts || {};
    const n = nGouts(d), N = OR.GOUTS.length;
    if (n < N) {
      let i = OR.GOUTS.findIndex((_, k) => !(k in d.gouts)); if (i < 0) i = 0;
      const show = () => {
        const g = OR.GOUTS[i];
        shell('🪞 Qui suis-je ?', `
          <p class="consigne">Lire chaque phrase, puis choisir la réponse qui correspond le mieux. Il n\u2019y a pas de bonne ou de mauvaise réponse.</p>
          <div class="compteur">Phrase ${i + 1} sur ${N}</div>${barre((i) / N * 100)}
          <div class="carte phrase"><p>${esc(g[1])}</p>
            <div class="rep">${OR.REPONSES.map(r => `<button class="gros ${d.gouts[i] === r[1] ? 'on' : ''}" data-v="${r[1]}"><span>${r[2]}</span>${r[0]}</button>`).join('')}</div></div>
          <div class="ligne"><button class="btn sec" id="prev" ${i === 0 ? 'disabled' : ''}>← Phrase précédente</button></div>`, { back: '#/' });
        app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
          d.gouts[i] = +b.dataset.v; changed();
          const nx = OR.GOUTS.findIndex((_, k) => k > i && !(k in d.gouts));
          if (nx >= 0) { i = nx; show(); } else if (nGouts(d) === N) { viewMoi(); } else { i = OR.GOUTS.findIndex((_, k) => !(k in d.gouts)); show(); }
        });
        $('#prev').onclick = () => { if (i > 0) { i--; show(); } };
      };
      return show();
    }
    const sc = scores(d), top = sc.slice(0, 2), sug = suggestions(d).slice(0, 6);
    shell('🪞 Qui suis-je ?', `
      <h2>Mon profil</h2>
      <p class="consigne">Voici ce qui ressort de mes réponses. Ce n\u2019est pas une décision : c\u2019est une piste pour explorer.</p>
      <div class="profils">${top.map(x => { const P = OR.PROFILS[x.k]; return `<div class="carte profil" style="--c:${P.couleur}"><span class="em">${P.emoji}</span><b>${P.nom}</b><p>${P.phrase}</p></div>`; }).join('')}</div>
      <div class="carte">${sc.map(x => { const P = OR.PROFILS[x.k]; return `<div class="score"><span>${P.emoji} ${P.nom}</span>${barre(x.pct, P.couleur)}</div>`; }).join('')}
        <p><button class="lien" id="redo">Refaire le questionnaire</button></p></div>
      <h2>Des familles de métiers à explorer</h2>
      <div class="mini-fams">${sug.map(f => `<a href="#/metier/${f.id}" class="mini">${f.emoji} ${esc(f.nom)}</a>`).join('')}</div>
      <h2>Mes qualités <small>(<span id="n-qualites">${(d.qualites || []).length}</span> / 5)</small></h2>
      <p class="consigne">Choisir de 3 à 5 qualités. Demander aussi l\u2019avis d\u2019un proche.</p>
      ${chips(OR.QUALITES, d.qualites || [], 'qual', 5)}
      <h2>Les matières que je préfère</h2>${chips(OR.MATIERES, d.matieres || [], 'mat')}
      <h2>Ce qui compte pour moi dans un futur métier</h2>${chips(OR.ENVIES, d.envies || [], 'env')}
      <h2>Aller plus loin</h2><a class="carte echeance" href="#/tests"><b>🔍 Mieux me connaître : ${nTests(d)} test${nTests(d) > 1 ? 's' : ''} sur ${OR.TESTS.length}</b><span>Points forts, priorités, lieu de travail idéal, façon d\u2019agir, voie qui me ressemble, regard d\u2019un proche.</span></a>
      <div class="ligne"><a class="btn" href="#/etape/chemins">Étape suivante : les chemins après la 3e →</a></div>`, { back: '#/' });
    $('#redo').onclick = () => { if (confirm('Effacer mes réponses au questionnaire et recommencer ?')) { d.gouts = {}; changed(); viewMoi(); } };
    bindChips('qual', 'qualites', 5); bindChips('mat', 'matieres'); bindChips('env', 'envies');
  }

  // ---------- Mes tests de connaissance de soi ----------
  const tRep = (d, id) => (d.tests && d.tests[id] && d.tests[id].r) || [];
  const tFait = (d, id) => { const t = OR.TESTS.find(x => x.id === id); return t.special ? !!(d.tests && d.tests[id] && (d.tests[id].q || []).length === 3) : tRep(d, id).filter(x => x != null).length === t.n; };
  const nTests = d => OR.TESTS.filter(t => tFait(d, t.id)).length;
  const totaux = (d, id, qs, cles) => { const r = tRep(d, id), sc = Object.fromEntries(cles.map(k => [k, 0])); qs.forEach((q, i) => { sc[q[0]] += r[i] || 0; }); return Object.entries(sc).sort((a, b) => b[1] - a[1]); };
  const T = {
    forces: d => totaux(d, 'forces', OR.T.Q_FORCES, Object.keys(OR.T.FORCES)),
    voie: d => totaux(d, 'voie', OR.T.Q_VOIES, Object.keys(OR.T.VOIES)),
    compte: (d, id, cles) => { const sc = Object.fromEntries(cles.map(k => [k, 0])); tRep(d, id).forEach(k => { if (k in sc) sc[k]++; }); return Object.entries(sc); },
    // À égalité, la priorité choisie dans leur duel direct passe devant.
    valeurs: d => { const r = tRep(d, 'valeurs'); return T.compte(d, 'valeurs', Object.keys(OR.T.VALEURS)).sort((a, b) => b[1] - a[1] || (r[OR.T.DUELS.findIndex(x => x.includes(a[0]) && x.includes(b[0]))] === a[0] ? -1 : 1)); },
    action: d => T.compte(d, 'action', Object.keys(OR.T.ACTIONS)).sort((a, b) => b[1] - a[1]),
    lieu: d => { const r = tRep(d, 'lieu'); return OR.toutes().map(f => { const c = OR.T.CONDITIONS[f.id]; let oui = 0, non = []; r.forEach((x, i) => { if (x === '-' || c[i] === '-') return; if (x === c[i]) oui++; else non.push(i); }); return { f, oui, non, pts: oui - non.length }; }).sort((a, b) => b.pts - a.pts); }
  };
  const tete = (l, n) => { const seuil = l[n - 1][1]; return l.filter((x, i) => x[1] > 0 && (i < n || x[1] === seuil)).slice(0, n + 1); };
  const tendance = (i, x) => OR.T.LIEUX[i][x === 'A' ? 4 : 5];
  const envieLieu = d => tRep(d, 'lieu').map((x, i) => x === '-' ? '' : tendance(i, x)).filter(Boolean);
  // Familles qui ressortent à la fois du questionnaire de goûts et du lieu de travail.
  function croisement(d) {
    if (nGouts(d) < OR.GOUTS.length || !tFait(d, 'lieu')) return [];
    const top = scores(d).slice(0, 2).map(x => x.k);
    return T.lieu(d).map(x => ({ f: x.f, g: x.f.p.reduce((t, p) => t + (p === top[0] ? 2 : p === top[1] ? 1 : 0), 0), l: x.pts })).filter(x => x.g > 0 && x.l > 0).sort((a, b) => (b.g * 2 + b.l) - (a.g * 2 + a.l)).slice(0, 4).map(x => x.f);
  }
  const miniFams = l => `<div class="mini-fams">${l.map(f => `<a href="#/metier/${f.id}" class="mini">${f.emoji} ${esc(f.nom)}</a>`).join('')}</div>`;

  function viewTests() {
    const d = D(), n = nTests(d), cr = croisement(d);
    shell('🔍 Mieux me connaître', `
      <p class="consigne">Ces tests courts donnent des pistes pour réfléchir. Ce ne sont pas des notes : il n’y a ni bonne ni mauvaise réponse, et il est possible de les refaire. Le professeur peut voir les résultats pour m’accompagner.</p>
      <div class="carte resume"><div><b>${n} test${n > 1 ? 's' : ''} sur ${OR.TESTS.length}</b> terminé${n > 1 ? 's' : ''}</div>${barre(n / OR.TESTS.length * 100)}</div>
      <ol class="etapes">${OR.TESTS.map(t => { const ok = tFait(d, t.id), c = tRep(d, t.id).filter(x => x != null).length; return `
        <li><a href="#/tests/${t.id}" class="etape ${ok ? 'ok' : ''}"><span class="num">${ok ? '✓' : t.emoji}</span>
          <span class="txt"><b>${t.nom}</b><small>${t.but}</small><small><b>${ok ? 'Voir mon résultat' : c ? `Continuer (${c} sur ${t.n})` : `Commencer (${t.duree})`}</b></small></span></a></li>`; }).join('')}</ol>
      ${n ? `<h2>Mon portrait</h2><div class="carte">${portrait(d)}</div>` : ''}
      ${cr.length ? `<h2>Les familles qui ressortent le plus</h2><p class="aide">Elles correspondent à la fois à mes goûts et à mon lieu de travail idéal.</p>${miniFams(cr)}` : n ? `<p class="aide">Terminer ${nGouts(d) < OR.GOUTS.length ? 'le questionnaire <a href="#/etape/moi">« Qui suis-je ? »</a>' : ''}${nGouts(d) < OR.GOUTS.length && !tFait(d, 'lieu') ? ' et ' : ''}${!tFait(d, 'lieu') ? 'le test <a href="#/tests/lieu">« Mon lieu de travail idéal »</a>' : ''}${nGouts(d) === OR.GOUTS.length && tFait(d, 'lieu') ? 'd’autres tests' : ''} pour croiser les résultats et voir les familles de métiers qui ressortent le plus.</p>` : ''}
      <div class="ligne"><a class="btn sec" href="#/etape/moi">← Qui suis-je ?</a></div>`, { back: '#/' });
  }
  // Résumé de tous les tests terminés (page des tests, fiche bilan, espace professeur).
  function portrait(d) {
    const l = [];
    if (tFait(d, 'forces')) l.push(`<b>Mes points forts :</b> ${tete(T.forces(d), 3).map(([k]) => OR.T.FORCES[k].nom.toLowerCase()).join(', ') || 'à construire'}.${d.tests.forces.preuve ? ` <i>Exemple : ${esc(d.tests.forces.preuve)}</i>` : ''}`);
    if (tFait(d, 'valeurs')) l.push(`<b>Mes priorités :</b> ${T.valeurs(d).slice(0, 3).map(([k]) => OR.T.VALEURS[k].nom.toLowerCase()).join(', ')}.`);
    if (tFait(d, 'lieu')) l.push(`<b>Mon lieu de travail idéal :</b> ${envieLieu(d).join(', ') || 'je m’adapte à tout'}.`);
    if (tFait(d, 'action')) l.push(`<b>Ma façon d’agir :</b> ${tete(T.action(d), 1).map(([k]) => OR.T.ACTIONS[k].nom.toLowerCase()).join(' et ')}.`);
    if (tFait(d, 'voie')) l.push(`<b>La voie qui me ressemble :</b> ${tete(T.voie(d), 1).map(([k]) => OR.T.VOIES[k].nom).join(' ou ') || 'à explorer'}.`);
    if (tFait(d, 'proche')) l.push(`<b>Selon ${esc(d.tests.proche.qui || 'un proche')} :</b> ${d.tests.proche.q.map(esc).join(', ').toLowerCase()}.`);
    return l.map(x => `<p>${x}</p>`).join('');
  }
  function viewTest(id) {
    const t = OR.TESTS.find(x => x.id === id); if (!t) return viewTests();
    const d = D(); d.tests = d.tests || {}; const M = d.tests[id] = d.tests[id] || (t.special ? {} : { r: [] });
    const titre = t.emoji + ' ' + t.nom;
    const suite = () => { const x = OR.TESTS.find(y => !tFait(d, y.id)); return `<div class="ligne"><button class="btn sec" id="redo">Refaire ce test</button><a class="btn" href="#/tests${x ? '/' + x.id : ''}">${x ? 'Test suivant : ' + x.nom + ' →' : 'Voir mon portrait →'}</a></div>`; };
    const finir = html => {
      shell(titre, html + suite(), { back: '#/tests' });
      $('#redo').onclick = () => { if (confirm('Effacer mes réponses à ce test et recommencer ?')) { d.tests[id] = t.special ? {} : { r: [] }; changed(); viewTest(id); } };
    };
    if (t.special) return viewProche(titre, M, finir);
    if (tFait(d, id)) return finir(resultat[id](d, M)), resultatApres(id, M);
    let i = Array.from({ length: t.n }, (_, k) => M.r[k]).findIndex(x => x == null);
    const show = () => {
      const q = t.q(i);
      shell(titre, `
        <p class="consigne">${t.consigne}</p>
        <div class="compteur">Question ${i + 1} sur ${t.n}</div>${barre(i / t.n * 100)}
        <div class="carte phrase"><p>${esc(q.t)}</p>
          <div class="rep ${t.liste ? 'liste' : ''}">${q.o.map(o => `<button class="gros ${M.r[i] === o[1] ? 'on' : ''}" data-v="${o[1]}">${o[2] ? `<span>${o[2]}</span>` : ''}${esc(o[0])}</button>`).join('')}</div></div>
        <div class="ligne"><button class="btn sec" id="prev" ${i === 0 ? 'disabled' : ''}>← Question précédente</button></div>`, { back: '#/tests' });
      app.querySelectorAll('.rep [data-v]').forEach(b => b.onclick = () => {
        const o = q.o.find(x => String(x[1]) === b.dataset.v); M.r[i] = o[1]; changed();
        const reste = Array.from({ length: t.n }, (_, k) => M.r[k]).findIndex(x => x == null);
        if (reste < 0) return viewTest(id);
        i = reste; show();
      });
      $('#prev').onclick = () => { if (i > 0) { i--; show(); } };
    };
    show();
  }
  const ligneScore = (nom, v, max) => `<div class="score"><span>${nom}</span>${barre(v / max * 100)}</div>`;
  const resultat = {
    forces: (d, M) => { const l = T.forces(d), top = tete(l, 3), bas = l[l.length - 1]; return `
      <h2>Mes points forts</h2>${top.length ? `<div class="profils">${top.map(([k]) => { const F = OR.T.FORCES[k]; return `<div class="carte profil" style="--c:var(--pri)"><span class="em">${F.emoji}</span><b>${F.nom}</b><p>À dire en entretien : « ${F.dire} »</p></div>`; }).join('')}</div>` : '<p class="carte">Les réponses ne font pas encore ressortir de point fort. En parler avec un adulte qui me connaît bien : il en verra sûrement.</p>'}
      <div class="carte">${l.map(([k, v]) => ligneScore(OR.T.FORCES[k].emoji + ' ' + OR.T.FORCES[k].nom, v, 4)).join('')}</div>
      ${bas[1] < 4 ? `<h2>Un point à faire grandir</h2><div class="carte"><p><b>${OR.T.FORCES[bas[0]].emoji} ${OR.T.FORCES[bas[0]].nom}</b></p><p>Une idée pour cette semaine : ${OR.T.FORCES[bas[0]].plus.charAt(0).toLowerCase() + OR.T.FORCES[bas[0]].plus.slice(1)}</p></div>` : ''}
      <label class="carte">Donner un exemple vrai d’un de mes points forts <small>(utile pour une lettre ou un entretien)</small><textarea id="preuve" rows="3" maxlength="300" placeholder="Exemple : pendant mon stage, j’ai rangé toute la réserve sans qu’on me le demande.">${esc(M.preuve || '')}</textarea></label>`; },
    valeurs: d => { const l = T.valeurs(d); return `
      <h2>Mes priorités, dans l’ordre</h2><div class="carte"><ol class="priorites">${l.map(([k, v]) => `<li><b>${OR.T.VALEURS[k].emoji} ${OR.T.VALEURS[k].nom}</b> <small>choisi ${v} fois sur 5</small></li>`).join('')}</ol></div>
      <h2>Des questions à poser à un professionnel</h2><div class="carte"><p class="aide">En stage, à une porte ouverte ou à un forum des métiers :</p><ul>${l.slice(0, 3).map(([k]) => `<li>« ${OR.T.VALEURS[k].question} »</li>`).join('')}</ul></div>`; },
    lieu: d => { const e = envieLieu(d), l = T.lieu(d), bons = l.filter(x => x.pts > 0).slice(0, 6), favs = (d.favoris || []).map(id => l.find(x => x.f.id === id)).filter(x => x && x.non.length); return `
      <h2>Ma journée de travail idéale</h2><div class="carte">${e.length ? `<p>J’aimerais travailler :</p><ul>${e.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p>Toutes les conditions de travail me conviennent : c’est un atout, beaucoup de métiers restent possibles.</p>'}</div>
      ${bons.length ? `<h2>Les familles de métiers les plus proches</h2>${miniFams(bons.map(x => x.f))}` : ''}
      ${favs.length ? `<h2>À vérifier pour mes favoris</h2><div class="carte"><ul>${favs.map(x => `<li><b>${x.f.emoji} ${esc(x.f.nom)}</b> : le travail se fait souvent ${x.non.map(i => tendance(i, OR.T.CONDITIONS[x.f.id][i])).join(', ')}.</li>`).join('')}</ul><p class="aide">Ce n’est pas une raison pour abandonner : en parler avec un professionnel ou l’observer en stage.</p></div>` : ''}
      <p class="aide">Les conditions indiquées sont les plus courantes. Elles changent selon le métier précis et l’entreprise.</p>`; },
    action: d => { const l = T.action(d), top = tete(l, 1); return `
      <h2>Ma façon d’agir</h2><div class="profils">${top.map(([k]) => { const A = OR.T.ACTIONS[k]; return `<div class="carte profil" style="--c:var(--pri)"><span class="em">${A.emoji}</span><b>${A.nom}</b><p>${A.fort}</p><p><b>Conseil :</b> ${A.attention}</p></div>`; }).join('')}</div>
      <div class="carte">${l.map(([k, v]) => ligneScore(OR.T.ACTIONS[k].emoji + ' ' + OR.T.ACTIONS[k].nom, v, OR.T.Q_ACTIONS.length)).join('')}<p class="aide">Aucune façon d’agir n’est meilleure qu’une autre : une équipe a besoin des quatre.</p></div>`; },
    voie: d => { const l = T.voie(d), top = tete(l, 1); return `
      <h2>${top.length > 1 ? 'Les voies qui me ressemblent' : 'La voie qui me ressemble'}</h2>${top.length ? `<div class="profils">${top.map(([k]) => { const V = OR.T.VOIES[k]; return `<div class="carte profil" style="--c:var(--pri)"><span class="em">${V.emoji}</span><b>${V.nom}</b><p>${V.oui}</p><p><b>À faire :</b> ${V.verifier}</p></div>`; }).join('')}</div>` : '<p class="carte">Aucune voie ne ressort pour l’instant. Relire la page sur les chemins après la 3e, puis refaire le test.</p>'}
      <div class="carte">${l.map(([k, v]) => ligneScore(OR.T.VOIES[k].emoji + ' ' + OR.T.VOIES[k].nom, v, 6)).join('')}</div>
      <p class="aide">Ce résultat est une piste. Les résultats scolaires, l’avis du conseil de classe et les places disponibles comptent aussi. En parler avec le professeur principal ou le psychologue de l’Éducation nationale.</p>
      <p><a href="#/etape/chemins">Relire les chemins après la 3e</a></p>`; }
  };
  function resultatApres(id, M) { const p = $('#preuve'); if (p) p.oninput = () => { M.preuve = p.value.trim(); changed(); }; }
  // Test 6 : un proche choisit trois qualités sans voir les miennes.
  const PROCHES = ['un parent', 'un frère ou une sœur', 'un ami', 'un professeur', 'un tuteur de stage', 'un autre adulte'];
  function viewProche(titre, M, finir) {
    const d = D();
    if ((M.q || []).length === 3) {
      const moi = d.qualites || [], com = M.q.filter(x => moi.includes(x)), neuf = M.q.filter(x => !moi.includes(x));
      return finir(`<h2>Ce que voit ${esc(M.qui)}</h2><div class="carte"><div class="chips">${M.q.map(x => `<span class="chip on">${esc(x)}</span>`).join('')}</div></div>
        ${moi.length ? `<div class="carte">${com.length ? `<p><b>Nous sommes d’accord :</b> ${com.map(esc).join(', ').toLowerCase()}. C’est une qualité à citer sans hésiter.</p>` : '<p><b>Nos avis sont différents :</b> demander un exemple à cette personne pour mieux comprendre.</p>'}${neuf.length && com.length ? `<p><b>À découvrir :</b> ${neuf.map(esc).join(', ').toLowerCase()}. Demander un exemple à cette personne.</p>` : ''}</div>`
          : '<p class="carte">Pour comparer, choisir aussi mes propres qualités dans <a href="#/etape/moi">« Qui suis-je ? »</a>.</p>'}`);
    }
    const sel = []; let qui = '';
    shell(titre, `
      <p class="consigne">Prêter l’écran à une personne qui me connaît bien. Elle choisit les trois qualités qui me décrivent le mieux. Ne pas regarder avant la fin.</p>
      <h2>Qui répond ?</h2><div class="chips">${PROCHES.map(x => `<button class="chip" data-qui="${x}">${x.charAt(0).toUpperCase() + x.slice(1)}</button>`).join('')}</div>
      <h2>Trois qualités qui décrivent bien cet élève <small>(<span id="n3">0</span> / 3)</small></h2>
      <div class="chips">${OR.QUALITES.map(x => `<button class="chip" data-q3="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      <div class="ligne"><button class="btn" id="ok3">Voir le résultat</button></div>`, { back: '#/tests' });
    app.querySelectorAll('[data-qui]').forEach(b => b.onclick = () => { qui = b.dataset.qui; app.querySelectorAll('[data-qui]').forEach(x => x.classList.toggle('on', x === b)); });
    app.querySelectorAll('[data-q3]').forEach(b => b.onclick = () => { const v = b.dataset.q3, k = sel.indexOf(v); if (k >= 0) sel.splice(k, 1); else if (sel.length >= 3) return toast('Trois qualités au maximum : en retirer une d’abord.'); else sel.push(v); b.classList.toggle('on'); $('#n3').textContent = sel.length; });
    $('#ok3').onclick = () => { if (!qui) return toast('Choisir d’abord qui répond.'); if (sel.length < 3) return toast('Choisir trois qualités.'); M.q = sel; M.qui = qui; changed(); viewTest('proche'); };
  }

  // ---------- Étape 2 : Les chemins ----------
  function viewChemins() {
    const d = D(); d.quiz = d.quiz || {}; d.cheminsVus = d.cheminsVus || [];
    shell('🛤️ Les chemins après la 3e', `
      <p class="consigne">Observer le schéma, puis ouvrir chacune des 4 cartes pour découvrir les voies possibles.</p>
      <div class="carte schema" aria-label="Schéma des voies après la 3e">
        <div class="col3e">3e</div>
        <div class="voies">
          <div class="voie" style="--c:#E8833A"><span>2de pro</span><span>1re pro</span><span>Tle pro</span><b>Bac pro</b><em>→ travail ou BTS</em></div>
          <div class="voie" style="--c:#27AE60"><span>1re année CAP</span><span>2e année CAP</span><b>CAP</b><em>→ travail ou 1re pro</em></div>
          <div class="voie" style="--c:#2F80ED"><span>2de GT</span><span>1re</span><span>Tle</span><b>Bac général ou techno</b><em>→ études</em></div>
        </div>
        <p class="note">Le CAP et le bac pro peuvent aussi se préparer en apprentissage.</p>
      </div>
      <div class="chemins">${OR.CHEMINS.map(c => `
        <details class="carte chemin" style="--c:${c.couleur}" data-c="${c.id}" ${d.cheminsVus.includes(c.id) ? '' : ''}>
          <summary><span class="em">${c.emoji}</span><span><b>${c.nom}</b><small>${c.duree}</small></span>${d.cheminsVus.includes(c.id) ? '<span class="vu">✓ lu</span>' : ''}</summary>
          <p>${c.quoi}</p><ul>${c.points.map(p => `<li>${p}</li>`).join('')}</ul></details>`).join('')}</div>
      <h2>Vrai ou faux ?</h2>
      <p class="consigne">Répondre aux ${OR.QUIZ.length} affirmations pour vérifier ce qui a été compris.</p>
      <div class="quiz">${OR.QUIZ.map((q, i) => {
        const a = d.quiz[i], rep = typeof a === 'boolean';
        return `<div class="carte vf ${rep ? (a === q[1] ? 'bon' : 'faux') : ''}" data-i="${i}"><p><b>${i + 1}.</b> ${q[0]}</p>
          <div class="ligne"><button class="btn sec ${a === true ? 'on' : ''}" data-a="1" ${rep ? 'disabled' : ''}>Vrai</button><button class="btn sec ${a === false ? 'on' : ''}" data-a="0" ${rep ? 'disabled' : ''}>Faux</button></div>
          ${rep ? `<p class="expl">${a === q[1] ? '✅ Bonne réponse.' : '❌ La bonne réponse est « ' + (q[1] ? 'Vrai' : 'Faux') + ' ».'} ${q[2].replace(/^(Vrai|Faux) : /, '').replace(/^./, c => c.toUpperCase())}</p>` : ''}</div>`; }).join('')}</div>
      ${nQuiz(d) === OR.QUIZ.length ? '<p><button class="lien" id="redo">Recommencer le vrai ou faux</button></p>' : ''}
      <div class="ligne"><a class="btn" href="#/etape/metiers">Étape suivante : explorer les métiers →</a></div>`, { back: '#/' });
    app.querySelectorAll('details[data-c]').forEach(el => el.addEventListener('toggle', () => {
      if (el.open && !d.cheminsVus.includes(el.dataset.c)) { d.cheminsVus.push(el.dataset.c); changed(); const s = el.querySelector('summary'); s.insertAdjacentHTML('beforeend', '<span class="vu">✓ lu</span>'); }
    }));
    app.querySelectorAll('.vf [data-a]').forEach(b => b.onclick = () => {
      const i = +b.closest('.vf').dataset.i; d.quiz[i] = b.dataset.a === '1'; changed();
      const y = window.scrollY; viewChemins(); window.scrollTo(0, y);
    });
    const r = $('#redo'); if (r) r.onclick = () => { d.quiz = {}; changed(); const y = window.scrollY; viewChemins(); window.scrollTo(0, y); };
  }

  // ---------- Étape 3 : Explorer les métiers ----------
  function viewMetiers(filtre) {
    const d = D(); d.favoris = d.favoris || [];
    const sug = suggestions(d).map(f => f.id);
    filtre = filtre || (sug.length ? 'sug' : 'tout');
    let list = filtre === 'fav' ? OR.toutes().filter(f => d.favoris.includes(f.id)) : filtre === 'sug' ? sug.map(famille) : null;
    const carte = f => `<div class="carte fam"><a href="#/metier/${f.id}" class="famlien"><span class="em">${f.emoji}</span><b>${esc(f.nom)}</b><small>${esc(f.quoi)}</small></a>
      <button class="coeur ${d.favoris.includes(f.id) ? 'on' : ''}" data-f="${f.id}" aria-label="Ajouter aux favoris">${d.favoris.includes(f.id) ? '❤️' : '🤍'}</button></div>`;
    shell('🧭 Explorer les métiers', `
      <p class="consigne">Ouvrir les familles qui attirent l\u2019attention, puis toucher le cœur 🤍 pour garder au moins 3 favoris (<b id="n-fav">${d.favoris.length}</b> pour l\u2019instant).</p>
      <div class="filtres">${[['sug', '✨ Pour moi'], ['tout', 'Toutes'], ['fav', '❤️ Mes favoris']].map(([k, t]) => `<button class="chip ${filtre === k ? 'on' : ''}" data-fi="${k}">${t}</button>`).join('')}</div>
      ${filtre === 'sug' && !sug.length ? '<p class="aide">Terminer d\u2019abord le questionnaire de l\u2019<a href="#/etape/moi">étape 1</a> pour voir les suggestions.</p>' : ''}
      ${list ? `<div class="fams">${list.map(carte).join('') || '<p class="aide">Aucun favori pour l\u2019instant.</p>'}</div>` : `
        <h2>Les familles de métiers de la 2de pro</h2><p class="aide">En 2de pro, on découvre plusieurs métiers proches ; la spécialité se choisit à la fin de l\u2019année.</p>
        <div class="fams">${OR.FAMILLES.map(carte).join('')}</div>
        <h2>D\u2019autres domaines</h2><p class="aide">Ici, la spécialité se choisit directement dès l\u2019entrée en 2de pro ou en CAP.</p>
        <div class="fams">${OR.HORS.map(carte).join('')}</div>`}
      <div class="ligne"><a class="btn" href="#/etape/decouvertes">Étape suivante : mes découvertes →</a></div>`, { back: '#/' });
    app.querySelectorAll('[data-fi]').forEach(b => b.onclick = () => viewMetiers(b.dataset.fi));
    app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { toggleFav(b.dataset.f); b.classList.toggle('on'); b.textContent = d.favoris.includes(b.dataset.f) ? '❤️' : '🤍'; $('#n-fav').textContent = d.favoris.length; });
  }
  function toggleFav(id) { const a = D().favoris = D().favoris || []; const i = a.indexOf(id); if (i >= 0) a.splice(i, 1); else a.push(id); changed(); }
  function viewMetier(id) {
    const f = famille(id); if (!f) return viewMetiers();
    const d = D(); d.favoris = d.favoris || []; d.notes = d.notes || {};
    const fav = () => d.favoris.includes(id);
    shell(`${f.emoji} ${esc(f.nom)}`, `
      <p class="chapo">${esc(f.quoi)}</p>
      ${f.note ? `<p class="alerte">ℹ️ ${esc(f.note)}</p>` : ''}
      <button class="btn ${fav() ? 'sec' : ''}" id="fav">${fav() ? '❤️ Dans mes favoris' : '🤍 Ajouter à mes favoris'}</button>
      <div class="carte"><h3>Des exemples de métiers</h3><p class="aide">Toucher un métier pour ouvrir sa fiche sur le site de l\u2019Onisep.</p>
        <div class="chips">${f.metiers.map(m => `<a class="chip" target="_blank" rel="noopener" href="${OR.onisep(m.replace(/ \(.*\)$/, ''))}">${esc(m)} ↗</a>`).join('')}</div></div>
      <div class="carte"><h3>Les spécialités de bac pro</h3><ul>${f.spe.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        ${f.cap.length ? `<h3>Des CAP proches</h3><ul>${f.cap.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}</div>
      <div class="carte"><h3>Les profils qui correspondent à cette famille</h3><p>${f.p.map(p => OR.PROFILS[p].emoji + ' ' + OR.PROFILS[p].nom).join(' · ')}</p></div>
      <a class="btn" href="#/formations/domaine/${id}">📍 Où se former dans le Pas-de-Calais (${etabs62(id).length} établissement${etabs62(id).length > 1 ? 's' : ''})</a>
      <label class="carte">Ce que j\u2019en pense, ou une question à poser<textarea id="note" rows="3" maxlength="500" placeholder="Exemple : je voudrais savoir si on travaille le samedi.">${esc(d.notes[id] || '')}</textarea></label>
      <p class="aide">Les formations proposées changent selon les lycées : vérifier sur le site de l\u2019Onisep ou pendant les portes ouvertes.</p>`, { back: '#/etape/metiers' });
    $('#fav').onclick = () => { toggleFav(id); viewMetier(id); };
    $('#note').oninput = e => { d.notes[id] = e.target.value; changed(); };
  }

  // ---------- Étape 4 : Mes découvertes ----------
  function viewDecouvertes(editId) {
    const d = D(); d.decouvertes = d.decouvertes || [];
    const typ = t => OR.DECOUVERTES.find(x => x[0] === t) || OR.DECOUVERTES[OR.DECOUVERTES.length - 1];
    const ed = editId === 'new' ? { id: uid(), type: 'po', date: '', lieu: '', fait: '', appris: '', avis: null, envie: '' } : d.decouvertes.find(x => x.id === editId);
    if (ed) {
      shell(editId === 'new' ? '📓 Nouvelle découverte' : '📓 Modifier une découverte', `
        <form id="fd" class="carte form">
          <fieldset><legend>Type de découverte</legend><div class="chips">${OR.DECOUVERTES.map(t => `<label class="chip ${ed.type === t[0] ? 'on' : ''}"><input type="radio" name="type" value="${t[0]}" ${ed.type === t[0] ? 'checked' : ''}>${t[2]} ${t[1]}</label>`).join('')}</div></fieldset>
          <label>Date<input type="date" name="date" value="${esc(ed.date)}"></label>
          <label>Lieu, formation ou métier découvert<input name="lieu" maxlength="120" value="${esc(ed.lieu)}" placeholder="Exemple : garage du centre-ville, mécanicien automobile"></label>
          <label>Ce que j\u2019ai fait ou vu<textarea name="fait" rows="3" maxlength="600">${esc(ed.fait)}</textarea></label>
          <label>Ce que j\u2019ai appris<textarea name="appris" rows="3" maxlength="600">${esc(ed.appris)}</textarea></label>
          <fieldset><legend>Mon avis</legend><div class="rep">${OR.AVIS.map((a, i) => `<label class="gros ${ed.avis === i ? 'on' : ''}"><input type="radio" name="avis" value="${i}" ${ed.avis === i ? 'checked' : ''}><span>${a[1]}</span>${a[0]}</label>`).join('')}</div></fieldset>
          <fieldset><legend>Cela me donne envie de continuer dans cette voie ?</legend><div class="chips">${[['oui', 'Oui'], ['peut-etre', 'Peut-être'], ['non', 'Non']].map(([k, t]) => `<label class="chip ${ed.envie === k ? 'on' : ''}"><input type="radio" name="envie" value="${k}" ${ed.envie === k ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset>
          <div class="ligne"><button class="btn" type="submit">Enregistrer</button><a class="btn sec" href="#/etape/decouvertes">Annuler</a>${editId !== 'new' ? '<button type="button" class="btn danger" id="del">Supprimer</button>' : ''}</div>
        </form>`, { back: '#/etape/decouvertes' });
      const fd = $('#fd');
      fd.addEventListener('change', e => { if (e.target.type === 'radio') fd.querySelectorAll(`input[name="${e.target.name}"]`).forEach(r => r.parentElement.classList.toggle('on', r.checked)); });
      fd.onsubmit = e => {
        e.preventDefault(); const f = new FormData(fd);
        Object.assign(ed, { type: f.get('type') || 'autre', date: f.get('date') || '', lieu: f.get('lieu').trim(), fait: f.get('fait').trim(), appris: f.get('appris').trim(), avis: f.get('avis') == null ? null : +f.get('avis'), envie: f.get('envie') || '' });
        if (!ed.lieu) return toast('Écrire au moins le lieu, la formation ou le métier découvert.', true);
        if (editId === 'new') d.decouvertes.push(ed);
        d.decouvertes.sort((a, b) => (a.date || '9').localeCompare(b.date || '9'));
        changed(); location.hash = '#/etape/decouvertes'; toast('Découverte enregistrée.');
      };
      const del = $('#del'); if (del) del.onclick = () => { if (confirm('Supprimer cette découverte ?')) { d.decouvertes = d.decouvertes.filter(x => x.id !== ed.id); changed(); location.hash = '#/etape/decouvertes'; } };
      return;
    }
    shell('📓 Mes découvertes', `
      <p class="consigne">Noter ici chaque stage, mini-stage, journée portes ouvertes ou rencontre, juste après l\u2019avoir vécu. Objectif : au moins 2 découvertes.</p>
      <a class="btn" href="#/etape/decouvertes/new">＋ Ajouter une découverte</a>
      <div class="liste">${d.decouvertes.map(x => { const t = typ(x.type); return `
        <a class="carte dec" href="#/etape/decouvertes/${x.id}"><span class="em">${t[2]}</span><span><b>${esc(x.lieu)}</b><small>${t[1]}${x.date ? ' · ' + frDate(x.date) : ''}</small>
          ${x.appris ? `<span class="cit">« ${esc(x.appris)} »</span>` : ''}</span><span class="avis">${x.avis != null ? OR.AVIS[x.avis][1] : ''}</span></a>`; }).join('') || '<p class="aide vide">Aucune découverte pour l\u2019instant. Idées : visiter un lycée pendant ses portes ouvertes, demander un mini-stage, interroger un adulte sur son métier.</p>'}</div>
      <div class="ligne"><a class="btn sec" href="#/etape/voeux">Étape suivante : mes vœux →</a></div>`, { back: '#/' });
  }

  // ---------- Étape 5 : Mes vœux ----------
  function formations() {
    const s = new Set(); OR.toutes().forEach(f => { s.add(f.nom); f.spe.forEach(x => s.add(x)); f.cap.forEach(x => s.add('CAP ' + x)); });
    return [...s];
  }
  function conseils(v) {
    const c = [];
    if (v.length < 3) c.push('Faire au moins 3 vœux : certaines formations ont peu de places.');
    if (v.length && v.every(x => x.voie === v[0].voie && x.formation === v[0].formation)) c.push('Tous les vœux demandent la même formation : ajouter une autre formation proche pour plus de chances.');
    if (v.some(x => x.statut === 'apprenti')) c.push('Pour un vœu en apprentissage : commencer tout de suite à chercher un employeur et contacter le CFA.');
    if (v.some(x => !x.etab)) c.push('Compléter le nom du lycée pour chaque vœu (liste des lycées sur le site de l\u2019Onisep).');
    if (v.length >= 3 && !c.length) c.push('Bonne liste. La relire avec la famille et le professeur principal avant la saisie officielle.');
    return c;
  }
  function viewVoeux(editId) {
    const d = D(); d.voeux = d.voeux || [];
    const ed = editId === 'new' ? Object.assign({ id: uid(), voie: '2de pro', formation: '', etab: '', statut: 'scolaire', pourquoi: '' }, prefill) : d.voeux.find(x => x.id === editId);
    if (ed) {
      prefill = null;
      const favs = (d.favoris || []).map(famille).filter(Boolean);
      shell(editId === 'new' ? '🎯 Nouveau vœu' : '🎯 Modifier un vœu', `
        <form id="fv" class="carte form">
          <label>Voie<select name="voie">${OR.VOIES.map(([k, t]) => `<option value="${k}" ${ed.voie === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
          <label>Formation demandée<input name="formation" list="lf" maxlength="120" required value="${esc(ed.formation)}" placeholder="Commencer à écrire, puis choisir dans la liste"></label>
          <datalist id="lf">${formations().map(x => `<option value="${esc(x)}">`).join('')}</datalist>
          <datalist id="le">${OR62.e.map(e => `<option value="${esc(nomEtab(e))}">`).join('')}</datalist>
          ${favs.length ? `<p class="aide">Mes favoris : ${favs.map(f => `<button type="button" class="chip petit" data-pf="${esc(f.nom)}">${f.emoji} ${esc(f.nom)}</button>`).join(' ')}</p>` : ''}
          <label>Lycée ou CFA<input name="etab" list="le" maxlength="120" value="${esc(ed.etab)}" placeholder="Nom et ville"></label>
          <label>Statut<select name="statut">${OR.STATUTS.map(([k, t]) => `<option value="${k}" ${ed.statut === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
          <label>Pourquoi ce vœu ?<textarea name="pourquoi" rows="3" maxlength="400">${esc(ed.pourquoi)}</textarea></label>
          <div class="ligne"><button class="btn" type="submit">Enregistrer</button><a class="btn sec" href="#/etape/voeux">Annuler</a>${editId !== 'new' ? '<button type="button" class="btn danger" id="del">Supprimer</button>' : ''}</div>
        </form>`, { back: '#/etape/voeux' });
      const voieAuto = () => { const v = $('#fv [name=formation]').value; if (/^CAP /.test(v)) $('#fv [name=voie]').value = 'CAP'; };
      $('#fv [name=formation]').addEventListener('change', voieAuto);
      app.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { $('#fv [name=formation]').value = b.dataset.pf; voieAuto(); });
      $('#fv').onsubmit = e => {
        e.preventDefault(); const f = new FormData(e.target);
        Object.assign(ed, { voie: f.get('voie'), formation: f.get('formation').trim(), etab: f.get('etab').trim(), statut: f.get('statut'), pourquoi: f.get('pourquoi').trim() });
        if (editId === 'new') { if (d.voeux.length >= 10) return toast('10 vœux au maximum.', true); d.voeux.push(ed); }
        changed(); location.hash = '#/etape/voeux'; toast('Vœu enregistré.');
      };
      const del = $('#del'); if (del) del.onclick = () => { if (confirm('Supprimer ce vœu ?')) { d.voeux = d.voeux.filter(x => x.id !== ed.id); changed(); location.hash = '#/etape/voeux'; } };
      return;
    }
    const v = d.voeux;
    shell('🎯 Mes vœux', `
      <p class="consigne">Préparer ici la liste des formations demandées, de la préférée (vœu 1) à la moins souhaitée. Les flèches changent l\u2019ordre.</p>
      <p class="alerte">ℹ️ Cette liste sert à préparer les vœux avec la famille et le professeur principal. La demande officielle se fait ensuite par la famille sur le service en ligne « Affectation après la 3e » (en général 10 vœux au maximum dans l\u2019académie).</p>
      <ol class="voeux">${v.map((x, i) => `
        <li class="carte voeu"><span class="rang">${i + 1}</span><a href="#/etape/voeux/${x.id}" class="vtxt"><b>${esc(x.formation)}</b><small>${esc(x.voie)} · ${x.statut === 'apprenti' ? 'apprentissage' : 'statut scolaire'}${x.etab ? ' · ' + esc(x.etab) : ''}</small></a>
          <span class="fleches"><button class="btn sec petit" data-up="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Monter">▲</button><button class="btn sec petit" data-dn="${i}" ${i === v.length - 1 ? 'disabled' : ''} aria-label="Descendre">▼</button></span></li>`).join('')}</ol>
      ${v.length < 10 ? '<a class="btn" href="#/etape/voeux/new">＋ Ajouter un vœu</a>' : ''}
      <div class="carte conseils"><b>💡 Conseils</b><ul>${conseils(v).map(c => `<li>${c}</li>`).join('')}</ul></div>
      <div class="ligne"><a class="btn sec" href="#/bilan">Voir ma fiche d\u2019orientation →</a></div>`, { back: '#/' });
    const mv = (i, j) => { [v[i], v[j]] = [v[j], v[i]]; changed(); viewVoeux(); };
    app.querySelectorAll('[data-up]').forEach(b => b.onclick = () => mv(+b.dataset.up, +b.dataset.up - 1));
    app.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => mv(+b.dataset.dn, +b.dataset.dn + 1));
  }

  // ---------- Formations autour d'une ville ----------
  let prefill = null;
  const FF = { dom: '', com: null, r: 20, type: '', q: '', vue: 'e' };
  try { const m = JSON.parse(localStorage.getItem('or_ville') || 'null'); if (m) { FF.com = COM62.find(c => c[0] === m.n) || null; FF.r = m.r || 20; } } catch (e) { /* stockage indisponible */ }
  const memoVille = () => { try { localStorage.setItem('or_ville', JSON.stringify(FF.com ? { n: FF.com[0], r: FF.r } : null)); } catch (e) { /* idem */ } };
  const maj1 = t => t.charAt(0).toUpperCase() + t.slice(1);
  const nomEtab = e => e.n.includes(e.v) ? e.n : e.n + ', ' + e.v;
  const sansAccent = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[-’']/g, ' ').replace(/\bst\b/g, 'saint').replace(/\bste\b/g, 'sainte');
  const etabs62 = dom => OR62.e.filter(e => e.dep === '62' && e.s.concat(e.a).some(([i]) => OR62.f[i].k === dom));
  const km = (a, b) => Math.hypot((a[0] - b[0]) * 111.2, (a[1] - b[1]) * 111.2 * Math.cos(a[0] * Math.PI / 180));
  const autour = () => FF.com ? OR62.e.map(e => ({ e, d: km([FF.com[2], FF.com[3]], e.g) })).filter(x => x.d <= FF.r).sort((x, y) => x.d - y.d)
    : OR62.e.filter(e => e.dep === '62').map(e => ({ e, d: 0 })).sort((x, y) => x.e.v.localeCompare(y.e.v, 'fr'));
  const kmTexte = d => FF.com ? (d < 1 ? 'moins de 1 km' : 'environ ' + Math.round(d) + ' km') : '';
  const aujourdhui = () => new Date().toLocaleDateString('fr-CA');
  const poFutures = e => e.j.filter(j => (j.f || j.d) >= aujourdhui());
  const poTexte = j => (j.f ? 'du ' + frDate(j.d) + ' au ' + frDate(j.f) : frDate(j.d)) + (j.h ? ', ' + j.h : '') + (j.t ? ' (' + esc(j.t) + ')' : '');
  const de = v => /^Le /.test(v) ? 'du ' + v.slice(3) : /^Les /.test(v) ? 'des ' + v.slice(4) : /^[AEIOUYHÉÈÊ]/i.test(v) ? 'd’' + v : 'de ' + v;
  const plur = (n, m) => n + ' ' + m + (n > 1 ? 's' : '');
  const enTete62 = t => `<div class="onglets"><button class="${t === 'f' ? 'on' : ''}" onclick="location.hash='#/formations'">Formations</button><button class="${t === 'p' ? 'on' : ''}" onclick="location.hash='#/formations/portes-ouvertes'">Portes ouvertes</button></div>`;
  const source62 = '<p class="aide">Distances à vol d’oiseau : par la route, le trajet est plus long. Sources : Onisep (décembre 2026) et catalogue national de l’apprentissage (janvier 2027). Les formations de la rentrée 2027 peuvent encore changer : vérifier auprès de l’établissement.</p>';
  const RAYONS = [5, 10, 15, 20, 25, 30, 40, 50];
  const zoneVille = () => `<div class="rayon"><label>Autour de quelle ville ?<input id="f-ville" autocomplete="off" maxlength="50" value="${FF.com ? esc(FF.com[0]) : ''}" placeholder="Nom ou code postal"></label>
    <label>Rayon<select id="f-rayon">${RAYONS.map(r => `<option value="${r}" ${FF.r === r ? 'selected' : ''}>${r} km</option>`).join('')}</select></label></div><div id="sugg" class="sugg"></div>`;
  function brancheVille(go) {
    const inp = $('#f-ville'), box = $('#sugg');
    const choisir = c => { FF.com = c; memoVille(); inp.value = c ? c[0] : ''; box.innerHTML = ''; go(); };
    const trouver = () => { const q = sansAccent(inp.value.trim()); if (!q) return []; const t = COM62.map(c => [sansAccent(c[0]), c]); return t.filter(x => x[0] === q).concat(t.filter(x => x[0] !== q && (x[0].startsWith(q) || x[1][1].split(' ').some(p => p.startsWith(q)))), t.filter(x => !x[0].startsWith(q) && x[0].includes(' ' + q))).map(x => x[1]).slice(0, 6); };
    inp.oninput = () => {
      if (!inp.value.trim()) return choisir(null);
      const l = trouver();
      box.innerHTML = l.map((c, i) => `<button type="button" data-c="${i}">${esc(c[0])} <small>${esc(c[1].split(' ')[0])}</small></button>`).join('') || '<p class="aide">Aucune commune du Pas-de-Calais ne correspond.</p>';
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => choisir(l[+b.dataset.c]));
    };
    inp.onfocus = () => inp.select();
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const l = trouver(); if (l.length) { choisir(l[0]); inp.blur(); } } };
    $('#f-rayon').onchange = e => { FF.r = +e.target.value; memoVille(); go(); };
  }
  function viewFormations(h) {
    if (h && h[1] === 'domaine' && famille(h[2])) { Object.assign(FF, { dom: h[2], q: '' }); history.replaceState(null, '', '#/formations'); }
    const doms = OR.toutes().filter(f => OR62.f.some(x => x.k === f.id)).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
    shell('📍 Les formations autour de chez moi', `${enTete62('f')}
      <div class="carte form filtre62">${zoneVille()}
        <label>Domaine<select id="f-dom"><option value="">Tous les domaines</option>${doms.map(f => `<option value="${f.id}" ${FF.dom === f.id ? 'selected' : ''}>${esc(f.nom)}</option>`).join('')}</select></label>
        <label>Chercher un mot<input id="f-q" type="search" maxlength="40" value="${esc(FF.q)}" placeholder="Exemple : coiffure"></label>
        <div class="chips">${[['', 'Tout'], ['s', '🏫 Au lycée ou en MFR'], ['a', '🤝 En apprentissage']].map(([k, t]) => `<button class="chip ${FF.type === k ? 'on' : ''}" data-ty="${k}">${t}</button>`).join('')}</div>
      </div>
      <div class="onglets vue62">${[['e', 'Par établissement'], ['f', 'Par formation']].map(([k, t]) => `<button data-vue="${k}" class="${FF.vue === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <details class="carte aidepress"><summary><b>Comprendre le taux de pression</b></summary><p>C’est le nombre d’élèves qui ont mis la formation en vœu n° 1, divisé par le nombre de places. Exemple : 30 vœux n° 1 pour 15 places donnent un taux de 2.</p><p>Les chiffres sont ceux de la rentrée 2025 et changent chaque année. Une formation très demandée reste possible : la garder si elle plaît, et ajouter d’autres vœux. Un taux bas ne garantit pas une place.</p><p>« Équilibrée » : à peu près autant de vœux n° 1 que de places (taux entre 0,8 et 1,2).</p><p>Le taux n’est pas affiché pour certaines formations nouvelles, les établissements privés, les lycées agricoles, les MFR et l’apprentissage : il n’est pas publié, ou il est peu parlant parce que l’inscription se fait souvent directement auprès de l’établissement.</p><p class="aide">Source : Orion, ministère de l’Éducation nationale.</p></details>
      <div id="res62" aria-live="polite"></div>${source62}`, { tab: 'form', back: S.me ? '' : '#/' });
    const lienF = i => `<a target="_blank" rel="noopener" href="https://www.onisep.fr/http/redirection/formation/slug/${OR62.f[i].u}">${esc(maj1(OR62.f[i].n))}</a>`;
    const pression = p => { if (!p) return ''; const [v, c, com] = p, t = v / c; const k = t > 1.2 ? ['p-h', 'Très demandée'] : t >= .8 ? ['p-m', 'Équilibrée'] : ['p-b', 'Moins demandée'];
      return `<span class="press ${k[0]}"><b>${k[1]}</b> ${v} vœu${v > 1 ? 'x' : ''} n° 1 pour ${c} places, taux ${t.toFixed(2).replace('.', ',')}${com ? ' (2de commune de la famille)' : ''}</span>`; };
    const plus = (e, i, st) => S.me ? ` <button class="chip petit" data-v="${esc(e.id)}|${i}|${st}">＋ vœu</button>` : '';
    const go = () => {
      const mots = sansAccent(FF.q).split(/\s+/).filter(Boolean);
      const list = autour().map(({ e, d }) => {
        const ok = ([i]) => { const f = OR62.f[i]; if (FF.dom && f.k !== FF.dom) return false; const t = sansAccent(f.n + ' ' + nomEtab(e) + ' ' + e.t + ' ' + famille(f.k).nom); return mots.every(m => t.includes(m)); };
        return { e, d, s: FF.type === 'a' ? [] : e.s.filter(ok), a: FF.type === 's' ? [] : e.a.filter(ok) };
      }).filter(x => x.s.length + x.a.length);
      const par = new Map();
      list.forEach(({ e, d, s, a }) => [[s, 's'], [a, 'a']].forEach(([l, st]) => l.forEach(([i, direct, p]) => { if (!par.has(i)) par.set(i, []); par.get(i).push({ e, d, st, direct, p }); })));
      const tout = FF.dom || mots.length;
      const ligne = (e, st) => ([i, direct, p]) => `<li>${lienF(i)}${direct ? plus(e, i, st) : ''}${pression(p)}</li>`;
      const bloc = (t, l, e, st) => l.length ? `<h4>${t}</h4><ul>${l.map(ligne(e, st)).join('')}</ul>` : '';
      const ouEtab = (e, d) => esc(e.v) + (FF.com ? ' · ' + kmTexte(d) : '');
      const vueE = () => list.map(({ e, s, a, d }) => `
        <details class="carte etab" ${tout && list.length <= 12 ? 'open' : ''}><summary><span><b>${esc(e.n)}</b><small>${ouEtab(e, d)} · ${esc(e.t)}${e.st ? ' · ' + esc(e.st) : ''}</small><small>${plur(s.length + a.length, 'formation')}</small></span></summary>
          ${bloc('🏫 Élève, juste après la 3e', s.filter(x => x[1]), e, 's')}
          ${bloc('🏫 Élève, après une 2de professionnelle', s.filter(x => !x[1]), e, 's')}
          ${bloc('🤝 Apprenti, juste après la 3e', a.filter(x => x[1]), e, 'a')}
          ${bloc('🤝 Apprenti, après une 2de professionnelle ou un CAP', a.filter(x => !x[1]), e, 'a')}
          ${poFutures(e).length ? `<h4>🚪 Portes ouvertes</h4><ul>${poFutures(e).map(j => `<li>${poTexte(j)}</li>`).join('')}</ul>` : ''}
          <p class="contact">${e.tel ? `<a href="tel:${esc(e.tel.replace(/\s/g, ''))}">📞 ${esc(e.tel)}</a>` : ''}${/^https?:/.test(e.w) ? `<a target="_blank" rel="noopener" href="${esc(e.w)}">🌐 Site internet</a>` : ''}${/^ENS/.test(e.id) ? `<a target="_blank" rel="noopener" href="https://www.onisep.fr/http/redirection/etablissement/slug/${e.id}">Fiche Onisep</a>` : ''}</p>
        </details>`).join('');
      const vueF = () => [['Juste après la 3e', x => x.direct], ['Après une 2de professionnelle ou un CAP', x => !x.direct]].map(([titre, filtre]) => {
        const l = [...par].map(([i, x]) => [i, x.filter(filtre)]).filter(x => x[1].length).sort((x, y) => OR62.f[x[0]].n.localeCompare(OR62.f[y[0]].n, 'fr'));
        return l.length ? `<h2>${titre} (${l.length})</h2>` + l.map(([i, x]) => `<details class="carte etab"><summary><span><b>${esc(maj1(OR62.f[i].n))}</b><small>${x.length > 1 ? x.length + ' possibilités' : '1 possibilité'}${FF.com ? ', la plus proche : ' + esc(x[0].e.v) + ' (' + kmTexte(x[0].d) + ')' : ''}</small></span></summary>
          <ul>${x.map(({ e, d, st, direct, p }) => `<li>${esc(e.n)}, ${ouEtab(e, d)} · ${st === 's' ? '🏫 élève' : '🤝 apprenti'}${direct ? plus(e, i, st) : ''}${pression(p)}</li>`).join('')}</ul><p class="contact"><a target="_blank" rel="noopener" href="https://www.onisep.fr/http/redirection/formation/slug/${OR62.f[i].u}">Fiche Onisep de la formation</a></p></details>`).join('') : '';
      }).join('');
      $('#res62').innerHTML = `<p><b>${plur(par.size, 'formation')} dans ${plur(list.length, 'établissement')}</b>${FF.com ? ', à ' + FF.r + ' km au plus ' + esc(de(FF.com[0])) + '.' : ' du Pas-de-Calais. Écrire une ville pour chercher autour de chez soi.'}</p>` + (list.length ? (FF.vue === 'f' ? vueF() : vueE()) : '<p class="aide vide">Aucune formation trouvée. Augmenter le rayon, essayer un autre mot ou enlever un filtre.</p>');
      app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
        const [id, i, st] = b.dataset.v.split('|'), e = OR62.e.find(x => x.id === id), n = OR62.f[i].n;
        prefill = { voie: /^CAP/.test(n) ? 'CAP' : '2de pro', formation: maj1(n), etab: nomEtab(e), statut: st === 'a' ? 'apprenti' : 'scolaire' };
        location.hash = '#/etape/voeux/new';
      });
    };
    brancheVille(go);
    $('#f-dom').onchange = e => { FF.dom = e.target.value; go(); };
    $('#f-q').oninput = e => { FF.q = e.target.value; go(); };
    const choix = (sel, cle, attr) => app.querySelectorAll(sel).forEach(b => b.onclick = () => { FF[cle] = b.dataset[attr]; app.querySelectorAll(sel).forEach(x => x.classList.toggle('on', x === b)); go(); });
    choix('[data-ty]', 'type', 'ty'); choix('[data-vue]', 'vue', 'vue');
    go();
  }
  function viewPO() {
    shell('🚪 Portes ouvertes', `${enTete62('p')}
      <p class="consigne">Choisir au moins deux établissements à visiter avec sa famille. Vérifier la date sur le site de l’établissement avant de se déplacer.</p>
      <div class="carte form filtre62">${zoneVille()}</div><div id="res62" aria-live="polite"></div>
      <p class="aide">Les établissements absents de cette liste n’ont pas encore annoncé de date à l’Onisep : les appeler ou regarder leur site.</p>${source62}`, { tab: 'form', back: S.me ? '' : '#/' });
    const go = () => {
      const l = autour().flatMap(({ e, d }) => poFutures(e).filter(j => !j.sup).map(j => ({ e, j, d }))).sort((a, b) => a.j.d.localeCompare(b.j.d) || a.d - b.d);
      const mois = {}; l.forEach(x => (mois[x.j.d.slice(0, 7)] = mois[x.j.d.slice(0, 7)] || []).push(x));
      $('#res62').innerHTML = `<p><b>${l.length} rendez-vous</b>${FF.com ? ' à ' + FF.r + ' km au plus ' + esc(de(FF.com[0])) : ' dans le Pas-de-Calais'}</p>` + (Object.entries(mois).map(([m, x]) => `<h2>${maj1(new Date(m + '-15').toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }))}</h2>${x.map(({ e, j, d }) => `<div class="carte po"><b>${esc(e.n)}</b><small>${esc(e.v)}${FF.com ? ' · ' + kmTexte(d) : ''} · ${esc(e.t)}</small><p>${maj1(poTexte(j))}</p>${/^https?:/.test(j.u || e.w) ? `<a target="_blank" rel="noopener" href="${esc(j.u || e.w)}">Site internet</a>` : ''}</div>`).join('')}`).join('') || '<p class="aide vide">Aucune date annoncée pour l’instant. Augmenter le rayon.</p>');
    };
    brancheVille(go); go();
  }

  // ---------- Calendrier ----------
  function viewCalendrier() {
    const d = D(); d.cal = d.cal || {};
    const cal = calendrier(S.me);
    shell('📅 Mon calendrier', `
      <p class="consigne">Les grandes étapes de l\u2019année. Cocher chaque étape une fois faite. Les dates précises sont données par le collège.</p>
      <ol class="cal">${cal.map(c => `<li class="carte ${d.cal[c.id] ? 'fait' : ''}"><label><input type="checkbox" data-c="${esc(c.id)}" ${d.cal[c.id] ? 'checked' : ''}><span><b>${esc(c.quand)}</b>${esc(c.quoi)}</span></label></li>`).join('')}</ol>`, { tab: 'cal' });
    app.querySelectorAll('[data-c]').forEach(b => b.onchange = () => { if (b.checked) d.cal[b.dataset.c] = true; else delete d.cal[b.dataset.c]; b.closest('li').classList.toggle('fait', b.checked); changed(); });
  }

  // ---------- Fiche bilan (élève et professeur) ----------
  function fiche(pseudo, className, d) {
    const sc = scores(d), complet = nGouts(d) === OR.GOUTS.length;
    const favs = (d.favoris || []).map(famille).filter(Boolean);
    return `<div class="fiche">
      <div class="fhead"><b>Ma fiche d\u2019orientation</b><span>${esc(pseudo)} · ${esc(className)}</span></div>
      <h3>🪞 Mon profil</h3>${complet ? `<p>${sc.slice(0, 2).map(x => `<b>${OR.PROFILS[x.k].emoji} ${OR.PROFILS[x.k].nom}</b>`).join(' et ')}</p>` : '<p class="aide">Questionnaire non terminé.</p>'}
      ${(d.qualites || []).length ? `<p><b>Mes qualités :</b> ${d.qualites.map(esc).join(', ')}</p>` : ''}
      ${(d.matieres || []).length ? `<p><b>Matières préférées :</b> ${d.matieres.map(esc).join(', ')}</p>` : ''}
      ${(d.envies || []).length ? `<p><b>Ce qui compte pour moi :</b> ${d.envies.map(esc).join(', ')}</p>` : ''}
      ${nTests(d) ? `<h3>🔍 Mes tests</h3>${portrait(d)}` : ''}
      <h3>❤️ Les familles de métiers qui m\u2019attirent</h3>${favs.length ? `<ul>${favs.map(f => `<li>${f.emoji} ${esc(f.nom)}${d.notes && d.notes[f.id] ? ` : <i>${esc(d.notes[f.id])}</i>` : ''}</li>`).join('')}</ul>` : '<p class="aide">Aucun favori.</p>'}
      <h3>📓 Mes découvertes</h3>${(d.decouvertes || []).length ? `<ul>${d.decouvertes.map(x => { const t = OR.DECOUVERTES.find(y => y[0] === x.type) || ['', 'Découverte', '⭐']; return `<li><b>${t[2]} ${esc(x.lieu)}</b> (${t[1]}${x.date ? ', ' + frDate(x.date) : ''})${x.avis != null ? ' ' + OR.AVIS[x.avis][1] : ''}${x.appris ? `<br><small>Appris : ${esc(x.appris)}</small>` : ''}${x.envie ? `<br><small>Envie de continuer : ${x.envie === 'peut-etre' ? 'peut-être' : x.envie}</small>` : ''}</li>`; }).join('')}</ul>` : '<p class="aide">Aucune découverte notée.</p>'}
      <h3>🎯 Mes vœux</h3>${(d.voeux || []).length ? `<ol>${d.voeux.map(x => `<li><b>${esc(x.formation)}</b> (${esc(x.voie)}, ${x.statut === 'apprenti' ? 'apprentissage' : 'statut scolaire'})${x.etab ? ' · ' + esc(x.etab) : ''}${x.pourquoi ? `<br><small>Pourquoi : ${esc(x.pourquoi)}</small>` : ''}</li>`).join('')}</ol>` : '<p class="aide">Aucun vœu.</p>'}
    </div>`;
  }
  function viewBilan() {
    shell('📄 Ma fiche d\u2019orientation', `
      <p class="consigne">Cette fiche rassemble tout le parcours. L\u2019imprimer ou l\u2019enregistrer en PDF pour en parler avec la famille, le professeur principal ou le psychologue de l\u2019Éducation nationale.</p>
      <div class="ligne noprint"><button class="btn" id="pr">🖨️ Imprimer ou enregistrer en PDF</button></div>
      ${fiche(S.me.pseudo, S.me.className, D())}
      <details class="carte noprint"><summary>Supprimer mon compte</summary><p>Toutes mes réponses seront effacées définitivement.</p><button class="btn danger" id="delme">Supprimer mon compte</button></details>`, { tab: 'bilan' });
    $('#pr').onclick = () => window.print();
    $('#delme').onclick = async () => { if (!confirm('Effacer définitivement mon compte et toutes mes réponses ?')) return; try { await API.deleteMe(S.sess); dirty = false; logout(); toast('Compte supprimé.'); } catch (e) { toast(e.message, true); } };
  }

  // ---------- Mes données ----------
  function viewDonnees() {
    shell('🔒 Mes données personnelles', `
      <div class="carte texte">
        <p><b>Ce qui est enregistré :</b> le prénom et l\u2019initiale du nom, le code secret (chiffré, personne ne peut le lire), et les réponses du parcours (goûts, tests, favoris, découvertes, vœux).</p>
        <p><b>Ce qui n\u2019est jamais demandé :</b> nom de famille complet, adresse, e-mail, téléphone, photo.</p>
        <p><b>Qui peut voir mes réponses :</b> moi et le professeur de ma classe, pour m\u2019accompagner. Personne d\u2019autre, ni les autres élèves.</p>
        <p><b>Combien de temps :</b> pendant l\u2019année de 3e. Le professeur supprime la classe à la fin de l\u2019année.</p>
        <p><b>Supprimer mon compte :</b> à tout moment, en bas de « Ma fiche ». Je peux aussi le demander au professeur.</p>
        <p class="aide">Conseil : ne pas écrire dans les cases de texte d\u2019informations sur sa santé, sa famille ou d\u2019autres personnes.</p>
      </div>`, { back: '#/', noNav: !S.me });
  }

  // ---------- Espace professeur ----------
  let profCache = {};
  function profLogin(msg) {
    shell('👩‍🏫 Espace professeur', `
      <form id="fp" class="carte form"><label>Mot de passe professeur<input type="password" name="k" required autocomplete="current-password"></label>
        <p class="erreur" role="alert">${esc(msg || '')}</p><button class="btn">Entrer</button></form>`, { back: '#/', noNav: true });
    $('#fp').onsubmit = async e => {
      e.preventDefault(); const k = new FormData(e.target).get('k');
      try { await API.tClasses(k); API.setProfKey(k); viewProf(); } catch (er) { profLogin(er.message); }
    };
  }
  async function profCall(fn) {
    const k = API.profKey(); if (!k) { profLogin(); return null; }
    try { return await fn(k); } catch (e) { if (e.status === 401) { API.setProfKey(null); profLogin(e.message); } else toast(e.message, true); return null; }
  }
  async function viewProf() {
    const r = await profCall(k => API.tClasses(k)); if (!r) return;
    shell('👩‍🏫 Espace professeur', `
      <div class="ligne"><button class="lien" id="outp">Se déconnecter de l\u2019espace professeur</button></div>
      <h2>Mes classes</h2>
      <div class="liste">${r.classes.map(c => `<a class="carte dec" href="#/prof/classe/${c.code}"><span class="em">🏫</span><span><b>${esc(c.name)}</b><small>Code ${c.code} · ${c.n} élève${c.n > 1 ? 's' : ''}${c.open ? '' : ' · inscriptions fermées'}</small></span></a>`).join('') || '<p class="aide">Aucune classe.</p>'}</div>
      <form id="fc" class="carte form"><label>Nouvelle classe<input name="name" required maxlength="40" placeholder="Exemple : 3e prépa-métiers A"></label><button class="btn">Créer la classe</button></form>
      <p class="aide">Chaque classe reçoit un code de 6 caractères à donner aux élèves pour qu\u2019ils créent leur compte.</p>`, { wide: true, noNav: true, back: '#/' });
    $('#outp').onclick = () => { API.setProfKey(null); location.hash = '#/'; };
    $('#fc').onsubmit = async e => { e.preventDefault(); const n = new FormData(e.target).get('name').trim(); const c = await profCall(k => API.tCreate(k, n)); if (c) location.hash = '#/prof/classe/' + c.code; };
  }
  async function viewProfClasse(code, tab = 'suivi') {
    const c = await profCall(k => API.tClass(k, code)); if (!c) return;
    profCache[code] = c;
    const cal = calendrier(c);
    const dots = d => { const e = etat(d); return OR.ETAPES.map(x => `<span class="dot ${e[x.id].done ? 'ok' : e[x.id].pct > 0 ? 'mi' : ''}" title="${x.nom}">${x.emoji}</span>`).join(''); };
    const top = d => nGouts(d) === OR.GOUTS.length ? scores(d).slice(0, 2).map(x => OR.PROFILS[x.k].emoji).join(' ') : '–';
    shell(`🏫 ${esc(c.name)}`, `
      <div class="carte codeclasse"><span>Code de la classe</span><b>${c.code}</b><span>${c.open ? 'Inscriptions ouvertes' : 'Inscriptions fermées'}</span>
        <div class="ligne"><button class="btn sec petit" id="tab">Afficher au tableau</button><button class="btn sec petit" id="open">${c.open ? 'Fermer' : 'Ouvrir'} les inscriptions</button></div></div>
      <div class="onglets">${[['suivi', 'Suivi des élèves'], ['cal', 'Calendrier de la classe'], ['reglages', 'Réglages']].map(([k, t]) => `<button class="${tab === k ? 'on' : ''}" data-t="${k}">${t}</button>`).join('')}</div>
      ${tab === 'suivi' ? `
        <p class="aide">Étapes : ${OR.ETAPES.map(x => x.emoji + ' ' + x.nom).join(' · ')}. Pastille verte : terminée ; jaune : commencée.</p>
        <div class="tableau"><table><thead><tr><th>Élève</th><th>Étapes</th><th>Profil</th><th>Favoris</th><th>Découvertes</th><th>Vœux</th><th>Activité</th></tr></thead><tbody>
        ${c.students.map(s => { const d = s.data || {}; return `<tr data-s="${s.id}"><td><a href="#/prof/eleve/${c.code}/${s.id}"><b>${esc(s.pseudo)}</b></a>${s.comment ? ' 💌' : ''}</td><td class="dots">${dots(d)}</td><td>${top(d)}</td><td>${(d.favoris || []).length}</td><td>${(d.decouvertes || []).length}</td><td>${(d.voeux || []).length}${d.voeux && d.voeux[0] ? `<br><small>${esc(d.voeux[0].formation)}</small>` : ''}</td><td><small>${depuis(s.updated)}</small></td></tr>`; }).join('') || '<tr><td colspan="7">Aucun élève inscrit pour l\u2019instant.</td></tr>'}
        </tbody></table></div>
        <div class="ligne"><button class="btn sec" id="csv">Télécharger le tableau (CSV)</button></div>` : ''}
      ${tab === 'cal' ? `
        <p class="aide">Adapter les étapes et les dates à votre collège. Les élèves voient ce calendrier dans leur espace.</p>
        <div id="calrows">${cal.map(x => `<div class="carte calrow" data-id="${esc(x.id)}"><input class="q" maxlength="40" value="${esc(x.quand)}" aria-label="Quand"><textarea class="w" rows="2" maxlength="300" aria-label="Quoi">${esc(x.quoi)}</textarea><button class="btn danger petit rm" aria-label="Supprimer">✕</button></div>`).join('')}</div>
        <div class="ligne"><button class="btn sec" id="add">＋ Ajouter une étape</button><button class="btn" id="savecal">Enregistrer le calendrier</button><button class="btn sec" id="defcal">Revenir au calendrier type</button></div>` : ''}
      ${tab === 'reglages' ? `
        <form id="fn" class="carte form"><label>Nom de la classe<input name="name" maxlength="40" value="${esc(c.name)}"></label><button class="btn sec">Renommer</button></form>
        <div class="carte"><h3>Fin d\u2019année</h3><p>Supprimer la classe efface tous les comptes et toutes les réponses des élèves. À faire à la fin de l\u2019année scolaire.</p><button class="btn danger" id="delc">Supprimer la classe et ses ${c.students.length} comptes</button></div>` : ''}`,
      { wide: true, noNav: true, back: '#/prof' });
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => viewProfClasse(code, b.dataset.t));
    $('#tab').onclick = () => { const o = document.createElement('div'); o.className = 'projo'; o.innerHTML = `<p>Aller sur</p><b class="url">${esc(location.href.split('#')[0].replace(/^https?:\/\//, ''))}</b><p>Code de la classe</p><b class="code">${c.code}</b><small>Toucher l\u2019écran pour fermer</small>`; o.onclick = () => o.remove(); document.body.appendChild(o); };
    $('#open').onclick = async () => { if (await profCall(k => API.tUpdateClass(k, code, { open: !c.open }))) viewProfClasse(code, tab); };
    const csv = $('#csv'); if (csv) csv.onclick = () => {
      const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      const rows = [['Élève', ...OR.ETAPES.map(x => x.nom), 'Profil', 'Qualités', 'Tests terminés', 'Voie du test', 'Favoris', 'Découvertes', ...Array.from({ length: 10 }, (_, i) => 'Vœu ' + (i + 1))]];
      c.students.forEach(s => { const d = s.data || {}, e = etat(d); rows.push([s.pseudo, ...OR.ETAPES.map(x => e[x.id].done ? 'terminée' : e[x.id].pct ? 'commencée' : ''), nGouts(d) === OR.GOUTS.length ? scores(d).slice(0, 2).map(x => OR.PROFILS[x.k].nom).join(' + ') : '', (d.qualites || []).join(', '), nTests(d) + ' sur ' + OR.TESTS.length, tFait(d, 'voie') ? tete(T.voie(d), 1).map(x => OR.T.VOIES[x[0]].nom).join(' ou ') : '', (d.favoris || []).map(famille).filter(Boolean).map(f => f.nom).join(', '), (d.decouvertes || []).map(x => x.lieu).join(' ; '), ...Array.from({ length: 10 }, (_, i) => d.voeux && d.voeux[i] ? `${d.voeux[i].formation} (${d.voeux[i].voie}${d.voeux[i].etab ? ', ' + d.voeux[i].etab : ''})` : '')]); });
      const blob = new Blob(['\ufeff' + rows.map(r => r.map(q).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'orientation-' + c.name.replace(/[^\p{L}\p{N}]+/gu, '-') + '.csv'; a.click();
    };
    if (tab === 'cal') {
      const rows = () => [...app.querySelectorAll('.calrow')].map(r => ({ id: r.dataset.id, quand: r.querySelector('.q').value.trim(), quoi: r.querySelector('.w').value.trim() })).filter(x => x.quand || x.quoi);
      const bindRm = () => app.querySelectorAll('.rm').forEach(b => b.onclick = () => b.closest('.calrow').remove());
      bindRm();
      $('#add').onclick = () => { $('#calrows').insertAdjacentHTML('beforeend', `<div class="carte calrow" data-id="c${uid()}"><input class="q" maxlength="40" placeholder="Quand" aria-label="Quand"><textarea class="w" rows="2" maxlength="300" placeholder="Quoi" aria-label="Quoi"></textarea><button class="btn danger petit rm" aria-label="Supprimer">✕</button></div>`); bindRm(); };
      $('#savecal').onclick = async () => { if (await profCall(k => API.tUpdateClass(k, code, { calendar: rows() }))) toast('Calendrier enregistré.'); };
      $('#defcal').onclick = async () => { if (confirm('Remplacer par le calendrier type ?') && await profCall(k => API.tUpdateClass(k, code, { calendar: OR.CALENDRIER }))) viewProfClasse(code, 'cal'); };
    }
    if (tab === 'reglages') {
      $('#fn').onsubmit = async e => { e.preventDefault(); const n = new FormData(e.target).get('name').trim(); if (n && await profCall(k => API.tUpdateClass(k, code, { name: n }))) { toast('Classe renommée.'); viewProfClasse(code, 'reglages'); } };
      $('#delc').onclick = async () => { if (prompt('Pour confirmer, écrire le code de la classe : ' + c.code) !== c.code) return; if (await profCall(k => API.tDeleteClass(k, code))) { toast('Classe supprimée.'); location.hash = '#/prof'; } };
    }
  }
  async function viewProfEleve(code, id) {
    const c = profCache[code] || await profCall(k => API.tClass(k, code)); if (!c) return; profCache[code] = c;
    const s = c.students.find(x => x.id === id); if (!s) return viewProfClasse(code);
    const d = s.data || {}, sc = scores(d);
    shell(esc(s.pseudo), `
      <p class="aide">Dernière activité : ${depuis(s.updated)} · inscrit le ${frDate(new Date(s.created).toISOString().slice(0, 10))}</p>
      <div class="deux">
        <div>${fiche(s.pseudo, c.name, d)}
          ${nGouts(d) === OR.GOUTS.length ? `<div class="carte"><h3>Détail du profil</h3>${sc.map(x => `<div class="score"><span>${OR.PROFILS[x.k].emoji} ${OR.PROFILS[x.k].nom}</span>${barre(x.pct, OR.PROFILS[x.k].couleur)}</div>`).join('')}</div>` : ''}
          ${nQuiz(d) ? `<div class="carte"><h3>Vrai ou faux</h3><p>${OR.QUIZ.filter((q, i) => d.quiz[i] === q[1]).length} bonnes réponses sur ${nQuiz(d)} réponses données.</p>${OR.QUIZ.map((q, i) => typeof d.quiz[i] === 'boolean' && d.quiz[i] !== q[1] ? `<p class="aide">À reprendre : ${q[0]}</p>` : '').join('')}</div>` : ''}
        </div>
        <div>
          <form id="fm" class="carte form"><label>💌 Message pour l\u2019élève <small>(affiché sur son accueil)</small><textarea name="m" rows="5" maxlength="2000">${esc(s.comment || '')}</textarea></label><button class="btn">Enregistrer le message</button></form>
          <form id="fpin" class="carte form"><label>Code secret oublié : nouveau code à 4 chiffres<input name="p" inputmode="numeric" pattern="\\d{4}" maxlength="4" required></label><button class="btn sec">Changer le code secret</button></form>
          <div class="carte"><button class="btn danger" id="dels">Supprimer ce compte</button></div>
        </div>
      </div>`, { wide: true, noNav: true, back: '#/prof/classe/' + code });
    $('#fm').onsubmit = async e => { e.preventDefault(); const m = new FormData(e.target).get('m').trim(); if (await profCall(k => API.tComment(k, id, m))) { s.comment = m; toast('Message enregistré.'); } };
    $('#fpin').onsubmit = async e => { e.preventDefault(); const p = new FormData(e.target).get('p').trim(); if (await profCall(k => API.tPin(k, id, p))) { toast('Nouveau code enregistré : le donner à l\u2019élève.'); e.target.reset(); } };
    $('#dels').onclick = async () => { if (confirm('Supprimer définitivement le compte de ' + s.pseudo + ' ?') && await profCall(k => API.tDeleteStudent(k, id))) { delete profCache[code]; location.hash = '#/prof/classe/' + code; } };
  }

  // ---------- Routeur ----------
  async function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'prof') { if (!API.profKey()) return profLogin(); if (h[1] === 'classe') return viewProfClasse(h[2]); if (h[1] === 'eleve') return viewProfEleve(h[2], h[3]); return viewProf(); }
    if (h[0] === 'donnees') return viewDonnees();
    if (h[0] === 'formations' && !S.sess) return h[1] === 'portes-ouvertes' ? viewPO() : viewFormations(h);
    if (!S.sess) return viewLogin();
    if (!S.me) { app.innerHTML = '<p class="charge">Chargement…</p>'; try { await loadMe(); } catch (e) { if (e.status === 401 || e.status === 404) return logout(); app.innerHTML = `<main><p class="erreur">${esc(e.message)}</p><button class="btn" onclick="location.reload()">Réessayer</button></main>`; return; } }
    if (h[0] === 'etape') {
      if (h[1] === 'moi') return viewMoi(h[2]);
      if (h[1] === 'chemins') return viewChemins();
      if (h[1] === 'metiers') return viewMetiers();
      if (h[1] === 'decouvertes') return viewDecouvertes(h[2]);
      if (h[1] === 'voeux') return viewVoeux(h[2]);
    }
    if (h[0] === 'tests') return h[1] ? viewTest(h[1]) : viewTests();
    if (h[0] === 'metier') return viewMetier(h[1]);
    if (h[0] === 'formations') return h[1] === 'portes-ouvertes' ? viewPO() : viewFormations(h);
    if (h[0] === 'calendrier') return viewCalendrier();
    if (h[0] === 'bilan') return viewBilan();
    return viewHome();
  }
  window.addEventListener('hashchange', route);
  route();
})();
