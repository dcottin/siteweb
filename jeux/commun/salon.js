/* Salon commun à tous les jeux : accueil, ordinateurs, partie sur un téléphone, partie en réseau.
   Un jeu fournit : init(sieges, hasard, options) -> état S ; acteur(S) -> place qui doit décider, ou -1 (étape automatique) ;
   pas(S, hasard) ; jouer(S, action, hasard) -> faux si l'action est interdite ; robot(S, place, niveau, hasard) -> action ;
   fini(S) ; gagnants(S) ; pause(S) -> ms ; scene(S, moi, deciderIci) ; barre(S, moi, deciderIci) ; bilan(S) ; regles ; secret (écran « passe le téléphone »).
   Une partie = une graine de hasard + la suite des actions : tous les téléphones rejouent la même chose. */
self.Salon=function(jeu){
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),plain=o=>JSON.parse(JSON.stringify(o)),dort=ms=>new Promise(r=>setTimeout(r,ms));
const des=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
document.body.insertAdjacentHTML('afterbegin','<div id="stage"><div id="top"></div></div><div id="app"></div><dialog id="dlg" aria-label="Fenêtre du jeu"></dialog>');
const stage=$('stage'),app=$('app'),topb=$('top'),dlg=$('dlg'),W=self.ReseauWeb;
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},ecrire=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const K='jeu-'+jeu.id;let dev=lire('jeux-appareil');if(!dev){dev=Math.random().toString(36).slice(2,12);ecrire('jeux-appareil',dev)}
let cfg={rythme:'l',sieges:[{n:'',k:'h'},...jeu.robots.slice(0,Math.max(1,jeu.defaut-1)).map(n=>({n,k:'2'}))],son:true,opt:{},...lire(K+'-cfg')},nom=lire('jeux-nom')||'';jeu.options.forEach(o=>{if(cfg.opt[o.k]===undefined)cfg.opt[o.k]=o.d});
const D=self.Table3D(stage);let halte=false,passe=null,P=null,N=null,db=null,etatDb='',rid=0,rideau=false;
const A={},html=(e,h)=>{if(e.lastH===h)return false;e.innerHTML=e.lastH=h;return true};
const pop=h=>{dlg.innerHTML=`<div>${h}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0},ferme='<button class="btn alt" data-a="shut">Fermer</button>';
const niveaux=[['1','Facile'],['2','Moyen'],['3','Expert']],opt=(v,l,c)=>`<option value="${v}"${v===c?' selected':''}>${l}</option>`;
const sauve=()=>{ecrire(K+'-cfg',cfg);ecrire('jeux-nom',nom);if(P&&!P.net)ecrire(K+'-partie',jeu.fini(P.S)?null:{sieges:P.sieges0,graine:P.graine,opt:P.opt,actes:P.actes})};
/* son */
let ac=null,dern=0;const clac=(s=1,f=1)=>{if(!cfg.son||!ac||ac.state!=='running')return;const t=ac.currentTime;if(t-dern<.035)return;dern=t;const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(520*f/Math.max(.6,s)+Math.random()*90,t);o.frequency.exponentialRampToValueAtTime(150,t+.05);g.gain.setValueAtTime(.11,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.09)};
addEventListener('pointerdown',()=>{if(!cfg.son)return;try{ac=ac||new(self.AudioContext||self.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}});if(D)D.pose=clac;
/* déroulement */
function cree(sieges,graine,opts,x){P={sieges0:plain(sieges),sieges:plain(sieges),graine,opt:opts,actes:[],i:0,ep:0,fin:false,...x};P.S=jeu.init(P.sieges,des(graine),opts);P.S.sieges=P.sieges;P.S.opt=opts;P.S.reseau=!!P.net;return P}
const humains=()=>P.sieges.map((s,i)=>s.k==='h'?i:-1).filter(i=>i>=0);
const moi=()=>P.net?P.moi:P.vue;
const peut=()=>{if(!P||P.occ||jeu.fini(P.S))return false;const a=jeu.acteur(P.S);return a>=0&&a===moi()&&P.sieges[a].k==='h'};
// attente réglable : pause, suivant, ou « toucher pour continuer »
const RY={r:.5,n:1,l:1.7};
async function tempo(t){const m=cfg.rythme==='m',fin=Date.now()+t*(RY[cfg.rythme]||1),p=P;let ok=false;passe=()=>ok=true;halte=m;dessine();while(P===p&&!ok&&(halte||dlg.open||Date.now()<fin))await dort(60);passe=null;halte=false}
async function avance(){const p=P;if(!p||p.occ||rideau)return;p.occ=true;const ep=p.ep,la=()=>P===p&&p.ep===ep;
  while(la()&&!jeu.fini(p.S)){
    if(p.net){const o=departs().find(q=>q.at<=p.i&&p.sieges[q.s]&&p.sieges[q.s].k==='h');if(o){p.sieges[o.s].k='2';continue}}
    const s=jeu.acteur(p.S),h=des(p.graine+(p.i+1)*7919);let ok=true;
    if(s<0)jeu.pas(p.S,h);
    else if(p.sieges[s].k!=='h')jeu.jouer(p.S,jeu.robot(p.S,s,p.sieges[s].k,h),h);
    else{const a=p.net?(N.L[p.graine+'-'+s]||[]).find(c=>c.i===p.i):p.actes.find(c=>c.i===p.i);
      if(!a){if(!p.net&&p.vue!==s){const sec=jeu.secret&&humains().length>1;p.vue=s;if(sec){rideau=true;break}}break}
      ok=jeu.jouer(p.S,a,h)!==false}
    if(!ok)break;p.i++;
    if(!p.vite){dessine();const t=jeu.pause(p.S);if(t)await(jeu.rythme&&s===moi()&&p.sieges[s].k==='h'?dort(1200):jeu.rythme?tempo(t):dort(D&&D.calme?t*.8:t))}}
  if(!la())return;p.occ=false;p.vite=false;if(jeu.fini(p.S)&&!p.fin){p.fin='attente';const g=jeu.gagnants(p.S);if(D&&g.some(x=>p.net?x===p.moi:p.sieges[x].k==='h'))D.confettis();setTimeout(()=>{if(la()){p.fin=true;dessine()}},3200)}dessine()}
function dire(a){if(!peut())return;const x={...a,i:P.i};if(P.net){const k=P.graine+'-'+P.moi;(N.L[k]=N.L[k]||[]).push(x);envoie(k)}else P.actes.push(x);avance()}
/* affichage */
function dessine(){sauve();const v=!P?(N?'net':'home'):P.fin===true?'fin':rideau?'cur':'play',ch=document.body.dataset.v!==v;document.body.dataset.v=v;
  const f=document.activeElement,fk=f&&app.contains(f)&&f.dataset.a?`[data-a="${f.dataset.a}"][data-v="${f.dataset.v}"]`:'';const ici=v==='play'&&peut();
  html(topb,v==='play'?`<h2>${esc(jeu.titre(P.S,moi()))}</h2>${jeu.boutons||''}<button class="btn" data-a="menu">Menu</button>`:'');
  if(html(app,v==='net'?reseau():v==='home'?accueil():v==='fin'?fin():v==='cur'?`<main class="cur"><h1>Au tour de ${esc(P.sieges[P.vue].n)}</h1><p>Passe-lui le téléphone. Les autres ne regardent plus l'écran.</p><button class="btn" data-a="ouvre">Je suis ${esc(P.sieges[P.vue].n)}</button></main>`:`<div class="bar"><div>${jeu.barre(P.S,moi(),ici)}${passe?`<div class="row"><button class="btn alt" data-a="halte">${halte?'En pause':'Pause'}</button><button class="btn" data-a="suite">Suivant</button></div>`:''}</div></div>`)&&fk)app.querySelector(fk)?.focus();
  if(D&&v!=='cur'){D.jeu=v==='play';D.brume(!D.jeu);if(ch){D.snap=true;D.coupe=true}if(v==='play')D.scene(d=>jeu.scene(d,P.S,moi(),ici));else D.scene(d=>{d.tapis(-2.6);d.lumiere(0);d.box=[[-3.05,0,.5],[3.05,0,.5],[-3.05,1.5,.3],[3.05,1.5,.3]];d.el=.3;jeu.vitrine(d,v==='fin'?P.S:null)})}
  if(v==='net'){const q=$('qr');if(q&&!q.firstChild)W.qr(q,lien(N.id)).catch(()=>q.remove())}if(ch)scrollTo(0,0)}
