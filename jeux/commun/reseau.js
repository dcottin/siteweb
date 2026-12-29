/* Jeux : liaison entre les téléphones, sans compte.
   Les messages passent par des relais MQTT publics et gratuits. On en utilise trois en même temps :
   il suffit qu'un seul réponde. Tout est chiffré (AES-GCM) avec une clé tirée du code de la table,
   donc les relais ne voient ni les prénoms ni les coups.
   Pour utiliser ton propre relais un jour : remplace les adresses de RELAIS. */
(()=>{
const ICI=document.currentScript.src.replace(/[^/]*$/,'');
const RELAIS=self.RELAIS_TEST||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'];
// relais personnel sur Cloudflare (dossier relais/) ; les relais publics servent de secours
const CLOUD=self.CLOUD_TEST||'wss://cinq-caches.cottindylan.workers.dev';
function cloud(base,sec){ // même mode d'emploi qu'un client MQTT
  const f={},w8={};let ws,n=0,t,bip,vu=0,fin=false,E=(e,...a)=>f[e]&&f[e](...a);
  const c={connected:false,on(e,g){f[e]=g},end(){fin=true;clearTimeout(t);clearInterval(bip);ws&&ws.close()},reconnect(){clearTimeout(t);go()},
    subscribe(_,o,cb){cb&&cb(null)},publish(top,m,o,cb){const id=++n;if(cb)w8[id]=cb;try{ws.send(JSON.stringify({k:top.split('/').pop(),m,id}))}catch(e){delete w8[id];cb&&cb(e)}}};
  function go(){if(fin||ws&&ws.readyState<2)return;const s=ws=new WebSocket(base+'/t/'+sec.base.split('/')[1]);
    s.onmessage=v=>{if(s!==ws)return;vu=Date.now();if(v.data==='pong')return;const x=JSON.parse(v.data);if(x.pret){c.connected=true;E('connect')}else if(x.ok){const g=w8[x.ok];delete w8[x.ok];g&&g(null)}else E('message',x.k,te.encode(x.m))};
    s.onopen=()=>{vu=Date.now();clearInterval(bip);bip=setInterval(()=>{if(Date.now()-vu>32000){s.close();lost();return}try{s.send('ping')}catch(e){}},12000)};
    const lost=()=>{if(s!==ws)return;ws=null;c.connected=false;clearInterval(bip);for(const k in w8){w8[k](new Error('coupure'));delete w8[k]}clearTimeout(t);if(!fin)t=setTimeout(go,1500)};
    s.onclose=s.onerror=lost}
  setTimeout(go);return c}
const LS='cinq-caches-table-',te=new TextEncoder(),td=new TextDecoder(),pause=ms=>new Promise(r=>setTimeout(r,ms));
const b64=u=>btoa(String.fromCharCode(...u)),un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const load=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(new Error(src));document.head.append(s)});
const rooms={};
async function secret(code){
  const k=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveBits']);
  const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('cinq-caches-v1'),iterations:150000},k,384));
  return{key:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),base:'cinqcaches/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('')}}
