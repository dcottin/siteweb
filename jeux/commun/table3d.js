/* Table de jeu en 3D, commune à tous les jeux : bois, tapis cousu, cartes, caméra, étiquettes.
   Table3D(scene) renvoie null si l'appareil ne sait pas afficher la 3D. */
self.Table3D=function(stage){
  if(!self.THREE)return null;const T=THREE,PI=Math.PI,calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){return null}
  const lab=document.createElement('div');lab.id='lab';stage.prepend(lab);stage.prepend(r.domElement);r.domElement.setAttribute('aria-hidden','true');
  r.setPixelRatio(Math.min(devicePixelRatio||1,2.5));r.outputEncoding=T.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.setClearColor(0,0);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1,1,220),C=h=>new T.Color(h).convertSRGBToLinear(),aniso=r.capabilities.getMaxAnisotropy();
  sc.fog=new T.Fog(new T.Color('#2a1433'),999,1000);
  {const e=new T.Scene(),box=(c,k,x,y,z,a,b,d)=>{const m=new T.Mesh(new T.BoxGeometry(a,b,d),new T.MeshBasicMaterial({color:C(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);e.add(m)};
   box('#8d7a86',.8,0,0,0,30,30,30);box('#fff4e0',9,-6,12,-5,9,.2,5);box('#ffffff',6,8,11,3,4,.2,8);box('#ffd9a0',3,0,5,14,16,3,.2);
   const p=new T.PMREMGenerator(r);sc.environment=p.fromScene(e,.03).texture;p.dispose()}
  sc.add(new T.HemisphereLight(0xfff6ea,C('#7a4a5c'),.42));
  const sun=new T.DirectionalLight(0xffeccf,.95);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:12,bottom:-12,near:1,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;sc.add(sun,sun.target);
  const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=Math.min(8,aniso);t.redo=()=>{x.clearRect(0,0,w,h);f(x,w,h);t.needsUpdate=true};t.redo();return t};
  const std=o=>new T.MeshStandardMaterial(o),mesh=(g,m,cast,rec=true)=>{const o=new T.Mesh(g,m);o.castShadow=!!cast;o.receiveShadow=rec;return o};
  const grain=(x,w,h,base,dark,n)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const X=Math.random()*w,a=3+Math.random()*9,f=.004+Math.random()*.01,o=Math.random()*7;x.strokeStyle=dark;x.globalAlpha=.05+Math.random()*.16;x.lineWidth=.6+Math.random()*2.4;x.beginPath();for(let y=0;y<=h;y+=16)x.lineTo(X+Math.sin(y*f+o)*a,y);x.stroke()}x.globalAlpha=1};
  const planks=tex(1024,1024,(x,w,h)=>{for(let i=0;i<4;i++){x.save();x.beginPath();x.rect(i*256,0,256,h);x.clip();x.translate(i*256,0);grain(x,256,h,['#8a5a37','#7b4d2d','#94633d','#805232'][i],'#3a1f0f',150);x.restore();x.fillStyle='#2b160bcc';x.fillRect(i*256,0,4,h)}});planks.wrapS=planks.wrapT=T.RepeatWrapping;planks.repeat.set(9,9);
  const noise=tex(256,256,(x,w,h)=>{const d=x.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=105+Math.random()*150;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0)});noise.wrapS=noise.wrapT=T.RepeatWrapping;
  const rr=(w,h,q)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+q,y);s.lineTo(x+w-q,y);s.quadraticCurveTo(x+w,y,x+w,y+q);s.lineTo(x+w,y+h-q);s.quadraticCurveTo(x+w,y+h,x+w-q,y+h);s.lineTo(x+q,y+h);s.quadraticCurveTo(x,y+h,x,y+h-q);s.lineTo(x,y+q);s.quadraticCurveTo(x,y,x+q,y);return s};
  const ex=(s,d,b,g=3,k=8)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:g,curveSegments:k});
  const wood=mesh(new T.PlaneGeometry(90,90),std({map:planks,roughness:.55,envMapIntensity:.35}));wood.rotation.x=-PI/2;wood.position.y=-.12;sc.add(wood);
  const mat=new T.Group();sc.add(mat);const felt=mesh(ex(rr(8.76,34,.8),.05,.03,2),std({color:C('#6a3590'),map:noise,roughness:1,envMapIntensity:.25}));felt.rotation.x=-PI/2;felt.position.y=-.09;mat.add(felt);
  const sm=std({color:C('#ffcf4a'),roughness:.7});let st=null,mk='';
  // tapis : bord du fond et rectangles cousus [x0,z0,x1,z1]
  const tapis=(zt,L=[],col='#6a3590',cousu=true)=>{const k=zt.toFixed(2)+JSON.stringify(L)+col+cousu;if(k===mk)return;mk=k;felt.position.z=zt+17;felt.material.color=C(col);if(st){mat.remove(st);st.geometry.dispose()}const pts=[];
    [[-4.17,zt+.2,4.17,zt+31,.62],...L.map(l=>[...l,.25])].forEach(([x0,z0,x1,z1,q])=>{const g=(a,b,c,d,w)=>{const n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/.27));for(let i=0;i<n;i++)pts.push([a+(c-a)*(i+.5)/n,b+(d-b)*(i+.5)/n,w])},c=(X,Z,a)=>{for(let i=0;i<4;i++){const t=a+(i+.5)*PI/8;pts.push([X+Math.cos(t)*q,Z+Math.sin(t)*q,PI/2-t])}};
      g(x0+q,z0,x1-q,z0,0);g(x0,z0+q,x0,z1-q,PI/2);g(x1,z0+q,x1,z1-q,PI/2);g(x0+q,z1,x1-q,z1,0);c(x0+q,z0+q,PI);c(x1-q,z0+q,1.5*PI);c(x1-q,z1-q,0);c(x0+q,z1-q,PI/2)});
    st=new T.InstancedMesh(new T.BoxGeometry(.15,.02,.032),sm,pts.length);const o=new T.Object3D();pts.forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.y=p[2];o.updateMatrix();st.setMatrixAt(i,o.matrix)});st.receiveShadow=true;st.visible=cousu;mat.add(st)};
  // objets animés
  const O={},V=(x,y,z)=>new T.Vector3(x,y,z),Q=(x,y,z,o='XYZ')=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,o));
  const FACE=Q(-PI/2,0,0),DOS=Q(PI/2,0,PI);
  const D={calme,O,sc,cam,T,C,tex,std,mesh,rr,ex,Q,FACE,DOS,tapis,duree:0,items:[],textes:[],fete:0};
  const cg=ex(rr(.94,1.34,.1),.012,.012,2);cg.translate(0,0,-.006);const cp=new T.PlaneGeometry(.93,1.33),cm=std({color:C('#fff8ea'),roughness:.55,envMapIntensity:.5});let back=null;
  D.dos=f=>{const t=tex(280,400,f);D.textes.push(t);back=std({map:t,roughness:.6,envMapIntensity:.5,transparent:true})};
  // carte : 1 x 1,4 ; f(x,l,h) dessine la face
  D.carte=(id,f)=>{const g=new T.Group();g.add(mesh(cg,cm,true));const t=tex(280,400,f),a=mesh(cp,std({map:t,color:C('#ece6e2'),roughness:.7,envMapIntensity:.3,transparent:true}),false),b=mesh(cp,back,false);D.textes.push(t);a.position.z=.0195;b.position.z=-.0195;b.rotation.y=PI;g.add(a,b);g.visible=false;sc.add(g);g.tx=t;return O[id]=g};
  D.objet=(id,g)=>{g.visible=false;sc.add(g);return O[id]=g};
  D.put=(id,x,y,z,q,s=1,haut)=>{const m=O[id],p=V(x,y,z);m.vu=D.tour;if(!m.visible||D.snap||calme){m.position.copy(p);m.quaternion.copy(q);m.scale.setScalar(s);m.tw=null;m.visible=true;m.to=p;m.ts=s;m.tq=q;return}
    if(m.to&&m.to.distanceTo(p)<.001&&Math.abs(m.ts-s)<.001&&m.tq.angleTo(q)<.001)return;const d=m.position.distanceTo(p);m.to=p;m.ts=s;m.tq=q;m.tw={p0:m.position.clone(),q0:m.quaternion.clone(),s0:m.scale.x,p1:p,q1:q,s1:s,far:d,haut,t:performance.now(),d:D.duree||Math.min(850,300+d*80)}};
  // fusionne des formes [géométrie, couleur] en une seule, colorée
  D.fusion=(l,lisse)=>{const P=[],N=[],K=[];for(let[g,c]of l){if(g.index)g=g.toNonIndexed();if(!lisse)g.computeVertexNormals();const p=g.attributes.position,k=C(c);for(const v of p.array)P.push(v);for(const v of g.attributes.normal.array)N.push(v);for(let i=0;i<p.count;i++)K.push(k.r,k.g,k.b)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(K,3));return o};
  D.mv=std({vertexColors:true,roughness:.8,envMapIntensity:.45});D.mb=std({vertexColors:true,roughness:.35,metalness:.55,envMapIntensity:1.1});
  // scène : f place tout ; ce qui n'est pas placé disparaît
  D.tour=0;D.scene=(f)=>{D.tour++;D.items=[];f(D);for(const k in O)if(O[k].vu!==D.tour){O[k].visible=false;O[k].to=null;O[k].tw=null}D.snap=false;
    const h=D.items.map(o=>o.a?`<button data-a="${o.a}" data-v="${o.v}" aria-label="${o.l}"></button>`:`<span class="${o.c||''}">${o.t}</span>`).join('');if(h!==lab.lastH)lab.innerHTML=lab.lastH=h;cadre();vise(D.view);place();kick()};
  D.box=[[-4,0,4],[4,0,4],[-4,0,-4],[4,0,-4]];D.el=1.09;D.jeu=true;
  const vise=(v,yaw=0,pit=0)=>{const[d,z,el]=v,e=Math.max(.12,Math.min(1.45,el+pit)),y=D.jeu?0:.55;cam.position.set(Math.sin(yaw)*Math.cos(e)*d,Math.sin(e)*d+y,z+Math.cos(yaw)*Math.cos(e)*d);cam.lookAt(0,y,z);cam.updateMatrixWorld()};
  let w=0,h=0,but=null;D.taille=()=>[stage.clientWidth||390,stage.clientHeight||560];
  function cadre(){const a=stage.clientWidth,b=stage.clientHeight;if(!a||!b){D.view=D.view||[30,0,D.el];return}if(a!==w||b!==h){w=a;h=b;r.setSize(w,h,false);D.coupe=true}cam.aspect=w/h;cam.updateProjectionMatrix();
    const tp=D.jeu?1-104/h:.92,bt=D.jeu?-.985:-.8,P=D.box.map(p=>V(...p)),v=V(0,0,0),zs=D.box.map(p=>p[2]),z0=Math.min(...zs)-2,z1=Math.max(...zs)+2;let best=null;
    const ok=()=>P.every(p=>{v.copy(p).project(cam);return Math.abs(v.x)<.985&&v.y>bt&&v.y<tp});
    for(let z=D.jeu?z0:0;z<=(D.jeu?z1:0);z+=.25){let i0=6,i1=130;for(let i=0;i<14;i++){const d=(i0+i1)/2;vise([d,z,D.el]);ok()?i1=d:i0=d}if(!best||i1<best[0]-.02)best=[i1,z]}
    if(D.jeu){let lo=best[1]-6,hi=best[1]+6;for(let i=0;i<16;i++){const z=(lo+hi)/2;vise([best[0],z,D.el]);const y=P.map(p=>v.copy(p).project(cam).y);(tp-Math.max(...y))-(Math.min(...y)-bt)>0?lo=z:hi=z}best[1]=(lo+hi)/2;vise([...best,D.el]);for(let i=0;i<14&&!P.every(p=>Math.abs(v.copy(p).project(cam).x)<.995);i++){best[0]*=1.015;vise([...best,D.el])}}
    but=[...best,D.el];if(!D.view||D.coupe||calme)D.view=[...but];D.coupe=false}
  D.cadre=cadre;let run=0;const kick=D.kick=()=>{if(!run)run=requestAnimationFrame(tick)};
  let yaw=0,pit=0,hold=false,dx=0,dy=0;D.bouge=false;
  const conf=new T.InstancedMesh(new T.BoxGeometry(.13,.02,.2),std({roughness:.5}),150),jit=(n,k)=>{const v=Math.sin(n*12.9+k*78.2)*43758.5;return (v-Math.floor(v)-.5)*2};conf.visible=false;conf.frustumCulled=false;for(let i=0;i<150;i++)conf.setColorAt(i,C(['#2f8f4a','#d0559f','#2f7fbd','#d3322f','#ffcf4a'][i%5]));sc.add(conf);
  D.confettis=()=>{if(!calme){D.fete=performance.now();kick()}};
  function tick(now){run=0;let go=false;
    for(const k in O){const m=O[k],t=m.tw;if(t){const k=Math.min(1,Math.max(0,(now-t.t)/t.d)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;m.position.lerpVectors(t.p0,t.p1,e);if(t.far>.8||t.haut)m.position.y+=Math.sin(PI*e)*(t.haut||Math.min(1.8,.6+t.far*.2));m.quaternion.copy(t.q0).slerp(t.q1,e);m.scale.setScalar(t.s0+(t.s1-t.s0)*e);if(k<1)go=true;else{m.tw=null;if(t.far>.8)D.pose&&D.pose(t.s1)}}
      if(m.saut){const k=(now-m.saut)/900;if(k<1){if(m.to&&!m.tw)m.position.y=m.to.y+Math.abs(Math.sin(k*PI*3))*.3*(1-k*.6);go=true}else{m.saut=0;if(m.to)m.position.y=m.to.y}}
      if(m.choc){const k=(now-m.choc)/500;if(k<1&&m.to&&!m.tw){m.position.x=m.to.x+Math.sin(k*40)*.09*(1-k);go=true}else if(k>=1){m.choc=0;if(m.to)m.position.x=m.to.x}else go=true}}
    if(D.view&&but){for(const i of[0,1,2]){const d=but[i]-D.view[i];if(Math.abs(d)>(i===2?.002:.01)){D.view[i]+=d*.14;go=true}else D.view[i]=but[i]}if(!hold){if(Math.abs(yaw)+Math.abs(pit)>.003){yaw*=.88;pit*=.88;go=true}else yaw=pit=0}
      let y=yaw;if(!D.jeu&&!calme){y+=Math.sin(now/2600)*.16;for(const k in O){const m=O[k];if(m.visible&&m.to&&!m.tw)m.position.y=m.to.y+Math.max(0,Math.sin(now/430-m.to.x*1.1))*.16}go=true}vise(D.view,y,pit)}
    conf.visible=!!D.fete;if(D.fete){const o=new T.Object3D(),t=(now-D.fete)/1000,z0=D.view?D.view[1]:0;if(t>7)D.fete=0;for(let i=0;i<150;i++){const y=9+jit(i,3)*3-t*(2.2+jit(i,4)*.6);o.position.set(jit(i,1)*4.2+Math.sin(t*2+i)*.3,Math.max(-.03,y),z0+jit(i,2)*4);o.rotation.set(y>0?t*4+i:0,i,y>0?t*3:0);o.updateMatrix();conf.setMatrixAt(i,o.matrix)}conf.instanceMatrix.needsUpdate=true;go=true}
    r.render(sc,cam);place();if(go&&!document.hidden)kick()}
  function place(){if(!w)return;const f=h/2/Math.tan(cam.fov*PI/360),v=V(0,0,0),q=V(0,0,0),el=D.view?D.view[2]:1;D.items.forEach((o,i)=>{const e=lab.children[i];if(!e)return;v.set(...o.p);const u=f/-q.copy(v).applyMatrix4(cam.matrixWorldInverse).z;v.project(cam);const x=(v.x+1)/2*w,y=(1-v.y)/2*h;
      if(o.a){const a=o.w*u,b=Math.max(44,o.h*u*Math.sin(el));e.style.width=a+'px';e.style.height=b+'px';e.style.transform=`translate(${x-a/2}px,${y-b/2}px)`}else e.style.transform=`translate(${x}px,${y}px) translate(${o.g===1?'0':o.g===2?'-100%':'-50%'},-50%)`})}
  const lum=(z)=>{sun.position.set(-6,15,z+3);sun.target.position.set(0,0,z)};lum(0);D.lumiere=lum;
  D.brume=on=>{sc.fog.near=on?16:999;sc.fog.far=on?38:1000};
  stage.addEventListener('pointerdown',e=>{dx=e.clientX;dy=e.clientY;D.bouge=false;hold=D.jeu});
  addEventListener('pointermove',e=>{if(!hold)return;const a=e.clientX-dx,b=e.clientY-dy;if(Math.hypot(a,b)>10)D.bouge=true;if(D.bouge){yaw=Math.max(-.6,Math.min(.6,-a/240));pit=Math.max(-.55,Math.min(.4,b/300));kick()}});
  for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{hold=false;kick()});
  document.addEventListener('visibilitychange',kick);const ob=new ResizeObserver(()=>{if(stage.clientWidth===w&&stage.clientHeight===h)return;D.coupe=true;D.redim?D.redim():cadre();kick()});ob.observe(stage);
  if(document.fonts)Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('900 40px Nunito')]).then(()=>{D.textes.forEach(t=>t.redo());kick()}).catch(()=>{});
  return D};
