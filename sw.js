// Keeps the whole compendium on the phone. files.json lists every file with its hash: only changed files are loaded again,
// and the new version is used once all of its files are there.
const C='akashic',META='./__state';
const list=async()=>{const r=await fetch('files.json',{cache:'no-store'});if(!r.ok)throw 0;return r.json()};
const state=async c=>{const r=await c.match(META);return r?r.json():{v:'',files:{}}};
let busy=null;
const update=()=>busy??=(async()=>{const n=await list(),c=await caches.open(C),o=await state(c);if(n.v===o.v)return{v:n.v,neu:0};
const T=Object.keys(n.files).filter(f=>n.files[f]!==o.files[f]),got=await caches.open(C+'-next');let i=0,done=0;
const say=async()=>{for(const w of await self.clients.matchAll({includeUncontrolled:true}))w.postMessage({done,all:T.length})};
await Promise.all([...Array(6)].map(async()=>{while(i<T.length){const f=T[i++],k=f+'?h='+n.files[f];if(!await got.match(k)){const r=await fetch(k,{cache:'no-store'});if(!r.ok)throw Error(f);await got.put(k,r)}if(++done%10===0||done===T.length)await say()}}));
for(const f of T)await c.put(f,await got.match(f+'?h='+n.files[f]));for(const f in o.files)if(!n.files[f])await c.delete(f);
await c.put(META,new Response(JSON.stringify(n)));await caches.delete(C+'-next');return{v:n.v,neu:o.v?T.length:0,first:!o.v}})().finally(()=>busy=null);
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='update')e.waitUntil(update().then(r=>e.source.postMessage({...r,ok:1}),()=>e.source.postMessage({ok:0})))});
// phone browsers ask for sounds in parts
const part=async(r,q)=>{const m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!m)return r;const b=await r.arrayBuffer(),a=+m[1],z=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}})};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),S=self.registration.scope;if(e.request.method!=='GET'||!u.href.startsWith(S)||u.pathname.endsWith('/files.json'))return;
const p=u.href.slice(S.length).split(/[?#]/)[0]||'index.html';e.respondWith((async()=>{const r=u.search.includes('h=')?null:await (await caches.open(C)).match(p);return r?part(r,e.request):fetch(e.request)})())});