function room(code){
  if(rooms[code])return rooms[code];
  const R=rooms[code]={docs:new Map(),mine:new Set(),subs:new Set(),cl:[],last:0,sub:0};
  try{for(const[p,e]of Object.entries(JSON.parse(localStorage.getItem(LS+code)||'{}'))){R.docs.set(p,e);R.mine.add(p)}}catch(e){}
  const tell=()=>R.subs.forEach(f=>f());
  const topic=p=>R.sec.base+'/'+p.replace(/\//g,'_');
  R.send=async(p,only)=>{const e=R.docs.get(p),iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},R.sec.key,te.encode(JSON.stringify({p,...e}))));
    const m=b64(iv)+'.'+b64(c),L=(only?[only]:R.cl).filter(x=>x.connected);
    return Promise.any(L.map(x=>new Promise((ok,ko)=>x.publish(topic(p),m,{qos:1,retain:true},er=>er?ko(er):ok()))))};
  R.keep=()=>{try{localStorage.setItem(LS+code,JSON.stringify(Object.fromEntries([...R.mine].map(p=>[p,R.docs.get(p)]))))}catch(e){}};
  R.put=async(p,d)=>{const o=R.docs.get(p);R.docs.set(p,{v:Math.max(Date.now(),(o?o.v:0)+1),d});R.mine.add(p);R.keep();tell();await R.up;
    const end=Date.now()+9000;for(;;){try{return await Promise.race([R.send(p),pause(6000).then(()=>{throw 0})])}catch(e){if(Date.now()>end)throw{code:'unavailable'};await pause(400)}}};
  R.wipe=()=>{for(const p of R.docs.keys())R.cl.forEach(x=>x.connected&&x.publish(topic(p),'',{retain:true,qos:0}));try{localStorage.removeItem(LS+code)}catch(e){}};
  R.end=async()=>{await pause(1500);if(rooms[code]===R)delete rooms[code];R.cl.forEach(x=>x.end())};
  R.up=(async()=>{R.sec=await secret(code);
    R.cl=[...(CLOUD?[CLOUD]:[]),...(self.mqtt?RELAIS:[])].map(u=>{const x=u===CLOUD?cloud(u,R.sec):mqtt.connect(u,{clean:true,keepalive:25,connectTimeout:8000,reconnectPeriod:2500,clientId:'cc'+Math.random().toString(36).slice(2,14)});
      x.on('connect',()=>x.subscribe(R.sec.base+'/#',{qos:1},er=>{if(er)return;R.last=Date.now();R.sub++;R.mine.forEach(p=>R.send(p,x).catch(()=>{}))}));
      x.on('error',()=>{});
      x.on('message',async(t,b)=>{R.last=Date.now();try{const[i,c]=td.decode(b).split('.');if(!c)return;const e=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(i)},R.sec.key,un64(c)))),o=R.docs.get(e.p);if(o&&o.v>=e.v)return;R.docs.set(e.p,{v:e.v,d:e.d===undefined?null:e.d});if(R.mine.has(e.p))R.keep();tell()}catch(z){}});
      return x})})();
  // prêt : un relais a répondu et les messages en attente sont tous arrivés
  R.ready=R.up.then(async()=>{while(!R.sub||Date.now()-R.last<600)await pause(80);R.ok=true;tell()});
  return R}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)Object.values(rooms).forEach(R=>R.cl.forEach(x=>{if(!x.connected)x.reconnect()}))});
const cut=p=>{const s=p.split('/');return[room(s[1]),s.slice(2).join('/')||'table']};
const snap=(p,e)=>({id:p.split('/').pop(),exists:!!(e&&e.d),data:()=>e&&e.d||undefined,metadata:{fromCache:false}});
function watch(R,read,cb){let last;const f=()=>{if(!R.ok)return;const[k,s]=read();if(k===undefined||k===last)return;last=k;cb(s)};R.subs.add(f);setTimeout(f);return()=>R.subs.delete(f)}
const db={
  doc(path){const[R,p]=cut(path);return{path,set:d=>R.put(p,d),delete:()=>R.put(p,null),
    async get(){await Promise.race([R.ready,pause(12000)]);for(let i=0;i<30&&!R.docs.has(p);i++)await pause(100);if(!R.sub)throw{code:'unavailable'};return snap(path,R.docs.get(p))},
    onSnapshot:cb=>watch(R,()=>{const e=R.docs.get(p);return e?[e.v,snap(path,e)]:[]},cb)}},
  collection(path){const[R,p]=cut(path),l=()=>[...R.docs].filter(([k,e])=>k.startsWith(p+'/')&&e.d);
    return{onSnapshot:cb=>watch(R,()=>{const a=l();return[a.map(([k,e])=>k+e.v).sort().join(),{docs:a.map(([k,e])=>snap(k,e))}]},cb)}}};
self.ReseauWeb={
  async start(){try{await load(ICI+'lib/mqtt-5.10.4.min.js')}catch(e){if(!CLOUD)throw e}return db},
  code(){const A='ABCDEFGHJKMNPQRSTUVWXYZ',r=crypto.getRandomValues(new Uint32Array(5));return[...r].map(x=>A[x%A.length]).join('')},
  async qr(el,url){if(!self.qrcode)await load(ICI+'lib/qrcode-1.4.4.js');const q=qrcode(0,'M');q.addData(url);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})},
  close(code){if(rooms[code])rooms[code].end()},
  // efface des relais mes anciennes tables
  async clean(keep){try{for(const k of Object.keys(localStorage))if(k.startsWith(LS)&&k!==LS+keep){const c=k.slice(LS.length),R=room(c);await Promise.race([R.ready,pause(8000)]);R.wipe();R.end()}}catch(e){}}
};
})();