if(D)D.redim=()=>dessine();
function accueil(){const rep=lire(K+'-partie');return `<main><div class="hero"><h1>${jeu.nom}</h1><p>${jeu.slogan}</p>${D?'':'<p role="alert">La 3D ne se lance pas dans ce navigateur. Essaie avec Chrome ou Safari à jour.</p>'}</div>
${rep?'<button class="btn" data-a="reprend">Reprendre la partie</button>':''}<button class="btn ${rep?'alt':''}" data-a="lance" ${D?'':'disabled'}>${rep?'Nouvelle partie':'Lancer la partie'}</button><button class="btn alt" data-a="reseau" ${D?'':'disabled'}>Jouer en réseau, chacun son téléphone</button>
<section class="pan"><h2>Qui joue sur ce téléphone ?</h2>${cfg.sieges.map((s,i)=>`<div class="seat"><input id="nm${i}" data-n="${i}" maxlength="14" value="${esc(s.n)}" placeholder="Joueur ${i+1}" aria-label="Nom du joueur ${i+1}"><select id="kd${i}" data-k="${i}" aria-label="Type du joueur ${i+1}">${[['h','Humain'],...niveaux.map(([v,l])=>[v,'Ordi '+l.toLowerCase()])].map(([v,l])=>opt(v,l,s.k)).join('')}</select>${cfg.sieges.length>jeu.min?`<button class="x" data-a="retire" data-v="${i}" aria-label="Retirer le joueur ${i+1}">×</button>`:''}</div>`).join('')}${cfg.sieges.length<jeu.max?'<button class="btn alt" data-a="ajoute">Ajouter un joueur</button>':''}</section>
<section class="pan">${jeu.rythme?rythmes():''}${cases()}<label class="ck"><input type="checkbox" id="son" ${cfg.son?'checked':''}><span>Bruits du jeu</span></label></section>
<button class="lk" data-a="regles">Lire les règles</button><a class="lk" href="../">Tous les jeux</a></main>`}
const rythmes=()=>`<label for="ry"><b>Rythme des autres joueurs</b></label><select id="ry">${[['m','Je touche pour continuer'],['l','Lent'],['n','Normal'],['r','Rapide']].map(([v,l])=>opt(v,l,cfg.rythme)).join('')}</select>`;
const cases=()=>jeu.options.map(o=>`<label class="ck"><input type="checkbox" data-o="${o.k}" id="o-${o.k}" ${cfg.opt[o.k]?'checked':''}><span>${o.l}</span></label>`).join('');
function fin(){const g=jeu.gagnants(P.S);return `<main><div class="hero"><h1>${g.map(i=>esc(P.sieges[i].n)).join(' et ')} gagne${g.length>1?'nt':''}&nbsp;!</h1></div>${P.net?(N.hote?'<button class="btn" data-a="depart">Rejouer avec la même table</button>':`<p style="text-align:center">${P.sieges[0].k==='h'?esc(P.sieges[0].n)+" peut relancer une partie : elle s'ouvrira ici toute seule.":'La personne qui a créé la table est partie.'}</p>`)+'<button class="btn alt" data-a="sors">Quitter la table</button>':'<button class="btn" data-a="lance">Rejouer</button><button class="btn alt" data-a="maison">Changer les joueurs</button>'}<section class="pan">${jeu.bilan(P.S)}</section><a class="lk" href="../">Tous les jeux</a></main>`}
/* réseau */
const lien=c=>location.origin+location.pathname+'#'+c,voulu=()=>(location.hash.slice(1).toUpperCase().match(/^[A-Z]{5}$/)||[''])[0],frais=t=>Date.now()-t<3*3600e3;
const base=async()=>{if(db)return db;etatDb='';try{db=await W.start();etatDb='ok'}catch(e){etatDb='non'}if(N&&!P)dessine();return db};
const souci=e=>pop(`<h2>Connexion perdue</h2><p>Vérifie ta connexion. Ton dernier coup partira tout seul dès que ça revient.</p>${ferme}`);
async function ecrit(ref,x){for(let k=0;;k++)try{return await ref.set(plain(x))}catch(e){if(k>3)throw e;await dort(600*(k+1))}}
const attente={};function envoie(k){const n=N;attente[k]=(attente[k]||Promise.resolve()).then(()=>ecrit(db.doc(`salles/${n.id}/a/${k}`),{l:n.L[k]})).catch(souci);return attente[k]}
const departs=()=>[...Object.entries(N.L).filter(([k])=>k.startsWith(P.graine+'-')).flatMap(([k,l])=>l.filter(c=>c.at!==undefined).map(c=>({s:+k.split('-')[1],at:c.at}))),...(N.salle.rb||[])];
const tablee=()=>{const h=[{n:nom,k:'h',dev},...N.J.filter(j=>j.dev!==dev)].slice(0,jeu.max);return[...h,...N.robots.map((b,i)=>({n:b.n,k:b.k,b:i}))].slice(0,jeu.max)};
let ew=null;function salle(x){const n=N;if(x)Object.assign(n.salle,x);if(n.salle.etat==='attente'){n.salle.sieges=tablee();n.salle.opt=cfg.opt}n.sale=true;return ew=ew||(async()=>{try{while(n.sale){n.sale=false;await ecrit(db.doc('salles/'+n.id),n.salle)}}catch(e){souci(e);throw e}finally{ew=null}})()}
function assis(id,hote){(N&&N.off||[]).forEach(f=>f());const n=N={id,hote,off:[],J:[],robots:[],L:{},salle:null,sieges:[]};ecrire(K+'-net',id);
  n.off.push(db.collection(`salles/${id}/a`).onSnapshot(s=>{if(N!==n)return;let tard=false;s.docs.forEach(x=>{const l=x.data().l||[],o=n.L[x.id]||[];if(l.length>o.length){if(P&&x.id.startsWith(P.graine+'-')&&l.slice(o.length).some(c=>c.at!==undefined&&c.at<P.i))tard=true;n.L[x.id]=plain(l)}});if(P){if(tard)rejoue();avance()}}));
  n.off.push(db.doc('salles/'+id).onSnapshot(s=>{if(N!==n)return;const d=s.data();if(!d){if(!hote){quitte();pop('<h2>Table fermée</h2><p>Cette table n\'existe plus.</p>'+ferme)}return}
    if(!n.salle||!hote)n.salle=plain(d);n.sieges=n.salle.sieges;
    if(d.etat==='jeu'&&(!P||P.graine!==d.graine))ouvreNet(plain(d));else if(d.etat==='jeu'&&P){n.salle.rb=plain(d.rb||[]);if(n.salle.rb.some(r=>r.at<P.i&&P.sieges[r.s].k==='h'))rejoue();avance()}else if(!P)dessine()}));
  if(hote)n.off.push(db.collection(`salles/${id}/j`).onSnapshot(s=>{if(N!==n)return;const J=s.docs.map(x=>({n:String(x.data().n||'Invité').slice(0,14),k:'h',dev:x.id,t:x.data().t})).sort((a,b)=>a.t-b.t);if(JSON.stringify(J)===JSON.stringify(n.J))return;n.J=J;if(n.salle&&n.salle.etat==='attente'){salle().catch(()=>{});if(!P)dessine()}}))}
