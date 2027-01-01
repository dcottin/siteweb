// Accès au serveur. Sans adresse de serveur : mode démo, tout reste dans le navigateur (localStorage).
(function () {
  const BASE = (window.ORIENTATION_API || '').replace(/\/+$/, '');
  const DEMO = !BASE;
  const SKEY = 'boussole_session';
  const TKEY = 'boussole_prof';

  async function call(method, path, body, headers = {}) {
    let r;
    try {
      r = await fetch(BASE + path, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined });
    } catch { throw new Error('Pas de connexion au serveur. Vérifier internet, puis réessayer.'); }
    let j = {}; try { j = await r.json(); } catch {}
    if (!r.ok) { const e = new Error(j.error || 'Erreur ' + r.status); e.status = r.status; throw e; }
    return j;
  }

  // ---------- Mode démo : même interface, stockée dans localStorage ----------
  const DB_KEY = 'boussole_demo_db';
  const rnd = (n, a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789') => Array.from(crypto.getRandomValues(new Uint8Array(n)), x => a[x % a.length]).join('');
  const keyOf = p => String(p || '').normalize('NFC').replace(/\s+/g, ' ').trim().toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ .]/g, '');
  const PSEUDO_RE = /^[\p{L}][\p{L} '-]{0,19} [\p{L}]\.?$/u;
  function seed() {
    const now = Date.now();
    const s = (id, pseudo, data, comment) => ({ id, code: 'DEMO3E', pseudo, key: keyOf(pseudo), pin: '1234', token: rnd(32), data, comment: comment || '', commentAt: comment ? now : null, created: now, updated: now - 3600e3 });
    const db = { classes: { DEMO3E: { code: 'DEMO3E', name: '3e prépa-métiers (démo)', open: 1, calendar: '', created: now } }, students: {} };
    const ines = s('demo1', 'Inès B.', {
      gouts: Object.fromEntries(OR.GOUTS.map((g, i) => [i, g[0] === 'aider' ? 2 : g[0] === 'convaincre' ? 2 : g[0] === 'organiser' ? 1 : 0])),
      qualites: ['Souriant', 'Attentif aux autres', 'Patient', 'Bon à l\u2019oral', 'Ponctuel'], matieres: ['Français', 'EPS'], envies: ['Être en contact avec le public', 'Travailler en équipe'],
      quiz: { 0: true, 1: false, 2: true, 3: true, 4: true, 5: false, 6: true, 7: false, 8: true, 9: true }, cheminsVus: ['bacpro', 'cap', 'gt', 'apprenti'],
      tests: { forces: { r: [2, 1, 1, 2, 1, 1, 2, 2, 2, 1, 1, 1], preuve: 'Pendant mon mini-stage, j\u2019ai aidé une cliente à trouver sa taille.' }, lieu: { r: ['B', 'A', 'A', 'A', 'B', 'B', '-'] }, voie: { r: [2, 1, 0, 1, 0, 2, 1, 1, 2, 2, 0, 0] } },
      favoris: ['relation', 'social', 'beaute'],
      decouvertes: [{ id: 'd1', type: 'ministage', date: '2027-01-20', lieu: 'Lycée professionnel, bac pro Métiers du commerce et de la vente', fait: 'Mise en rayon et accueil d\u2019un client dans le magasin pédagogique.', appris: 'Il faut être à l\u2019aise pour parler aux clients.', avis: 3, envie: 'oui' }],
      voeux: [{ id: 'v1', voie: '2de pro', formation: 'Relation client', etab: 'Lycée professionnel le plus proche', statut: 'scolaire', pourquoi: 'J\u2019aime conseiller les gens.' }, { id: 'v2', voie: '2de pro', formation: 'Accompagnement, soins et services à la personne', etab: '', statut: 'scolaire', pourquoi: '' }],
      cal: { c1: true }
    }, 'Très bon début, Inès. Pense à ajouter au moins un troisième vœu.');
    const yanis = s('demo2', 'Yanis K.', { gouts: Object.fromEntries(OR.GOUTS.map((g, i) => [i, g[0] === 'faire' ? 2 : g[0] === 'chercher' ? 1 : 0])), favoris: ['rem', 'maintenance'], cheminsVus: ['bacpro'] });
    db.students[ines.id] = ines; db.students[yanis.id] = yanis;
    return db;
  }
  const load = () => { try { const d = JSON.parse(localStorage.getItem(DB_KEY)); if (d && d.classes) return d; } catch {} const d = seed(); save(d); return d; };
  const save = d => localStorage.setItem(DB_KEY, JSON.stringify(d));
  const fail = (m, status = 400) => { const e = new Error(m); e.status = status; throw e; };
  const wait = () => new Promise(r => setTimeout(r, 120));
  const demoTeacher = k => { if (k !== 'demo') fail('Mot de passe professeur incorrect (en démo : demo).', 401); };

  const demo = {
    async register(code, pseudo, pin) {
      await wait(); const db = load(); code = String(code).toUpperCase().replace(/[^A-Z0-9]/g, ''); pseudo = String(pseudo).normalize('NFC').replace(/\s+/g, ' ').trim();
      const c = db.classes[code]; if (!c) fail('Ce code de classe n\u2019existe pas. Vérifier le code donné par le professeur. (En démo : DEMO3E)', 404);
      if (!c.open) fail('Les inscriptions de cette classe sont fermées. Demander au professeur.', 403);
      if (!PSEUDO_RE.test(pseudo)) fail('Écrire le prénom, un espace, puis l\u2019initiale du nom (exemple : Inès B.).');
      if (!/^\d{4}$/.test(pin)) fail('Le code secret doit avoir 4 chiffres.');
      if (Object.values(db.students).some(s => s.code === code && s.key === keyOf(pseudo))) fail('Ce prénom est déjà inscrit dans la classe. Se connecter avec « J\u2019ai déjà un compte », ou ajouter une lettre à l\u2019initiale.', 409);
      const s = { id: rnd(12), code, pseudo, key: keyOf(pseudo), pin, token: rnd(32), data: {}, comment: '', commentAt: null, created: Date.now(), updated: Date.now() };
      db.students[s.id] = s; save(db); return { id: s.id, token: s.token, pseudo, className: c.name };
    },
    async login(code, pseudo, pin) {
      await wait(); const db = load(); code = String(code).toUpperCase().replace(/[^A-Z0-9]/g, '');
      const s = Object.values(db.students).find(s => s.code === code && s.key === keyOf(pseudo));
      if (!s) fail('Compte introuvable : vérifier le code de classe et le prénom.', 404);
      if (s.pin !== pin) fail('Code secret incorrect.', 401);
      return { id: s.id, token: s.token, pseudo: s.pseudo, className: db.classes[code] ? db.classes[code].name : '' };
    },
    async me(sess) {
      await wait(); const db = load(); const s = db.students[sess.id]; if (!s || s.token !== sess.token) fail('Session expirée : se reconnecter.', 401);
      const c = db.classes[s.code] || {}; return { pseudo: s.pseudo, className: c.name || '', calendar: c.calendar || '', data: s.data, comment: s.comment, commentAt: s.commentAt, updated: s.updated };
    },
    async saveMe(sess, data) { const db = load(); const s = db.students[sess.id]; if (!s || s.token !== sess.token) fail('Session expirée : se reconnecter.', 401); s.data = data; s.updated = Date.now(); save(db); return { ok: true, updated: s.updated }; },
    async deleteMe(sess) { const db = load(); delete db.students[sess.id]; save(db); return { ok: true }; },
    async tClasses(k) { await wait(); demoTeacher(k); const db = load(); return { classes: Object.values(db.classes).sort((a, b) => b.created - a.created).map(c => ({ ...c, n: Object.values(db.students).filter(s => s.code === c.code).length })) }; },
    async tCreate(k, name) { demoTeacher(k); const db = load(); const code = rnd(6); db.classes[code] = { code, name, open: 1, calendar: '', created: Date.now() }; save(db); return { code, name }; },
    async tClass(k, code) { await wait(); demoTeacher(k); const db = load(); const c = db.classes[code]; if (!c) fail('Classe introuvable.', 404);
      return { ...c, students: Object.values(db.students).filter(s => s.code === code).sort((a, b) => a.pseudo.localeCompare(b.pseudo, 'fr')).map(s => ({ id: s.id, pseudo: s.pseudo, data: s.data, comment: s.comment, comment_at: s.commentAt, created: s.created, updated: s.updated })) }; },
    async tUpdateClass(k, code, patch) { demoTeacher(k); const db = load(); const c = db.classes[code]; if (!c) fail('Classe introuvable.', 404);
      if ('calendar' in patch) c.calendar = JSON.stringify(patch.calendar); if ('open' in patch) c.open = patch.open ? 1 : 0; if (patch.name) c.name = patch.name; save(db); return { ok: true }; },
    async tDeleteClass(k, code) { demoTeacher(k); const db = load(); delete db.classes[code]; for (const id in db.students) if (db.students[id].code === code) delete db.students[id]; save(db); return { ok: true }; },
    async tComment(k, id, comment) { demoTeacher(k); const db = load(); const s = db.students[id]; if (!s) fail('Élève introuvable.', 404); s.comment = comment; s.commentAt = Date.now(); save(db); return { ok: true }; },
    async tPin(k, id, pin) { demoTeacher(k); if (!/^\d{4}$/.test(pin)) fail('Le code secret doit avoir 4 chiffres.'); const db = load(); const s = db.students[id]; if (!s) fail('Élève introuvable.', 404); s.pin = pin; s.token = rnd(32); save(db); return { ok: true }; },
    async tDeleteStudent(k, id) { demoTeacher(k); const db = load(); delete db.students[id]; save(db); return { ok: true }; }
  };

  const auth = s => ({ Authorization: 'Bearer ' + s.id + ':' + s.token });
  const T = k => ({ 'X-Teacher-Key': k });
  const live = {
    register: (code, pseudo, pin) => call('POST', '/register', { code, pseudo, pin }),
    login: (code, pseudo, pin) => call('POST', '/login', { code, pseudo, pin }),
    me: s => call('GET', '/me', null, auth(s)),
    saveMe: (s, data) => call('PUT', '/me', { data }, auth(s)),
    deleteMe: s => call('DELETE', '/me', null, auth(s)),
    tClasses: k => call('GET', '/t/classes', null, T(k)),
    tCreate: (k, name) => call('POST', '/t/classes', { name }, T(k)),
    tClass: (k, code) => call('GET', '/t/classes/' + encodeURIComponent(code), null, T(k)),
    tUpdateClass: (k, code, patch) => call('PUT', '/t/classes/' + encodeURIComponent(code), patch, T(k)),
    tDeleteClass: (k, code) => call('DELETE', '/t/classes/' + encodeURIComponent(code), null, T(k)),
    tComment: (k, id, comment) => call('PUT', '/t/students/' + encodeURIComponent(id) + '/comment', { comment }, T(k)),
    tPin: (k, id, pin) => call('PUT', '/t/students/' + encodeURIComponent(id) + '/pin', { pin }, T(k)),
    tDeleteStudent: (k, id) => call('DELETE', '/t/students/' + encodeURIComponent(id), null, T(k))
  };

  window.API = Object.assign({}, DEMO ? demo : live, {
    DEMO,
    session: () => { try { return JSON.parse(localStorage.getItem(SKEY)); } catch { return null; } },
    setSession: s => s ? localStorage.setItem(SKEY, JSON.stringify(s)) : localStorage.removeItem(SKEY),
    profKey: () => sessionStorage.getItem(TKEY),
    setProfKey: k => k ? sessionStorage.setItem(TKEY, k) : sessionStorage.removeItem(TKEY),
    resetDemo: () => localStorage.removeItem(DB_KEY)
  });
})();
