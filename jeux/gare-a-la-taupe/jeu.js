/* Gare à la taupe : des mineurs creusent vers l'or, une ou plusieurs taupes cachées les en empêchent.
   Plateau : colonnes x de -3 à 3, rangées y de 0 (départ) à 8 (les trois trésors en x = -2, 0 et 2). N = vers les trésors. */
const OUT={P:'pioche',L:'lampe',C:'chariot'},DIR={N:[0,1],E:[1,0],S:[0,-1],W:[-1,0]},OPP={N:'S',S:'N',E:'W',W:'E'};
const DEF={X:['NESW',0],Tn:['NSE',0],Te:['EWN',0],V:['NS',0],H:['EW',0],Ce:['NE',0],Cw:['NW',0],bX:['NESW',1],bTn:['NSE',1],bTe:['EWN',1],bV:['NS',1],bH:['EW',1],bCe:['NE',1],bCw:['NW',1],bN:['N',1],bE:['E',1]};
const NB={X:5,Tn:5,Te:5,V:3,H:4,Ce:5,Cw:4,bX:1,bTn:1,bTe:1,bV:1,bH:1,bCe:1,bCw:1,bN:1,bE:1};
const PAQUET=[];for(const k in NB)for(let i=0;i<NB[k];i++)PAQUET.push('t:'+k+'#'+i);for(const o of'PLC')for(let i=0;i<3;i++)PAQUET.push('b:'+o+'#'+i);for(const o of'PLC')for(let i=0;i<2;i++)PAQUET.push('r:'+o+'#'+i);for(const o of['PL','LC','PC'])PAQUET.push('r:'+o+'#0');for(let i=0;i<3;i++)PAQUET.push('e:#'+i);for(let i=0;i<6;i++)PAQUET.push('c:#'+i);
const ge=c=>c[0],va=c=>c.slice(2,c.indexOf('#')),kl=(x,y)=>x+','+y,xy=k=>k.split(',').map(Number),BUTS=[[-2,8],[0,8],[2,8]];
const mel=(l,h)=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(h()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const nomDe=(S,s)=>S.sieges[s].n,esc2=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const sens=(o,r)=>r?[...o].map(d=>OPP[d]).join(''):o;
// case du plateau : {c, o:ouvertures, x:bouchée}
const carte=(c,r)=>{const[o,x]=DEF[va(c)];return{c,r:r?1:0,o:sens(o,r),x}};
const dansPlateau=(x,y)=>x>=-3&&x<=3&&y>=0&&y<=8;
// cases atteintes depuis le départ et trous où l'on peut continuer
function reseauT(S,p=S.p){const vu=new Set(['0,0']),f=['0,0'],trous=new Set(),portes={};while(f.length){const k=f.pop(),t=p[k],[x,y]=xy(k);if(t.x)continue;for(const d of t.o){const X=x+DIR[d][0],Y=y+DIR[d][1],q=kl(X,Y),v=p[q];if(!dansPlateau(X,Y))continue;const b=BUTS.findIndex(z=>z[0]===X&&z[1]===Y);if(b>=0&&!S.b[b].vu){portes[b]=1;continue}if(!v){trous.add(q);continue}if(v.o.includes(OPP[d])&&!vu.has(q)){vu.add(q);f.push(q)}}}return{vu,trous,portes}}
function permis(S,c,r,x,y,R){const k=kl(x,y);if(!dansPlateau(x,y)||S.p[k]||BUTS.some(b=>b[0]===x&&b[1]===y))return false;if(!(R||reseauT(S)).trous.has(k))return false;const t=carte(c,r);let relie=false;
  for(const d in DIR){const v=S.p[kl(x+DIR[d][0],y+DIR[d][1])];if(!v)continue;const a=t.o.includes(d),b=v.o.includes(OPP[d]);if(a!==b)return false}
  const vu=(R||reseauT(S)).vu;for(const d of t.o){const q=kl(x+DIR[d][0],y+DIR[d][1]);if(vu.has(q)&&!S.p[q].x&&S.p[q].o.includes(OPP[d]))relie=true}return relie}
const poses=(S,c)=>{const R=reseauT(S),l=[];for(const k of R.trous){const[x,y]=xy(k);for(const r of[0,1])if(permis(S,c,r,x,y,R))l.push([x,y,r])}return l};
// nombre de cartes encore nécessaires pour toucher un des trésors visés
function reste(S,p,buts){const R=reseauT(S,p),f=[...R.trous].map(k=>[k,1]),vu=new Set(R.trous);if(buts.some(b=>R.portes[b]))return 0;while(f.length){const[k,n]=f.shift(),[x,y]=xy(k);for(const d in DIR){const X=x+DIR[d][0],Y=y+DIR[d][1],q=kl(X,Y);if(buts.some(b=>BUTS[b][0]===X&&BUTS[b][1]===Y))return n;if(!dansPlateau(X,Y)||p[q]||vu.has(q)||BUTS.some(b=>b[0]===X&&b[1]===Y))continue;vu.add(q);f.push([q,n+1])}}return 40}
const caches=S=>[0,1,2].filter(b=>!S.b[b].vu);
const TAUPES={3:[1,3],4:[1,4],5:[2,4],6:[2,5],7:[3,5]};
function manche(S,h){S.manche++;const n=S.J.length,[t,m]=TAUPES[n],roles=mel([...Array(t).fill('T'),...Array(m).fill('M')],h),q=n<6?6:5;S.pioche=mel(PAQUET,h);S.J.forEach((j,i)=>Object.assign(j,{role:roles[i],main:S.pioche.splice(-q),casse:[],sait:{},doute:0,g:0}));
  const o=Math.floor(h()*3);S.b=[0,1,2].map(i=>({or:i===o,vu:false}));S.p={'0,0':{c:'depart',r:0,o:'NESW',x:0}};S.ph='tour';S.jete=0;S.der=null;S.hj=[];S.par={};S.gagnant=null;S.msg=`Manche ${S.manche} sur 3. Les rôles sont distribués.`}
function suivant(S){const n=S.J.length;for(let i=1;i<=n;i++){const s=(S.act+i)%n;if(S.J[s].main.length){S.act=s;return}}S.ph='bilan';S.gagnant='T';S.msg="Plus de cartes, et l'or n'est pas atteint."}
function pepites(S,h){const n=S.J.length;if(S.gagnant==='M'){const L=mel([...Array(16).fill(1),...Array(8).fill(2),...Array(4).fill(3)],h).slice(0,n).sort((a,b)=>b-a),o=[];for(let i=0;i<n;i++){const s=(S.act-i+n)%n;if(S.J[s].role==='M')o.push(s)}L.forEach((v,i)=>S.J[o[i%o.length]].g+=v)}else{const t=S.J.filter(j=>j.role==='T'),v=t.length===1?4:3;t.forEach(j=>j.g+=v)}S.J.forEach(j=>j.tot+=j.g);S.hist.push(S.J.map(j=>j.g))}
const cassables=(S,c,s)=>S.J.map((j,i)=>i!==s&&!j.casse.includes(va(c))?i:-1).filter(i=>i>=0);
const reparables=(S,c)=>S.J.flatMap((j,i)=>j.casse.filter(o=>va(c).includes(o)).map(o=>[i,o]));
const tombables=S=>Object.keys(S.p).filter(k=>k!=='0,0'&&!S.p[k].but);
const LIBC=c=>ge(c)==='t'?'galerie':ge(c)==='b'?`Casse : ${OUT[va(c)]}`:ge(c)==='r'?`Répare : ${[...va(c)].map(o=>OUT[o]).join(' ou ')}`:ge(c)==='e'?'Éboulement':'Plan';
let sel=null,rot=0,avis={};
const TEINTE=['#ffcf4a','#ff8a5c','#6fd3ff','#8fe07a','#ff9fd0','#c3a6ff','#f4f0e6'],court=n=>n.replace(/^Ordi /,''),nm=(S,s,t)=>`<span class="nom" style="--c:${TEINTE[s]}">${esc2(t||nomDe(S,s))}</span>`,AV={T:'taupe ?',M:'sûr'};
// remplace les noms par des étiquettes à la couleur du joueur
const colore=(S,m)=>{let h=esc2(m);[...S.sieges.keys()].sort((a,b)=>nomDe(S,b).length-nomDe(S,a).length).forEach(i=>{h=h.split(esc2(nomDe(S,i))).join('\u0001'+i+'\u0002')});return h.replace(/\u0001(\d+)\u0002/g,(_,i)=>nm(S,+i))};
const ICO={P:'<path d="M3 8q9-7 18 0-9-3-18 0Z"/><path d="M12 6v15" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',L:'<path d="M8 3h8v3H8zM7 8h10v9H7zM8 19h8v3H8z"/>',C:'<path d="M3 6h18l-3 9H6z"/><circle cx="8" cy="19" r="2.500"/><circle cx="16" cy="19" r="2.500"/>'};
const ico=o=>`<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" style="vertical-align:-3px;color:#ff8b8b" role="img" aria-label="${OUT[o]} cassée">${ICO[o]}<path d="M3 21 21 3" stroke="#ff4a4a" stroke-width="3"/></svg>`;
const jeu={id:'taupe',nom:'Gare à la taupe',slogan:"Creusez ensemble jusqu'à l'or. Mais une taupe se cache parmi vous.",min:3,max:7,defaut:5,secret:true,robots:['Ordi Léo','Ordi Mia','Ordi Zoé','Ordi Tom','Ordi Eva','Ordi Max'],options:[],rythme:true,boutons:'<button class="btn" data-a="enquete">Enquête</button>',
 init(sieges,h){const S={sieges,J:sieges.map(()=>({tot:0})),manche:0,act:0,hist:[],fin:null};manche(S,h);return S},
 acteur:S=>S.ph==='tour'?S.act:-1,
 pas(S,h){S.der=null;if(S.ph==='bilan'){pepites(S,h);S.ph='compte';S.msg=(S.gagnant==='M'?'Les mineurs gagnent la manche. ':'Les taupes gagnent la manche. ')+'Pépites : '+S.J.map((j,i)=>`${nomDe(S,i)} +${j.g}`).join(', ')+'.'}
  else if(S.manche>=3){const m=Math.max(...S.J.map(j=>j.tot));S.fin=S.J.map((j,i)=>j.tot===m?i:-1).filter(i=>i>=0);S.ph='fin'}else{S.act=S.manche%S.J.length;manche(S,h)}},
 jouer(S,a,h){if(S.ph!=='tour')return false;const s=S.act,j=S.J[s],[c,...z]=String(a.v).split('|'),i=j.main.indexOf(c),q=nomDe(S,s);if(i<0)return false;const g=ge(c);let but=false;S.der={s,c,a:a.a};
  if(a.a==='jette'){S.jete++;S.msg=`${q} jette une carte.`;j.doute+=.3}
  else if(a.a==='pose'){const[x,y,r]=z.map(Number);if(g!=='t'||j.casse.length||!permis(S,c,r,x,y))return false;const av=reste(S,S.p,caches(S));S.p[kl(x,y)]=carte(c,r);S.der.k=kl(x,y);S.par[S.der.k]=s;S.msg=`${q} pose une galerie${S.p[S.der.k].x?' bouchée':''}.`;
    for(;;){const R=reseauT(S),b=caches(S).find(b=>R.portes[b]);if(b===undefined)break;const B=S.b[b];B.vu=true;const[X,Y]=BUTS[b];if(B.or){S.p[kl(X,Y)]={c:'but'+b,but:1,r:0,o:'NESW',x:0};but=true;S.msg=`${q} atteint l'or !`;break}
      const sud=S.p[kl(X,Y-1)],o=['SE','SW','ES'].slice(0,2),ok=o.find(o=>[...o].every(d=>{const v=S.p[kl(X+DIR[d][0],Y+DIR[d][1])];return !v||v.o.includes(OPP[d])}))||(b===2?'SW':'SE');S.p[kl(X,Y)]={c:'but'+b,but:1,r:0,o:ok,x:0};S.msg=`${q} atteint un trésor : ce n'est que du caillou.`}
    if(!but){const ap=reste(S,S.p,caches(S));S.msg=S.msg.replace('une galerie.',ap<av?'une galerie qui avance vers les trésors.':ap>av?'une galerie qui rallonge le chemin.':"une galerie qui n'avance pas.");j.doute+=S.p[S.der.k].x?2.2:ap<av?-1:ap>av?1.2:.2}}
  else if(a.a==='casse'){const v=+z[0];if(g!=='b'||!cassables(S,c,s).includes(v))return false;S.J[v].casse.push(va(c));S.der.v=v;S.msg=`${q} casse ${va(c)==='C'?'le chariot':'la '+OUT[va(c)]} de ${nomDe(S,v)}.`;j.doute+=S.J[v].doute>=1.5?-.7:1.1}
  else if(a.a==='repare'){const v=+z[0],o=z[1];if(g!=='r'||!reparables(S,c).some(e=>e[0]===v&&e[1]===o))return false;const J=S.J[v];J.casse=J.casse.filter(e=>e!==o);S.der.v=v;S.msg=`${q} répare ${o==='C'?'le chariot':'la '+OUT[o]} de ${v===s?'son équipement':nomDe(S,v)}.`.replace('de son équipement','de son propre équipement');if(v!==s)j.doute+=J.doute<1?-.6:.8}
  else if(a.a==='boum'){if(g!=='e'||!tombables(S).includes(z[0]))return false;const av=reste(S,S.p,caches(S));delete S.p[z[0]];S.der.k=z[0];S.msg=`${q} provoque un éboulement.`;const ap=reste(S,S.p,caches(S));j.doute+=ap>av?2:ap<av?-1.500:.5}
  else if(a.a==='plan'){const b=+z[0];if(g!=='c'||!caches(S).includes(b))return false;j.sait[b]=S.b[b].or?1:-1;S.der.b=b;S.msg=`${q} regarde le trésor ${['de gauche','du milieu','de droite'][b]}.`}
  else return false;
  S.hj.push({s,t:S.msg.replace(q+' ','').replace(/^./,x=>x.toUpperCase()),x:a.a==='pose'&&S.p[S.der.k]&&S.p[S.der.k].x?1:0});
  j.main.splice(i,1);if(S.pioche.length)j.main.push(S.pioche.pop());if(but){S.ph='bilan';S.gagnant='M'}else suivant(S);return true},
 robot(S,s,niv,h){const j=S.J[s],T=j.role==='T',M=j.main,de=g=>M.filter(c=>ge(c)===g),vise=(()=>{const c=caches(S),o=c.find(b=>j.sait[b]===1);if(o!==undefined)return[o];const r=c.filter(b=>j.sait[b]!==-1);return r.length===1?r:r.length?r:c})(),tous=caches(S),d0=reste(S,S.p,vise),L=[],add=(n,a,...z)=>L.push([n+h()*(niv==='1'?3:niv==='2'?1:.25),{a,v:z.join('|')}]);
  const autres=S.J.map((_,i)=>i).filter(i=>i!==s),sur=j.sait&&Object.values(j.sait).includes(1);
  if(!j.casse.length)for(const c of de('t'))for(const[x,y,r]of poses(S,c)){const k=kl(x,y);S.p[k]=carte(c,r);const d=reste(S,S.p,vise),bon=S.p[k].x;delete S.p[k];const g=d0-d;
    if(!T){if(!bon)add(g>0?6+g*2+(d<3?2:0):g===0?1.500:-6,'pose',c,x,y,r)}
    else if(bon)add(g<0?4+Math.min(6,-g*1.500)+(d0<=4?3:0):d0<=4?2.500:.8,'pose',c,x,y,r);else if(d===0)add(-9,'pose',c,x,y,r);else add(d0>5?(g>0?2.200:1.800):g<0?4-g:g===0?2:-3,'pose',c,x,y,r)}
  for(const c of de('b'))for(const v of cassables(S,c,s)){const V=S.J[v];if(!T){if(V.doute>=2)add(3+V.doute-V.casse.length*1.500,'casse',c,v)}else add((d0<=5?6:2.600)-V.doute*.8-V.casse.length*2.500,'casse',c,v)}
  for(const c of de('r'))for(const[v,o]of reparables(S,c)){if(v===s)add(j.casse.length===1?9:7,'repare',c,v,o);else if(!T)add(S.J[v].doute<1?4-S.J[v].casse.length*.5:-3,'repare',c,v,o);else add(S.J[v].doute>2?1.500:-2,'repare',c,v,o)}
  if(!sur)for(const c of de('c'))for(const b of tous)if(!j.sait[b])add(T?2.300:5,'plan',c,b);
  for(const c of de('e'))for(const k of tombables(S)){const t=S.p[k];delete S.p[k];const d=reste(S,S.p,vise);S.p[k]=t;if(!T){if(d<d0)add(4+(d0-d),'boum',c,k)}else if(d>d0)add(d0<=5?6+(d-d0):1,'boum',c,k)}
  for(const c of M){const g=ge(c),bou=g==='t'&&DEF[va(c)][1];let n=0;if(!T)n=bou?1.200:g==='t'?(j.casse.length?.6:.3):g==='c'?(sur?1.300:0):g==='b'?.7:.2;else n=bou||g==='b'||g==='e'?-.5:g==='t'?1.400:g==='c'?1.300:.9;add(n,'jette',c)}
  L.sort((a,b)=>b[0]-a[0]);return L[0][1]},
 fini:S=>S.ph==='fin',gagnants:S=>S.fin||[],
 pause:S=>S.ph==='compte'?9000:S.ph==='bilan'?3000:!S.der?2000:S.der.a==='jette'?2200:3300,
 titre:(S,m)=>m===undefined||m===null||m<0?`Manche ${S.manche}`:`${S.J[m].role==='T'?'Taupe':'Mineur'}, manche ${S.manche}`,
 locales:{enquete(v,re,pop,S,moi){const c='m'+S.manche;pop(`<h2>Carnet d'enquête</h2><p class="soft">Tout ce que chacun a fait pendant cette manche. Tes avis restent secrets.</p><div class="dos">${S.J.map((j,i)=>i).filter(i=>i!==moi).map(i=>{const L=S.hj.filter(e=>e.s===i),a=avis[c+i];return `<div><div>${nm(S,i)}${a?` <b>${AV[a]}</b>`:''}</div>${L.length?`<ol class="log">${L.map(e=>`<li>${colore(S,e.t)}</li>`).join('')}</ol>`:'<span class="soft">Rien pour le moment.</span>'}<div class="row"><button class="btn ${a==='T'?'':'alt'}" data-a="avis" data-v="T${i}">Taupe ?</button><button class="btn ${a==='M'?'':'alt'}" data-a="avis" data-v="M${i}">Sûr</button></div></div>`}).join('')}</div>`)},
  avis(v,re,pop,S,moi){const k='m'+S.manche+v.slice(1),y=document.getElementById('dlg').scrollTop;avis[k]=avis[k]===v[0]?null:v[0];re();jeu.locales.enquete('',re,pop,S,moi);document.getElementById('dlg').scrollTop=y},
  dossier(v,re,pop,S,moi){jeu.locales.enquete(v,re,pop,S,moi)},
  choisir(v,re){sel=sel===v?null:v;rot=0;re()},tourner(v,re){rot^=1;re()}},
 materiel(D){const{T,tex,std,mesh,rr,ex,fusion}=D,PI=Math.PI,w=324,h=270;let g0=11;const al=()=>(g0=(g0*16807)%2147483647)/2147483647,ent=(a,b)=>a+al()*(b-a);
  const M=(g,x=0,y=0,z=0,a=0,b=0,c=0)=>{g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(a,b,c)),new T.Vector3(1,1,1)));return g},B=(a,b,c)=>new T.BoxGeometry(a,b,c),Cy=(a,b,l,n=10)=>new T.CylinderGeometry(a,b,l,n);
  // un rocher taillé, posé sur la dalle (z = hauteur)
  const ROC=['#7b6a60','#8a786c','#6a5a52','#93826f','#5f514b'],roc=(x,y,q,z=.05,c)=>{const g=new T.IcosahedronGeometry(q,0);g.scale(ent(.9,1.2),ent(.85,1.1),ent(.75,1.05));return[M(g,x,y,z,ent(0,6),ent(0,6),ent(0,6)),c||ROC[Math.floor(al()*5)]]};
  const socle=c=>{const g=ex(rr(1.060,.860,.06),.05,.012,1);g.translate(0,0,-.05);return[g,c]};
  // galerie : sol de terre, rails, et parois de rochers là où c'est fermé
  const galerie=(o,b)=>{const L=[socle('#c79a5e')],rail=(x,y,a,b)=>L.push([M(B(a,b,.022),x,y,.052),'#59606e']),trav=(x,y,v)=>L.push([M(B(v?.25:.045,v?.045:.25,.018),x,y,.03),'#6b4424']);
    for(const d of o){const v=d==='N'||d==='S',s=d==='N'||d==='E'?1:-1,l=v?.43:.53,f=b?.24:0,m=s*(l+f)/2,q=l-f;for(const e of[-.075,.075])v?rail(e,m,.024,q):rail(m,e,q,.024);const n=v?(b?2:4):(b?3:5);for(let i=0;i<n;i++){const t=s*(l-.05-i*(l-f-.05)/n);v?trav(0,t,1):trav(t,0,0)}}
    for(const X of[-1,1])for(const Y of[-1,1]){L.push(roc(X*.4,Y*.31,.155,.06),roc(X*.26,Y*.335,.1),roc(X*.44,Y*.2,.095),roc(X*.31,Y*.235,.085,.04))}
    for(const d in DIR)if(!o.includes(d)){const[x,y]=DIR[d];if(x)L.push(roc(x*.43,0,.14,.06),roc(x*.3,.07,.12),roc(x*.3,-.09,.11),roc(x*.18,0,.085,.04));else L.push(roc(0,y*.33,.14,.06),roc(.13,y*.29,.11),roc(-.13,y*.3,.115),roc(0,y*.2,.09,.04))}
    if(b)L.push(roc(0,0,.16,.09,'#a08a78'),roc(.12,.07,.11,.07,'#8c7768'),roc(-.12,-.05,.12,.07,'#ab9683'),roc(.06,-.11,.1,.06,'#7b6a60'),roc(-.07,.12,.1,.06,'#97826f'),[M(B(.3,.05,.03),.02,-.02,.23,.2,.3,.7),'#6b4424']);
    return fusion(L)};
  // outils en volume, dans un carré d'environ 0,5
  const outil={P:()=>[[M(Cy(.028,.034,.5,8),0,-.03,.08),'#8a5a2c'],[M(new T.TorusGeometry(.27,.036,6,14,1.7),0,-.09,.09,0,0,.72),'#b9c1cd'],[M(B(.09,.08,.1),0,.175,.085),'#59606e']],
   L:()=>[[M(Cy(.13,.15,.05,12),0,-.2,.12),'#c98a2b'],[M(Cy(.1,.1,.26,12),0,-.05,.12),'#ffe9a0'],[M(Cy(.05,.14,.08,12),0,.12,.12),'#c98a2b'],[M(new T.TorusGeometry(.085,.016,6,14),0,.2,.12),'#7a5420'],...[0,1,2,3].map(i=>[M(Cy(.012,.012,.27,5),Math.cos(i*PI/2+.8)*.115,-.05,.12+Math.sin(i*PI/2+.8)*.115),'#7a5420'])],
   C:()=>[[M(B(.44,.2,.26),0,.03,.15),'#6f7785'],[M(B(.5,.04,.3),0,.14,.15),'#454b57'],...[-.13,.13].map(x=>[M(Cy(.075,.075,.05,12),x,-.12,.29,PI/2),'#33373f']),...[-.13,.13].map(x=>[M(Cy(.028,.028,.06,8),x,-.12,.3,PI/2),'#c98a2b']),...[[-.12,.17],[0,.2],[.12,.17]].map(([x,y])=>roc(x,y,.085,.16,'#ffb81f'))]};
  const bouge=(L,x,y,k,a=0)=>L.map(([g,c])=>{g.scale(k,k,k);g.rotateZ(a);g.translate(x,y,0);return[g,c]});
  const action=c=>{const g=ge(c),v=va(c),f={b:'#a62834',r:'#2d7a45',e:'#a35a1e',c:'#2a5f9e'}[g],L=[socle(f),[M(B(1.060,.045,.03),0,-.2,.01),'#e0b558']];
    if(g==='b'){L.push(...bouge(outil[v](),0,.11,.92,v==='P'?-.5:.16),[M(B(.055,.62,.05),.02,.11,.33,0,0,.85),'#ff5a4a'],[M(B(.055,.62,.05),.02,.11,.33,0,0,-.85),'#ff5a4a'])}
    else if(g==='r')[...v].forEach((o,i)=>L.push(...bouge(outil[o](),v.length===1?0:(i?.25:-.25),.11,v.length===1?.95:.8,o==='P'?-.5:0)));
    else if(g==='e')for(const[x,y,q]of[[-.26,.04,.15],[.02,.02,.17],[.28,.05,.14],[-.12,.2,.14],[.14,.22,.13],[0,.12,.15]])L.push(roc(x,y,q,x===0?.24:.1));
    else L.push([M(B(.66,.4,.02),0,.11,.03,0,0,.04),'#f0dcae'],[M(Cy(.035,.035,.42,8),-.33,.1,.05,0,0,.04),'#d9bd84'],[M(Cy(.035,.035,.42,8),.33,.12,.05,0,0,.04),'#d9bd84'],...[[-.2,0],[-.08,.08],[.04,.05]].map(([x,y])=>[M(B(.07,.022,.015),x,y+.04,.045,0,0,.5),'#8a4a2c']),[M(B(.13,.03,.02),.18,.17,.05,0,0,.8),'#c22f3a'],[M(B(.13,.03,.02),.18,.17,.05,0,0,-.8),'#c22f3a']);
    return fusion(L)};
  const mot=(t,p=48)=>{const x=tex(w,64,(x)=>{x.fillStyle='#fff6e2';x.textAlign='center';x.textBaseline='middle';x.font=p+'px "Lilita One",Nunito,sans-serif';x.fillText(t,w/2,34)});D.textes.push(x);return new T.MeshBasicMaterial({map:x,transparent:true,depthWrite:false})};
  const bande=new T.PlaneGeometry(1,.2),mots={b:mot('CASSE'),r:mot('RÉPARE'),e:mot('ÉBOULEMENT',42),c:mot('PLAN')},G={};
  const dosG=(()=>{const g=ex(rr(1.030,.830,.06),.012,.006,1);g.translate(0,0,-.075);return[g,'#4a2f63']})();
  for(const c of PAQUET){const k=c.split('#')[0],t=ge(c)==='t';G[k]=G[k]||(t?galerie(...DEF[va(c)]):action(c));const g=new T.Group();g.add(mesh(G[k],D.mv,true));if(!t){const m=new T.Mesh(bande,mots[ge(c)]);m.position.set(0,-.315,.02);g.add(m)}D.objet(c,g)}
  {const g=new T.Group();g.add(mesh(fusion([galerieDepart()].flat()),D.mv,true));D.objet('depart',g);function galerieDepart(){const L=[[galerie('NESW',0),null]];return[...[-.11,.11].map(x=>[M(B(.035,.6,.035),x,0,.2,.25),'#7a4a22']),...[0,1,2,3,4].map(i=>[M(B(.24,.035,.03),0,-.24+i*.12,.26-i*.03),'#a06a35'])]}const s=mesh(galerie('NESW',0),D.mv,true);g.add(s)}
  // trésors : coffre fermé, puis galerie
  const cof=fusion([socle('#8a7a5c'),[M(B(.62,.4,.26),0,-.02,.15),'#7a4522'],[M(Cy(.2,.2,.62,14),0,-.02,.28,0,0,PI/2),'#8f5529'],...[-.2,.2].map(x=>[M(B(.06,.42,.3),x,-.02,.16),'#e0b558']),...[-.2,.2].map(x=>[M(Cy(.212,.212,.06,14),x,-.02,.28,0,0,PI/2),'#e0b558']),[M(B(.12,.05,.13),0,-.235,.24),'#ffcf4a'],[M(B(.03,.02,.05),0,-.265,.235),'#3a2413']]);
  for(let i=0;i<3;i++){const g=new T.Group();g.c=mesh(cof,D.mv,true);g.v={or:mesh(galerie('NESW',0),D.mv,true),SE:mesh(galerie('SE',0),D.mv,true),SW:mesh(galerie('SW',0),D.mv,true)};g.add(g.c,...Object.values(g.v));D.objet('but'+i,g)}
  const or=new T.Group(),mo=new T.MeshPhysicalMaterial({color:D.C('#ffb81f'),metalness:.8,roughness:.22,clearcoat:.6,envMapIntensity:1.500,flatShading:true});[[0,0,.19],[.2,.06,.14],[-.18,.08,.15],[.06,-.18,.13],[-.1,.2,.12],[.03,.03,.14]].forEach(([a,b,q],i)=>{const m=mesh(new T.IcosahedronGeometry(q,0),mo,true);m.position.set(a,i===5?.32:q*.9,b);m.rotation.set(i,i*2,0);or.add(m)});D.objet('or',or);
  // mineurs-taupes, un casque de couleur par joueur
  const S=(q,x,y,z,a=1,b=1,c=1)=>{const g=new T.SphereGeometry(q,24,18);g.scale(a,b,c);return M(g,x,y,z)};
  const taupe=(c,m)=>{const L=[[S(.36,0,.34,0,1,1.080,.92),'#4a4258'],[S(.23,0,.27,.2,1.050,.85,.8),'#b9a9c6'],[S(.075,0,.35,.385,1.250,.9,.9),'#ff8fb1'],[M(B(.05,.075,.03),-.032,.185,.375),'#fffaf0'],[M(B(.05,.075,.03),.032,.185,.375),'#fffaf0'],[S(.055,-.13,.445,.285),'#17121f'],[S(.055,.13,.445,.285),'#17121f'],[S(.018,-.115,.465,.335),'#ffffff'],[S(.018,.145,.465,.335),'#ffffff'],[S(.12,-.33,.2,.14,.8,.6,1),'#e8b7c4'],[S(.12,.33,.2,.14,.8,.6,1),'#e8b7c4'],[S(.13,-.15,.03,.14,1,.5,1.300),'#e8b7c4'],[S(.13,.15,.03,.14,1,.5,1.300),'#e8b7c4']];
    const k=new T.SphereGeometry(.325,28,14,0,PI*2,0,PI/2);L.push([M(k,0,.555,-.03,-.12),c],[M(Cy(.39,.41,.04,32),0,.56,.02,-.12),c],[M(Cy(.075,.075,.08,12),0,.71,.27,1.150),'#6a5420'],[M(Cy(.06,.06,.085,12),0,.712,.276,1.150),'#fff7c9']);if(m)for(const e of[-1,1])L.push([M(B(.13,.03,.03),e*.13,.515,.335,0,0,e*.45),'#17121f']);return fusion(L,true)};
  const mt=std({vertexColors:true,roughness:.55,envMapIntensity:.6});for(let i=0;i<7;i++){const g=new T.Group();g.add(mesh(taupe(TEINTE[i]),mt,true));D.objet('j'+i,g)}{const g=new T.Group();g.add(mesh(taupe('#c22f3a',true),mt,true));D.objet('traitre',g)}
  // fanion à la couleur de celui qui a posé la galerie
  for(let i=0;i<63;i++){const g=new T.Group(),a=mesh(Cy(.02,.02,.5,6),std({color:D.C('#efe6d8')}),true),b=mesh(B(.3,.2,.02),std({color:D.C('#ffffff'),roughness:.7}),true);a.position.y=.25;b.position.set(-.16,.42,0);g.add(a,b);g.b=b;D.objet('f'+i,g)}
  D.coul=TEINTE.map(c=>D.C(c));
  // vieille carte au trésor sous les galeries
  const pt=tex(1024,1200,(x,l,h)=>{const g=x.createRadialGradient(l/2,h/2,200,l/2,h/2,760);g.addColorStop(0,'#d9bd8b');g.addColorStop(.75,'#c3a06a');g.addColorStop(1,'#8a6436');x.beginPath();x.moveTo(14,18);for(let i=0;i<=40;i++)x.lineTo(14+i*(l-28)/40,12+((i*37)%11));for(let i=0;i<=40;i++)x.lineTo(l-12-((i*29)%10),18+i*(h-36)/40);for(let i=40;i>=0;i--)x.lineTo(14+i*(l-28)/40,h-12-((i*31)%11));for(let i=40;i>=0;i--)x.lineTo(10+((i*23)%10),18+i*(h-36)/40);x.closePath();x.fillStyle=g;x.fill();x.save();x.clip();for(let i=0;i<60;i++){x.fillStyle='#7a522a';x.globalAlpha=.05;x.beginPath();x.arc((i*383)%l,(i*617)%h,20+(i*13)%70,0,7);x.fill()}x.globalAlpha=.33;x.strokeStyle='#6b4522';x.lineWidth=3;x.setLineDash([12,12]);const a=(l-56)/7,b=(h-56)/9;for(let i=1;i<7;i++){x.beginPath();x.moveTo(28+i*a,28);x.lineTo(28+i*a,h-28);x.stroke()}for(let i=1;i<9;i++){x.beginPath();x.moveTo(28,28+i*b);x.lineTo(l-28,28+i*b);x.stroke()}x.restore()});
  const pm=mesh(new T.PlaneGeometry(1,1),std({map:pt,transparent:true,roughness:.95,envMapIntensity:.2}),false),pg=new T.Group();pg.add(pm);D.objet('parchemin',pg)},
 vitrine(D,S){const Q=D.Q;D.tapis(-2.6,[],'#3b2c25',false);if(S)S.fin.slice(0,3).forEach((s,i,l)=>D.put('j'+s,(i-(l.length-1)/2)*1.5,0,.1,Q(0,(i-(l.length-1)/2)*-.2,0),1.6));else{D.put('j0',-1.9,0,.1,Q(0,.3,0),1.35);D.put('j2',-.75,0,-.25,Q(0,.1,0),1.35);D.put('traitre',.5,0,.05,Q(0,-.12,0),1.5);D.put('j3',1.75,0,-.2,Q(0,-.3,0),1.3);D.put('or',2.75,0,.25,Q(0,0,0),1.3)}},
 scene(D,S,moi,ici){const PI=Math.PI,W=1.130,n=S.J.length,fini=S.ph!=='tour',me=S.J[moi],[lw,lh]=D.taille(),base=8*.915+1+1.550+1.5+.5,lib=Math.max(0,(lh-58)/(lw/8.35)/.89-base),H=.915,zb=-1.350-Math.min(.5,lib*.3),Z=y=>zb-y*H,plat=r=>D.Q(-PI/2,0,r?PI:0),vif=ici&&!fini;
  if(!ici||!me.main.includes(sel))sel=null;const g=sel&&ge(sel);
  const pas=Math.min(1.45,8/n),zj=Z(8)-H/2-.78,zt=zj-.95,lab=i=>[(i-(n-1)/2)*pas,.05,zj];
  D.put('parchemin',0,.012,Z(4),D.Q(-PI/2,0,0),1);D.O.parchemin.children[0].scale.set(7*W+.34,9*H+.34,1);
  // plateau
  for(const k in S.p){const t=S.p[k],[x,y]=xy(k);if(t.but)continue;const m=D.O[t.c];if(!m.visible&&S.der&&S.der.k===k){const[a,b,c]=lab(S.der.s);D.snap=true;D.put(t.c,a,b+.9,c,plat(t.r),.6);D.snap=false}D.put(t.c,x*W,.075,Z(y),plat(t.r),1);const s=S.par[k];if(s!==undefined){const f='f'+((y*7+x+3)%63);D.O[f].b.material.color=D.coul[s];D.put(f,x*W+.42,.12,Z(y)-.2,D.Q(-.7,0,0),1)}}
  S.b.forEach((b,i)=>{const[x,y]=BUTS[i],m=D.O['but'+i],vu=b.vu||fini;const f=b.or?'or':(S.p[kl(x,y)]||{o:'SE'}).o==='SW'?'SW':'SE';m.c.visible=!vu;for(const e in m.v)m.v[e].visible=vu&&e===f;D.put('but'+i,x*W,.075,Z(y),plat(0),1);if(vu&&b.or)D.put('or',x*W,.1,Z(y),D.Q(0,0,0),1.150);else if(!vu&&me.sait[i])D.items.push({p:[x*W,.1,Z(y)+.1],t:me.sait[i]===1?"l'or est là":'caillou',c:me.sait[i]===1?'act':''})});
  // joueurs
  S.J.forEach((j,i)=>{const[x,,z]=lab(i),T=fini&&j.role==='T',a=avis['m'+S.manche+i],o=D.O['j'+i],k=Math.min(.95,pas*.82),act=!fini&&(vif||!S.der?S.act:S.der.s)===i;D.put('j'+i,x,0,z,D.Q(-.62,0,0),k);if(act&&o.coup!==S.hj.length+'/'+S.act){o.coup=S.hj.length+'/'+S.act;if(!D.calme)o.saut=performance.now()}
    D.items.push({p:[x,.1,z+.42],t:esc2(i===moi?'Moi':court(nomDe(S,i)).slice(0,n>5?6:9)),c:`nom${act?' act':''}" style="--c:${TEINTE[i]}`});const e=fini?(T?'taupe':''):j.casse.map(ico).join('')||(a?AV[a]:'');if(e)D.items.push({p:[x,.95,z-.35],t:e,c:T?'ko':''});
    if(!vif||!sel||g!=='b')D.items.push({p:[x,.3,z],w:pas,h:1.3,a:'dossier',v:i,l:'Enquête sur '+esc2(nomDe(S,i))});else if(cassables(S,sel,moi).includes(i))D.items.push({p:[x,.3,z],w:pas*.95,h:1.3,a:'j:casse',v:sel+'|'+i,l:'Casser un outil de '+esc2(nomDe(S,i))})});
  // carte action jouée, montrée au milieu
  const d=S.der;if(d&&!fini&&!vif&&d.a!=='pose'&&d.a!=='jette'&&D.O[d.c]&&!me.main.includes(d.c)){if(!D.O[d.c].visible){const[a,b,c]=lab(d.s);D.snap=true;D.put(d.c,a,b+.9,c,plat(0),.6);D.snap=false}D.put(d.c,0,1.600,Z(4),D.Q(-1.050,0,0),2.400);const v2=d.v===undefined?'':d.v===d.s?'':' → '+esc2(d.v===moi?'toi':court(nomDe(S,d.v)));D.items.push({p:[0,1.500,Z(4)+1.600],t:esc2(d.s===moi?'Toi':court(nomDe(S,d.s)))+v2,c:'act'})}
  if(d&&!fini&&!vif&&d.a==='pose'){const[x,y]=xy(d.k);D.items.push({p:[x*W,.4,Z(y)+.62],t:esc2(d.s===moi?'Toi':court(nomDe(S,d.s))),c:`nom act" style="--c:${TEINTE[d.s]}`})}
  // ma main
  const k=me.main.length,q=Math.min(1.350,8.100/Math.max(k,1)),zm=.1;if(!fini)me.main.forEach((c,i)=>{const s=c===sel,x=(i-(k-1)/2)*q;D.put(c,s?Math.max(-3.1,Math.min(3.1,x)):x,s?1:.08,zm-(s?.35:0),s?D.Q(-1.150,0,rot&&ge(c)==='t'?PI:0):plat(0),s?1.500:q/1.350*1.180);D.items.push({p:[x,.1,zm],w:q,h:1.200,a:vif?'choisir':'menu0',v:c,l:LIBC(c)})});
  if(!vif)D.items=D.items.filter(o=>o.a!=='menu0');
  if(vif&&sel){const cel=(x,y,a,v,l)=>D.items.push({p:[x*W,.12,Z(y)],w:W*.96,h:H*.9,a:'j:'+a,v,l});
    if(g==='t'&&!me.casse.length){const m={};for(const[x,y,r]of poses(S,sel)){const e=kl(x,y);if(m[e]===undefined||r===rot)m[e]=r}for(const e in m){const[x,y]=xy(e);cel(x,y,'pose',[sel,x,y,m[e]].join('|'),`Creuser ici, colonne ${x+4}, rangée ${y}`)}}
    if(g==='e')for(const e of tombables(S)){const[x,y]=xy(e);cel(x,y,'boum',sel+'|'+e,'Détruire cette galerie')}
    if(g==='c')for(const b of caches(S))cel(...BUTS[b],'plan',sel+'|'+b,'Regarder ce trésor')}
  const zf=zm+.850;D.tapis(zt,[],'#3b2c25',false);D.lumiere((zt+zf)/2);D.box=[[-4.050,0,zf],[4.050,0,zf],[-3.900,.6,zt+.3],[3.900,.6,zt+.3]];D.el=1.120},
 barre(S,moi,ici){const p=t=>`<p role="status">${t}</p>`,me=S.J[moi];if(!ici)return p(colore(S,S.msg));if(!sel||!me.main.includes(sel))return p(`${colore(S,S.msg)} <b>À toi :</b> touche une carte.${me.casse.length?` Tu ne peux pas creuser tant que ${me.casse.map(o=>(o==='C'?'ton ':'ta ')+OUT[o]).join(' et ')} ${me.casse.length>1?'sont cassés':'est à réparer'}.`:''}`);
  const g=ge(sel),J=`<button class="btn alt" data-a="j:jette" data-v="${sel}">Jeter cette carte</button>`,B=(a,v,t)=>`<button class="btn" style="flex:1 1 30%" data-a="j:${a}" data-v="${v}">${t}</button>`,row=h=>`<div class="row" style="flex-wrap:wrap">${h}</div>`;
  if(g==='t'){const n=me.casse.length?0:poses(S,sel).length,tour=[...DEF[va(sel)][0]].some(d=>!DEF[va(sel)][0].includes(OPP[d]));return p(me.casse.length?`Impossible de creuser : il faut d'abord réparer.`:n?'Touche une case violette pour creuser.':'Cette galerie ne va nulle part pour le moment.')+row((n&&tour?'<button class="btn" data-a="tourner">Tourner</button>':'')+J)}
  if(g==='b'){const L=cassables(S,sel,moi);return p(`Casser ${va(sel)==='C'?'le chariot':'la '+OUT[va(sel)]} de qui ?`)+row(L.map(i=>B('casse',sel+'|'+i,esc2(nomDe(S,i)))).join('')+J)}
  if(g==='r'){const L=reparables(S,sel);return p(L.length?'Réparer quoi ?':'Rien à réparer avec cette carte.')+row(L.map(([i,o])=>B('repare',sel+'|'+i+'|'+o,`${OUT[o]} de ${i===moi?'moi':esc2(nomDe(S,i))}`)).join('')+J)}
  return p(g==='e'?(tombables(S).length?'Touche la galerie à faire tomber.':'Aucune galerie à faire tomber.'):'Touche un trésor pour le regarder en secret.')+row(J)},
 bilan(S){const o=S.J.map((j,i)=>[j.tot,i]).sort((a,b)=>b[0]-a[0]);return `<h2>Pépites</h2><div class="sc">${o.map(([t,i])=>`<div><span>${esc2(nomDe(S,i))}</span><span class="soft">${S.hist.map(h=>'+'+h[i]).join('  ')}</span><b>${t}</b></div>`).join('')}</div><p class="soft">La partie se joue en 3 manches. Les rôles changent à chaque manche.</p>`},
 regles:`<h2>Règles</h2><p>Un des trois trésors du haut cache de l'or. <b>Les mineurs</b> veulent l'atteindre. <b>Les taupes</b>, cachées parmi eux, veulent les en empêcher. Ton rôle est écrit en haut à gauche de l'écran : garde-le pour toi.</p><p><b>À ton tour,</b> joue une carte ou jettes-en une, puis tu pioches.</p><ul class="log"><li><b>Galerie :</b> elle doit prolonger le chemin et coller avec toutes les cases voisines. Un tas de pierres au milieu bloque le passage.</li><li><b>Casse :</b> un joueur sans pioche, sans lampe ou sans chariot ne peut plus creuser.</li><li><b>Répare :</b> remet un outil en état, chez toi ou chez un autre.</li><li><b>Éboulement :</b> retire une galerie.</li><li><b>Plan :</b> regarde un trésor en secret. Tu peux dire ce que tu as vu, ou mentir.</li></ul><p><b>Pour repérer les taupes :</b> chaque galerie porte un fanion à la couleur de celui qui l'a posée. Touche « Enquête » pour revoir ce que chacun a fait et noter tes soupçons. « Pause » arrête le jeu le temps de réfléchir.</p><p><b>Fin de manche :</b> les mineurs gagnent s'ils touchent l'or, les taupes si toutes les cartes sont jouées avant. L'équipe gagnante reçoit des pépites. Après 3 manches, le plus riche gagne.</p><table style="border-collapse:collapse;width:100%"><tr><th style="text-align:left">Joueurs</th><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr><tr><th style="text-align:left">Taupes, au plus</th><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td></tr></table>`};
if(typeof module!=='undefined')module.exports={jeu,PAQUET};else Salon(jeu);