function ouvreNet(d){const s=d.sieges.findIndex(p=>p.dev===dev);if(s<0){N.refus=true;if(!P)dessine();return}N.refus=false;if(dlg.open)dlg.close();rideau=false;const reprise=!P&&(Object.keys(N.L).some(k=>k.startsWith(d.graine+'-')));cree(d.sieges,d.graine,d.opt||{},{net:true,moi:s,vite:reprise});dessine();avance()}
function rejoue(){const p=P;cree(p.sieges0,p.graine,p.opt,{net:true,moi:p.moi,vite:true,ep:p.ep+1})}
function quitte(){const n=N;if(n){n.off.forEach(f=>f());if(n.id)W.close(n.id)}N=null;P=null;rideau=false;ecrire(K+'-net',null);if(dlg.open)dlg.close();dessine()}
function reseau(){if(etatDb!=='ok')return `<main><div class="hero"><h1>Jouer en réseau</h1><p role="status">${etatDb?'La connexion ne marche pas. Vérifie ton réseau, puis réessaie.':'Connexion en cours.'}</p></div><button class="btn alt" data-a="sors">Retour</button></main>`;
  if(!N.id)return `<main><div class="hero"><h1>Jouer en réseau</h1><p>Chacun joue sur son téléphone, sans compte.</p></div><section class="pan"><label for="nom"><h2>Ton prénom</h2></label><input id="nom" maxlength="14" autocomplete="given-name" value="${esc(nom)}" placeholder="Ex. : Camille"></section>
<section class="pan"><label for="code"><h2>Rejoindre une table</h2></label><p class="soft">Le code à 5 lettres de la personne qui l'a créée.</p><div class="tb"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(N.code||'')}" placeholder="ABCDE" style="text-transform:uppercase;letter-spacing:.2em"><button class="btn" data-a="entre" ${N.cherche?'disabled':''}>${N.cherche?'Recherche':'Rejoindre'}</button></div></section>
<section class="pan"><h2>Créer une table</h2><p class="soft">Tu auras un code et un lien à envoyer.</p><button class="btn ${N.code?'alt':''}" data-a="cree">Créer ma table</button></section><button class="btn alt" data-a="sors">Retour</button></main>`;
  const L=N.hote?tablee():N.sieges;return `<main><div class="hero"><h1>${N.hote?'Ta table':`Table de ${esc(L[0]?L[0].n:'')}`}</h1><p role="status">${N.refus?'La partie a commencé sans toi, ou la table est complète.':N.hote?(L.length<jeu.min?`Il faut au moins ${jeu.min} joueurs.`:'Lance quand tout le monde est là.'):"C'est bon, tu es à la table. En attente du lancement."}</p></div>
${N.hote?`<section class="pan" style="text-align:center"><h2>Code de la table</h2><p class="code">${N.id}</p><div id="qr" role="img" aria-label="QR code pour rejoindre la table"></div><p class="soft">Les autres scannent, ouvrent ton lien ou tapent le code.</p><button class="btn" data-a="part">Envoyer le lien</button></section>`:''}
<section class="pan"><h2>À la table</h2>${L.map(p=>p.k==='h'?`<b>${esc(p.n)}${p.dev===dev?' (toi)':''}</b>`:`<div class="seat"><b>${esc(p.n)}</b>${N.hote?`<select data-b="${p.b}" id="bt${p.b}" aria-label="Niveau de ${esc(p.n)}">${niveaux.map(([v,l])=>opt(v,l,p.k)).join('')}</select><button class="x" data-a="moinsbot" data-v="${p.b}" aria-label="Retirer ${esc(p.n)}">×</button>`:'<span></span>'}</div>`).join('')}${N.hote&&L.length<jeu.max?'<button class="btn alt" data-a="plusbot">Ajouter un ordinateur</button>':''}</section>
${N.hote?`${jeu.options.length?`<section class="pan">${cases()}</section>`:''}<button class="btn" data-a="depart" ${L.length<jeu.min?'disabled':''}>Lancer la partie</button>`:''}<button class="btn alt" data-a="sors">Quitter la table</button></main>`}
const sansNom=()=>{nom=nom.trim();if(nom)return false;pop('<h2>Il manque ton prénom</h2><p>Écris-le en haut de la page, pour que les autres te reconnaissent.</p>'+ferme);return true};
async function retour(){const v=voulu(),id=lire(K+'-net');if(v&&v!==id){A.reseau();N.code=v;dessine();return}if(!id||!await base()||N||P)return;try{const x=(await db.doc('salles/'+id).get()).data();if(N||P)return;if(!x||!frais(x.t)||!(x.sieges||[]).some(p=>p.dev===dev)){W.close(id);ecrire(K+'-net',null);return}assis(id,x.hote===dev);if(N.hote){N.salle=plain(x);N.robots=x.sieges.filter(p=>p.k!=='h').map(p=>({n:p.n,k:p.k}))}dessine()}catch(e){}}
const libre=L=>jeu.robots.find(n=>!L.includes(n))||'Ordi';
Object.assign(A,{
 shut(){dlg.close()},halte(){halte=!halte;dessine()},suite(){if(passe)passe()},regles(){pop(jeu.regles+ferme)},ouvre(){rideau=false;dessine();avance()},
 ajoute(){cfg.sieges.push({n:libre(cfg.sieges.map(s=>s.n)),k:'2'});dessine()},retire(v){cfg.sieges.splice(v,1);dessine()},
 lance(){if(!cfg.sieges.some(s=>s.k==='h')){pop('<h2>Il manque un humain</h2><p>Mets au moins un joueur sur « Humain ».</p>'+ferme);return}cree(cfg.sieges.map((s,i)=>({n:s.n.trim()||'Joueur '+(i+1),k:s.k})),1+Math.floor(Math.random()*2e9),{...cfg.opt});P.vue=humains()[0];rideau=!!jeu.secret&&humains().length>1;dessine();avance()},
 reprend(){const s=lire(K+'-partie');if(!s)return;cree(s.sieges,s.graine,s.opt||{},{actes:s.actes||[],vite:true});P.vue=humains()[0];avance()},
 menu(){const a=P&&!jeu.fini(P.S)?jeu.acteur(P.S):-1;pop(`<h2>Menu</h2>${jeu.rythme?rythmes():''}<button class="btn" data-a="regles">Règles</button><button class="btn" data-a="scores">Scores</button><button class="btn alt" data-a="son">${cfg.son?'Couper les bruits':'Remettre les bruits'}</button>${P.net&&N.hote&&a>=0&&a!==P.moi&&P.sieges[a].k==='h'?`<button class="btn alt" data-a="remplace" data-v="${a}">Remplacer ${esc(P.sieges[a].n)} par l'ordinateur</button>`:''}<button class="btn alt" data-a="quitter">Quitter la partie</button>${ferme}`)},
 scores(){pop(jeu.bilan(P.S)+ferme)},son(){cfg.son=!cfg.son;sauve();A.menu()},
 quitter(){pop(`<h2>Quitter la partie ?</h2><p>${P.net?"L'ordinateur jouera à ta place.":'Tu pourras la reprendre depuis cet appareil.'}</p><button class="btn" data-a="${P.net?'sors':'maison'}">Quitter</button><button class="btn alt" data-a="shut">Continuer à jouer</button>`)},
 maison(){sauve();P=null;rid++;rideau=false;if(dlg.open)dlg.close();dessine()},
 reseau(){N={id:'',off:[]};dessine();base()},
 cree(){if(sansNom())return;const id=W.code();assis(id,true);N.salle={etat:'attente',jeu:jeu.id,hote:dev,graine:0,sieges:[],rb:[],t:Date.now()};dessine();salle().then(()=>W.clean(id)).catch(()=>{})},
 async entre(){N.code=($('code').value||'').trim().toUpperCase();if(!/^[A-Z]{5}$/.test(N.code)){pop('<h2>Code incomplet</h2><p>Il faut les 5 lettres du code.</p>'+ferme);return}if(sansNom())return;const n=N,c=n.code,non=(t,m)=>{n.cherche=false;W.close(c);dessine();pop(`<h2>${t}</h2><p>${m}</p>${ferme}`)};n.cherche=true;dessine();
  try{const x=(await db.doc('salles/'+c).get()).data();if(N!==n)return;if(!x||!frais(x.t))return non('Table introuvable',`Aucune table avec le code ${c}. Vérifie les lettres auprès de la personne qui l'a créée.`);if(x.jeu!==jeu.id)return non('Autre jeu',"Ce code est celui d'un autre jeu. Ouvre le lien reçu, ou choisis le bon jeu dans la liste.");
   const deja=(x.sieges||[]).some(p=>p.dev===dev);if(x.etat==='jeu'&&!deja)return non('Partie déjà lancée','Demande un nouveau code pour la prochaine partie.');
   history.replaceState(null,'',location.pathname);if(x.etat==='attente'&&x.hote!==dev)await ecrit(db.doc(`salles/${c}/j/${dev}`),{n:nom,t:Date.now()});if(N!==n)return;assis(c,x.hote===dev);if(N.hote)N.salle=plain(x);N.sieges=x.sieges;dessine()}catch(e){if(N===n){n.cherche=false;dessine()}souci(e)}},
 async part(){const url=lien(N.id),t=`Rejoins ma partie de « ${jeu.nom} », code ${N.id} :`;try{if(navigator.share){await navigator.share({title:jeu.nom,text:t,url});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);pop('<h2>Lien copié</h2><p>Colle-le dans un message.</p>'+ferme)}catch(e){pop(`<h2>Lien de la table</h2><p style="overflow-wrap:anywhere;user-select:text">${esc(url)}</p>${ferme}`)}},
 plusbot(){N.robots.push({n:libre(N.robots.map(b=>b.n)),k:'2'});salle().catch(()=>{});dessine()},moinsbot(v){N.robots.splice(v,1);salle().catch(()=>{});dessine()},
 depart(){const s=P?P.sieges0.filter((p,i)=>p.k!=='h'||P.sieges[i].k==='h'):tablee();if(s.length<jeu.min){pop('<h2>Pas assez de joueurs</h2><p>Quitte la table, puis crée-en une nouvelle.</p>'+ferme);return}salle({etat:'jeu',sieges:s.map(p=>({n:p.n,k:p.k,dev:p.dev||''})),graine:1+Math.floor(Math.random()*2e9),opt:{...cfg.opt},rb:[],t:Date.now()}).catch(()=>{})},
 remplace(v){dlg.close();if(jeu.acteur(P.S)!==v)return;salle({rb:[...(N.salle.rb||[]),{s:v,at:P.i}]}).catch(()=>{});avance()},
 async sors(){if(dlg.open)dlg.close();const n=N;if(P&&!jeu.fini(P.S)){const k=P.graine+'-'+P.moi;(n.L[k]=n.L[k]||[]).push({at:P.i});await Promise.race([envoie(k),dort(2500)])}else if(n&&n.id&&!P){const d=n.hote?db.doc('salles/'+n.id):db.doc(`salles/${n.id}/j/${dev}`);Promise.resolve(d.delete()).catch(()=>{})}quitte()}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(D&&D.bouge&&stage.contains(b)&&b.parentNode.id==='lab'){D.bouge=false;return}const a=b.dataset.a,v=b.dataset.v;if(a.startsWith('j:'))dire({a:a.slice(2),v:v===undefined||v===''||v==='undefined'?null:isNaN(v)?v:+v});else if(jeu.locales&&jeu.locales[a])jeu.locales[a](v,dessine,h=>pop(h+ferme),P&&P.S,P?moi():-1);else A[a](+v)});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(t.id==='nom')nom=t.value;else if(t.id==='code'){if(N)N.code=t.value.toUpperCase();return}else if(d.n)cfg.sieges[d.n].n=t.value;else if(d.k)cfg.sieges[d.k].k=t.value;else if(d.b){N.robots[d.b].k=t.value;salle().catch(()=>{});return}else if(d.o){cfg.opt[d.o]=t.checked;if(N&&N.hote)salle().catch(()=>{})}else if(t.id==='ry')cfg.rythme=t.value;else if(t.id==='son')cfg.son=t.checked;else return;ecrire(K+'-cfg',cfg);ecrire('jeux-nom',nom)});
addEventListener('hashchange',()=>{if(!P&&voulu()&&!(N&&N.id)){A.reseau();N.code=voulu();dessine()}});
if(D)jeu.materiel(D);dessine();retour();
if(self.TEST_JEUX)self.__s={get P(){return P},get N(){return N},cfg,jeu,D};
return{dessine,pop}};
