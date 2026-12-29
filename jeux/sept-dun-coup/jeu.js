/* Sept d'un coup : jeu de cartes « stop ou encore ». 94 cartes : le numéro N existe en N exemplaires (un seul 0), 6 bonus, 9 cartes spéciales. */
const VIOLET='#3d1a52',TEINTES=['#8b7f96','#2f7fbd','#d0559f','#2f8f4a','#e57f12','#7a4bb8','#d3322f','#0f8f8a','#c4458f','#b06a00','#3b62c9','#4b9a1f','#b3261e'];
const PAQUET=[];for(let n=0;n<=12;n++)for(let i=0;i<Math.max(1,n);i++)PAQUET.push('n'+n+'#'+i);for(const m of['+2','+4','+6','+8','+10','x2'])PAQUET.push('m'+m+'#0');for(const a of['S','T','R'])for(let i=0;i<3;i++)PAQUET.push('a'+a+'#'+i);
const genre=c=>c[0],val=c=>{const v=c.slice(1,c.indexOf('#'));return c[0]==='n'?+v:v};
const LIB={S:'Stop',T:'Trois à la suite',R:'Reprise'};
const melange=(l,h)=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.floor(h()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const J=(S,s)=>S.J[s],nomDe=(S,s)=>S.sieges[s].n;
const points=j=>{const n=j.c.reduce((a,c)=>a+val(c),0)*(j.m.some(c=>val(c)==='x2')?2:1);return n+j.m.reduce((a,c)=>a+(val(c)==='x2'?0:+val(c)),0)+(j.c.length>=7?15:0)};
const dedans=S=>S.J.map((j,i)=>j.e==='in'?i:-1).filter(i=>i>=0);
// cartes de la pioche qui feraient perdre ce joueur
const risque=(S,s)=>{const a=new Set(J(S,s).c.map(val)),L=S.pioche.length?S.pioche:S.defausse;return[L.filter(c=>genre(c)==='n'&&a.has(val(c))).length,L.length]};
function manche(S){S.manche++;S.J.forEach(j=>Object.assign(j,{c:[],m:[],r:null,e:'in',x:null,g:0}));S.sept=-1;const n=S.J.length;S.file=[{t:'tour',s:(S.donneur+1)%n}];for(let i=n;i>=1;i--)S.file.push({t:'donne',s:(S.donneur+i)%n});S.msg=`Manche ${S.manche}. Chacun reçoit une carte.`}
function tire(S,h){if(!S.pioche.length){S.pioche=melange(S.defausse,h);S.defausse=[];S.info='La pioche est remélangée.'}return S.pioche.pop()}
function donne(S,s,h,trois){const j=J(S,s),c=tire(S,h),q=nomDe(S,s);S.der=c;S.ev='';
  if(genre(c)==='n'){const v=val(c);
    if(j.c.some(d=>val(d)===v)){if(j.r){S.defausse.push(c,j.r);j.r=null;S.msg=`${q} retombe sur un ${v}, mais sa carte Reprise le sauve.`;S.ev='sauve'}else{j.x=c;j.e='ko';S.ev='ko';S.msg=`${q} retombe sur un ${v} : manche perdue.`;if(trois)S.defausse.push(...trois.g.splice(0))}}
    else{j.c.push(c);S.msg=`${q} tire un ${v}.`;if(j.c.length===7){S.ev='sept';S.sept=s;S.msg=`Sept d'un coup pour ${q} ! 15 points de bonus, la manche s'arrête.`;if(trois)S.defausse.push(...trois.g.splice(0));for(const t of S.file){if(t.g)S.defausse.push(...t.g);if(t.t==='cible')S.defausse.push(t.c)}S.file=[{t:'compte'}]}}}
  else if(genre(c)==='m'){j.m.push(c);S.msg=`${q} tire un bonus ${val(c)==='x2'?'×2':val(c)}.`}
  else{const a=val(c);S.msg=`${q} tire « ${LIB[a]} ».`;
    if(a==='R'){if(!j.r)j.r=c;else if(dedans(S).some(i=>i!==s&&!J(S,i).r))S.file.push({t:'cible',s,c});else{S.defausse.push(c);S.msg+=' Personne ne peut la prendre.'}}
    else if(trois)trois.g.push(c);else S.file.push({t:'cible',s,c})}}
const cibles=(S,t)=>val(t.c)==='R'?dedans(S).filter(i=>i!==t.s&&!J(S,i).r):dedans(S);
const tete=S=>S.file[S.file.length-1];
const jeu={id:'sept',nom:"Sept d'un coup",slogan:'Tire des numéros tous différents. Un doublon, et tu perds tout.',min:2,max:6,defaut:3,robots:['Ordi Léo','Ordi Mia','Ordi Zoé','Ordi Tom','Ordi Eva'],
 options:[{k:'risque',l:'Aide maths : afficher la probabilité de perdre',d:true}],
 init(sieges,h){const S={sieges,J:sieges.map(()=>({tot:0})),pioche:melange(PAQUET,h),defausse:[],donneur:sieges.length-1,manche:0,file:[],msg:'',ev:'',der:null,gagne:null,hist:[]};manche(S);return S},
 acteur(S){const t=tete(S);return t.t==='choix'||t.t==='cible'&&cibles(S,t).length?t.s:-1},
 pas(S,h){S.info='';S.ev='';const t=S.file.pop(),n=S.J.length;
  if(t.t==='cible'){S.defausse.push(t.c);S.msg=`« ${LIB[val(t.c)]} » ne peut plus toucher personne.`;return}
  if(t.t==='donne'){if(J(S,t.s).e==='in')donne(S,t.s,h);else S.muet=true}
  else if(t.t==='tour'){let s=t.s,k=0;while(k<n&&J(S,s).e!=='in'){s=(s+1)%n;k++}if(k===n)S.file.push({t:'compte'});else S.file.push({t:'tour',s:(s+1)%n},{t:'choix',s});S.muet=true}
  else if(t.t==='trois'){if(J(S,t.s).e!=='in'){S.defausse.push(...t.g);S.muet=true}else if(!t.r){for(const c of t.g.reverse())S.file.push({t:'cible',s:t.s,c});S.muet=true}else{t.r--;S.file.push(t);donne(S,t.s,h,t)}}
  else if(t.t==='compte'){S.J.forEach(j=>{j.g=j.e==='ko'?0:points(j);j.tot+=j.g});S.hist.push(S.J.map(j=>j.g));S.ev='compte';S.msg='Fin de la manche : '+S.J.map((j,i)=>`${nomDe(S,i)} +${j.g}`).join(', ')+'.';S.file.push({t:'range'})}
  else if(t.t==='range'){const m=Math.max(...S.J.map(j=>j.tot)),g=S.J.map((j,i)=>j.tot===m?i:-1).filter(i=>i>=0);if(m>=200&&g.length===1){S.gagne=g;S.file.push({t:'fin'});return}
    S.J.forEach(j=>{S.defausse.push(...j.c,...j.m,...[j.r,j.x].filter(Boolean))});S.donneur=(S.donneur+1)%n;S.der=null;manche(S)}},
 jouer(S,a,h){const t=tete(S);S.info='';S.ev='';
  if(t.t==='choix'){const j=J(S,t.s);if(a.a==='stop'){if(!j.c.length&&!j.m.length&&!j.r)return false;S.file.pop();j.e='ok';S.msg=`${nomDe(S,t.s)} s'arrête avec ${points(j)} points.`;return true}if(a.a!=='encore')return false;S.file.pop();donne(S,t.s,h);return true}
  if(t.t==='cible'&&a.a==='cible'&&cibles(S,t).includes(a.v)){S.file.pop();const j=J(S,a.v),q=a.v===t.s?'soi-même':nomDe(S,a.v),k=val(t.c),d=nomDe(S,t.s);
    if(k==='R'){j.r=t.c;S.msg=`${d} donne « Reprise » à ${q}.`}
    else{S.defausse.push(t.c);if(k==='S'){j.e='ok';S.msg=`${d} joue « Stop » sur ${q}, qui garde ${points(j)} points.`}else{S.file.push({t:'trois',s:a.v,r:3,g:[]});S.msg=`${d} joue « Trois à la suite » sur ${q}.`}}return true}
  return false},
 robot(S,s,niv,h){const t=tete(S),j=J(S,s);
  if(t.t==='cible'){const L=cibles(S,t),k=val(t.c),o=L.filter(i=>i!==s),f=i=>J(S,i).tot+points(J(S,i));if(!o.length)return{a:'cible',v:L[0]};if(niv==='1')return{a:'cible',v:o[Math.floor(h()*o.length)]};
    if(k==='R')return{a:'cible',v:o.sort((a,b)=>f(a)-f(b))[0]};if(k==='S'){if(j.c.length>=5&&points(j)>=25&&!j.r)return{a:'cible',v:s};return{a:'cible',v:o.sort((a,b)=>f(b)-f(a))[0]}}
    const d=i=>{const[x,y]=risque(S,i);return J(S,i).r?0:x/y};o.sort((a,b)=>d(b)-d(a)||f(b)-f(a));return{a:'cible',v:d(o[0])<.12&&L.includes(s)&&d(s)<.08?s:o[0]}}
  if(!j.c.length&&!j.m.length&&!j.r)return{a:'encore'};if(j.r)return{a:'encore'};const p=points(j),[x,y]=risque(S,s),q=x/y;
  if(niv==='1')return{a:j.c.length>=4&&h()<.55||j.c.length>=6?'stop':'encore'};
  if(niv==='2')return{a:p>=24||q>.33?'stop':'encore'};
  const a=new Set(j.c.map(val)),L=S.pioche.length?S.pioche:S.defausse,b=j.m.some(c=>val(c)==='x2')?2:1;let g=0;for(const c of L)if(genre(c)==='n'&&!a.has(val(c)))g+=val(c)*b+(j.c.length===6?15:0);else if(genre(c)==='m')g+=val(c)==='x2'?p*.8:+val(c);
  if(S.J.some((o,i)=>i!==s&&o.tot+(o.e==='ko'?0:points(o))>=200&&o.tot+points(o)>j.tot+p))return{a:'encore'};return{a:g/y>p*q?'encore':'stop'}},
 fini:S=>!!S.gagne,gagnants:S=>S.gagne||[],
 pause(S){if(S.muet){S.muet=false;return 0}return S.ev==='compte'?5200:S.ev==='sept'?3200:S.ev==='ko'||S.ev==='sauve'?1900:1250},
 titre:S=>`Manche ${S.manche}`,
 materiel(D){const pli=(x,l,h,c,w=5)=>{x.setLineDash([17,11]);x.lineCap='round';x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.roundRect?x.roundRect(20,20,l-40,h-40,20):x.rect(20,20,l-40,h-40);x.stroke();x.setLineDash([])},fond=(x,l,h,c)=>{x.fillStyle=c;x.beginPath();x.roundRect?x.roundRect(0,0,l,h,30):x.rect(0,0,l,h);x.fill()};
  const aig=(x,k)=>{x.save();x.translate(140,200);x.scale(k,k);x.rotate(.7);x.strokeStyle='#ffcf4a';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(0,-88);x.bezierCurveTo(70,-150,90,-40,30,-20);x.bezierCurveTo(-40,5,-90,30,-50,80);x.stroke();x.strokeStyle='#f4f0ff';x.lineWidth=12;x.beginPath();x.moveTo(0,-84);x.lineTo(0,84);x.stroke();x.strokeStyle=VIOLET;x.lineWidth=5;x.beginPath();x.moveTo(0,-88);x.lineTo(0,-70);x.stroke();x.restore()};
  D.dos((x,l,h)=>{fond(x,l,h,'#7b2f9b');pli(x,l,h,'#ffcf4a');x.fillStyle='#8d43ad';x.beginPath();x.arc(140,200,92,0,7);x.fill();aig(x,.9)});
  const T=(x,t,X,Y,p,c)=>{x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font=p+'px "Lilita One",Nunito,sans-serif';x.fillText(t,X,Y)};
  PAQUET.forEach(c=>D.carte(c,(x,l,h)=>{const g=genre(c),v=val(c);
    if(g==='n'){const k=TEINTES[v];fond(x,l,h,'#fff6e2');pli(x,l,h,k);x.fillStyle=k;x.beginPath();for(let i=0;i<=48;i++){const a=i/48*2*Math.PI,q=(i%2?88:98);x.lineTo(140+Math.cos(a)*q,200+Math.sin(a)*q)}x.fill();x.setLineDash([11,8]);x.strokeStyle='#fff6e2';x.lineWidth=4;x.beginPath();x.arc(140,200,76,0,7);x.stroke();x.setLineDash([]);T(x,v,140,206,112,'#fff6e2');T(x,v,58,66,58,k);x.save();x.translate(222,336);x.rotate(Math.PI);T(x,v,0,0,58,k);x.restore()}
    else if(g==='m'){fond(x,l,h,'#ffcf4a');pli(x,l,h,VIOLET);T(x,v==='x2'?'×2':v,140,196,v==='+10'?112:130,VIOLET);T(x,'bonus',140,300,38,VIOLET)}
    else{const k={S:'#c22f3a',T:'#2f7fbd',R:'#2f8f4a'}[v];fond(x,l,h,k);pli(x,l,h,'#fff6e2');x.strokeStyle=x.fillStyle='#fff6e2';x.lineCap=x.lineJoin='round';
      if(v==='S'){x.beginPath();x.arc(140,166,64,0,7);x.fill();x.fillStyle=k;for(const[a,b]of[[-20,-20],[20,-20],[-20,20],[20,20]]){x.beginPath();x.arc(140+a,166+b,11,0,7);x.fill()}T(x,'STOP',140,300,64,'#fff6e2')}
      else if(v==='T'){for(let i=0;i<3;i++){x.save();x.translate(140+(i-1)*46,176);x.rotate((i-1)*.22);x.fillStyle='#fff6e2';x.fillRect(-35,-56,70,104);x.strokeStyle=k;x.lineWidth=6;x.strokeRect(-35,-56,70,104);T(x,i+1,0,0,50,k);x.restore()}T(x,'3 À LA',140,272,46,'#fff6e2');T(x,'SUITE',140,324,46,'#fff6e2')}
      else{x.lineWidth=15;x.beginPath();x.moveTo(140,216);x.bezierCurveTo(48,160,72,88,140,128);x.bezierCurveTo(208,88,232,160,140,216);x.stroke();x.lineWidth=7;for(let i=0;i<4;i++){x.beginPath();x.moveTo(126,140+i*19);x.lineTo(154,150+i*19);x.stroke()}T(x,'REPRISE',140,300,50,'#fff6e2')}}}))},
 vitrine(D,S){const L=S?S.J[S.gagne[0]].c.slice(0,5):['n7#0','n12#3','mx2#0','n3#1','aR#0'],k=L.length;L.forEach((c,i)=>D.put(c,(i-(k-1)/2)*1.13,.72,Math.abs(i-(k-1)/2)*.16,D.Q(-.06,(i-(k-1)/2)*-.13,0),1))},
 scene(D,S,moi,ici){const t=tete(S),n=S.J.length,oth=S.J.map((_,i)=>(moi+1+i)%n).slice(0,-1),deux=oth.length>2,L=deux?3.95:8,sz=deux?.6:oth.length===1?1.15:.95,rh=sz*1.4+.62,rows=Math.ceil(oth.length/(deux?2:1)),cib=ici&&t.t==='cible'?cibles(S,t):[],act=jeu.acteur(S)>=0?t.s:t.t==='trois'||t.t==='donne'?t.s:-1;
  const[w,h]=D.taille(),ma=J(S,moi).c.length>6?1.14:J(S,moi).c.length>5?1.3:1.5,base=ma*1.4+1.05+rows*rh+1.75+1.6,libre=(h-58)/(w/8.35)/.89-base,G=Math.max(0,Math.min(1,libre/(rows+2.4)));
  const etat=(s,c)=>{const j=J(S,s),p=points(j);return S.ev==='compte'||t.t==='range'?`+${j.g}`:j.e==='ko'?'perdu':j.e==='ok'?`${c?'✓':'garde'} ${p}`:p?c?p:`${p} en jeu`:''};
  const main=(s,x0,z,larg,k,grand)=>{const j=J(S,s),l=[...j.c],b=[...j.m,j.r].filter(Boolean),tout=grand?l:[...l,...b];if(j.x)tout.push(j.x);
    const pose=(T,Z,q)=>{const m=T.length,p=m>1?Math.min(q+.07,(larg-q)/(m-1)):0,x=grand?-(m-1)*p/2:x0-larg/2+q/2;T.forEach((c,i)=>{D.put(c,x+i*p,.03+i*.012,Z+(j.e==='ko'?(i%2?.05:-.04):0),j.e==='ko'?D.Q(-Math.PI/2,0,(i%2?.09:-.07)):D.FACE,q);if(j.e==='ko'&&S.ev==='ko'&&c===j.x&&D.O[c])D.O[c].choc=performance.now()+300})};
    pose(tout,z,k);if(grand&&b.length)pose(b,z+k*.7+.56,.72);if(grand&&!tout.length&&!b.length)D.items.push({p:[0,.05,z],t:'Tes cartes arriveront ici'})};
  // moi, en bas
  const zm=0,dm=-ma*.7-1.15-G;main(moi,0,zm,8.1,ma,true);const me=J(S,moi);D.items.push({p:[-4,.05,zm-ma*.7-.32],t:`${esc2(nomDe(S,moi))} · ${me.tot} pts`,g:1,c:act===moi?'act':''},{p:[4,.05,zm-ma*.7-.32],t:etat(moi)||'à toi de voir',g:2,c:me.e==='ko'?'ko':''});
  if(cib.includes(moi))D.items.push({p:[0,.1,zm+.1],w:8.1,h:ma*1.4+.3,a:'j:cible',v:moi,l:'Choisir '+esc2(nomDe(S,moi))});
  // pioche, dernière carte, défausse
  S.pioche.slice(0,Math.min(12,S.pioche.length)).forEach((c,i)=>D.put(c,-1.5,.03+i*.03,dm-.35,D.DOS,.9));S.defausse.slice(-1).forEach(c=>D.put(c,1.5,.03,dm-.35,D.FACE,.9));
  const tn=t.t==='cible'?[t.c]:t.t==='trois'||S.file.some(f=>f.t==='trois')?(S.file.find(f=>f.t==='trois').g):[];if(t.t==='cible')tn.forEach(c=>D.put(c,0,.5,dm-.35,D.Q(-1.15,0,0),1.1));else tn.forEach((c,i)=>D.put(c,i*.3-.1,.1+i*.03,dm-.35,D.FACE,.85));
  S.file.filter(f=>f.t==='cible'&&f!==t).forEach((f,i)=>D.put(f.c,.1+i*.25,.06,dm-.35,D.FACE,.8));
  D.items.push({p:[-1.5,.4,dm+.32],t:`${S.pioche.length} cartes`});if(S.defausse.length)D.items.push({p:[1.5,.1,dm+.4],t:`${S.defausse.length} défaussées`});
  // les autres, en haut
  const zo=dm-1.35-G-sz*.7;oth.forEach((s,i)=>{const r=deux?Math.floor(i/2):i,x=deux?(i%2?2.05:-2.05):0,z=zo-(rows-1-r)*(rh+G),j=J(S,s);if(deux&&oth.length%2&&i===oth.length-1&&0)x=0;main(s,x,z,L,sz,false);const zl=z-sz*.7-.3;
    D.items.push({p:[x-L/2,.05,zl],t:`${esc2(deux?nomDe(S,s).slice(0,9):nomDe(S,s))} · ${j.tot}`,g:1,c:act===s?'act':''});const e=etat(s,deux);if(e)D.items.push({p:[x+L/2,.05,zl],t:e,g:2,c:j.e==='ko'?'ko':''});if(cib.includes(s))D.items.push({p:[x,.1,z-.15],w:L+.1,h:rh,a:'j:cible',v:s,l:'Choisir '+esc2(nomDe(S,s))})});
  if(S.ev==='sept')D.items.push({p:[0,.6,dm-.4],t:"Sept d'un coup !",c:'gros'});
  const zt=zo-(rows-1)*(rh+G)-sz*.7-.75,zf=ma*.7+1.2+G*.4;D.tapis(zt,[[-2.35,dm-1.15,2.35,dm+.6]]);D.lumiere((zt+zf)/2);D.box=[[-4.05,0,zf],[4.05,0,zf],[-4.05,0,zt],[4.05,0,zt]];D.el=1.09},
 barre(S,moi,ici){const t=tete(S),e=esc2;
  if(ici&&t.t==='choix'){const j=J(S,t.s),p=points(j),[x,y]=risque(S,t.s),vide=!j.c.length&&!j.m.length&&!j.r,q=S.sieges.filter(s=>s.k==='h').length>1&&!S.reseau?e(nomDe(S,t.s))+', ':'';
    return `<p role="status">${q}${vide?'il te faut au moins une carte.':S.opt&&S.opt.risque===false?'encore une carte, ou tu gardes tes points ?':j.r?`${x} carte${x>1?'s':''} sur ${y} en double, mais ta Reprise te protège.`:`Probabilité de perdre : ${x}/${y}, soit ${Math.round(x/y*100)} %.`}</p><div class="row"><button class="btn" data-a="j:encore">Encore une carte</button><button class="btn alt" data-a="j:stop" ${vide?'disabled':''}>Je garde ${p} point${p>1?'s':''}</button></div>`}
  if(ici&&t.t==='cible'){const k=val(t.c);return `<p role="status">${e(nomDe(S,t.s))}, tu as « ${LIB[k]} ». ${k==='S'?'Qui doit s\'arrêter là ? Il garde ses points.':k==='T'?'Qui doit tirer 3 cartes ?':'Tu en as déjà une : à qui la donnes-tu ?'}</p><div class="row" style="flex-wrap:wrap">${cibles(S,t).map(i=>`<button class="btn alt" style="flex:1 1 30%" data-a="j:cible" data-v="${i}">${i===t.s?'Moi':e(nomDe(S,i))}</button>`).join('')}</div>`}
  return `<p role="status">${e(S.msg)}${S.info?' '+S.info:''}</p>`},
 bilan(S){const o=S.J.map((j,i)=>[j.tot,i]).sort((a,b)=>b[0]-a[0]);return `<h2>Scores</h2><div class="sc">${o.map(([p,i])=>`<div><span>${esc2(nomDe(S,i))}</span><span class="soft">${S.hist.slice(-4).map(h=>'+'+h[i]).join('  ')}</span><b>${p}</b></div>`).join('')}</div><p class="soft">${S.hist.length>4?'Les 4 dernières manches sont détaillées. ':''}Il faut 200 points pour finir la partie.</p>`},
 regles:`<h2>Règles</h2><p>Le but : avoir le plus de points quand quelqu'un dépasse 200.</p><p><b>À ton tour,</b> tire une carte ou arrête-toi pour garder tes points. Si tu tires un numéro que tu as déjà, tu perds tous les points de la manche.</p><p><b>Sept d'un coup :</b> 7 numéros différents te donnent 15 points de plus et terminent la manche.</p><p><b>Le paquet</b> contient un 1, deux 2, trois 3, et ainsi de suite jusqu'à douze 12, plus un seul 0. Les gros numéros rapportent plus, mais reviennent plus souvent.</p><ul class="log"><li><b>Bonus :</b> ×2 double tes numéros, puis on ajoute les +2 à +10.</li><li><b>Stop :</b> le joueur choisi s'arrête et garde ses points.</li><li><b>Trois à la suite :</b> le joueur choisi tire 3 cartes.</li><li><b>Reprise :</b> elle annule ton prochain doublon.</li></ul>`};
function esc2(s){return String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}
if(typeof module!=='undefined')module.exports={jeu,PAQUET,points,risque};else Salon(jeu);
