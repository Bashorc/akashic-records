{const de=document.documentElement.lang!=='en',b=document.createElement('div');b.setAttribute('role','status');
b.style.cssText='position:fixed;left:12px;right:12px;bottom:76px;z-index:99;margin:auto;max-width:420px;padding:12px 14px;border-radius:10px;background:#1f1f1f;color:#fff;font:500 15px/1.4 system-ui,sans-serif;display:flex;gap:12px;align-items:center;justify-content:space-between;box-sizing:border-box';
const say=(x,act)=>{b.textContent=x;if(act){const k=document.createElement('button');k.type='button';k.textContent=de?'Anzeigen':'Show';k.style.cssText='min-height:44px;padding:0 14px;border:0;border-radius:8px;background:#fff;color:#111;font:inherit';k.onclick=()=>location.reload();b.append(k)}document.body.append(b);clearTimeout(say.t);if(!act)say.t=setTimeout(()=>b.remove(),6000)};
if('serviceWorker'in navigator){let first=!navigator.serviceWorker.controller,last=0;
navigator.serviceWorker.onmessage=({data:d})=>{if(d.all&&first)say((de?'Wird für offline gespeichert: ':'Saving for offline: ')+d.done+' / '+d.all);
if(d.ok&&d.first){first=false;say(de?'Fertig. Funktioniert jetzt auch ohne Internet.':'Done. Works without internet now.')}else if(d.ok&&d.neu)say(de?'Neue Karten sind da.':'New cards are here.',1)};
const ask=async()=>{if(Date.now()-last<6e4||!navigator.onLine)return;last=Date.now();(await navigator.serviceWorker.ready).active.postMessage('update')};
navigator.serviceWorker.register('sw.js').then(ask);addEventListener('online',ask);document.addEventListener('visibilitychange',()=>document.hidden||ask());navigator.storage?.persist?.()}}

// Voice search, German and English. A browser listens in one language at a time, so every guess of the first try is compared
// with the German and the English names of all cards by sound; only if nothing fits does it listen once more in the other language.
// If the sound is close to a card but not clear, up to four cards are offered to tap. If nothing is close, it opens a Google search for the words it was surest of.
{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,V=window.akVoice,root=document.documentElement,L2=(d,e)=>root.lang==='en'?e:d;
if(V){
const MIC='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6"/></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>#mic{flex:none;display:grid;place-items:center;border-radius:12px;background:none;color:var(--text-primary)}.test #mic{display:none}
#vd{width:min(360px,calc(100vw - 32px));padding:22px 18px 16px;border:0;border-radius:16px;background:var(--bg,#fff);color:var(--text-primary,#111);text-align:center;font:inherit}#vd::backdrop{background:#0009}
#vd p{margin:0;line-height:1.4}#vm{font-size:19px;font-weight:600}#vh{min-height:1.4em;margin:6px 0 0!important;font-size:16px;color:var(--text-secondary,#555);overflow-wrap:anywhere}
#vb{display:grid;place-items:center;width:84px;height:84px;margin:16px auto;padding:0;border:0;border-radius:50%;background:#0072bd;color:#fff}#vb svg{width:38px;height:38px}#vd.on #vb{background:#b3261e;animation:vp 1.2s ease-in-out infinite}@keyframes vp{50%{box-shadow:0 0 0 12px #b3261e33}}
#vg{display:flex;align-items:center;justify-content:center;min-height:48px;margin:0 0 6px;padding:6px 14px;border:1px solid currentColor;border-radius:12px;color:inherit;font-weight:600;text-decoration:none;overflow-wrap:anywhere}#vg[hidden]{display:none}
#vp{display:grid;gap:8px;margin:14px 0 8px}#vp[hidden]{display:none}#vp button{min-height:50px;padding:8px 14px;border:0;border-radius:12px;background:#0072bd;color:#fff;font:inherit;font-size:17px;font-weight:600;overflow-wrap:anywhere}#vd.pk #vb{width:56px;height:56px;margin:10px auto}#vd.pk #vb svg{width:26px;height:26px}
#vx{min-height:44px;padding:0 20px;border:0;background:none;color:inherit;font:inherit;font-weight:600}</style>`);
const top=document.getElementById('top'),mic=document.createElement('button'),d=document.createElement('dialog');mic.id='mic';mic.type='button';mic.innerHTML=MIC;top.append(mic);
d.id='vd';d.innerHTML=`<p id="vm" role="status"></p><p id="vh"></p><div id="vp" hidden></div><button id="vb" type="button">${MIC}</button><a id="vg" hidden></a><button id="vx" type="button"></button>`;document.body.append(d);
const [vm,vh,vb,vx,vg,vp]=['vm','vh','vb','vx','vg','vp'].map(i=>document.getElementById(i));
const label=()=>{const x=L2('Sprachsuche','Voice search');mic.setAttribute('aria-label',x);d.setAttribute('aria-label',x);vb.setAttribute('aria-label',L2('Sprechen','Speak'));vx.textContent=L2('Abbrechen','Cancel')};label();new MutationObserver(label).observe(root,{attributeFilter:['lang']});
// how a word sounds, roughly: the same key for Zöliakie and celiac-like spellings, Kawasaki and "kawa saki"
const key=s=>V.norm(V.plain(s).normalize('NFKC')).replace(/\([^)]*\)/g,'').replace(/[^a-z0-9]/g,'').replace(/ph/g,'f').replace(/th/g,'t').replace(/sch|sh/g,'s').replace(/[ao]e/g,'e').replace(/ck|[cq]/g,'k').replace(/y|j/g,'i').replace(/z/g,'s').replace(/w/g,'v').replace(/(.)\1+/g,'$1');
const near=(a,b)=>{const m=Math.max(a.length,b.length);if(!m||Math.abs(a.length-b.length)>m*.4)return 0;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return 1-p[b.length]/m};
const RANK=['sick','drug','bug','symp','sign','algo','score','lab','ecg','organ','curve','ct','xr'],rank=i=>{const k=RANK.indexOf(i.g);return k<0?6:k};let N=null;
const names=()=>N??=V.items.map(i=>[i,[...new Set([...i.t,...[].concat(i.x?.w||[]).join(',').split(','),...V.enOf(i)].map(key).filter(k=>k.length>1))]]);
const FILL=/^(suche?n?( nach)?|zeig(e)?( mir)?|öffne|was ist|search( for)?|show( me)?|open|what is) (ein(e|en)? |die |der |das |the |an? )?/i;
// when only some of the words are found, one of them has to name a card ("Kawasaki"), not just turn up in many ("Syndrom") or in a text
let W=null;const own=w=>{if(!W){W={};for(const i of V.items)for(const x of new Set([...i.t,...V.enOf(i)].flatMap(t=>V.norm(V.plain(t)).split(/[^a-z0-9]+/))))W[x]=(W[x]||0)+1}return w.length>4&&W[w]>0&&W[w]<6};
// a corrected spelling counts only if every word still sounds like the spoken one: another disease with a similar name belongs on Google
const like=(a,b)=>{const A=a.split(/\s+/),B=V.norm(b).split(/\s+/);return near(key(a),key(b))>=.8&&(A.length!==B.length||A.every((w,j)=>near(key(w),key(B[j]))>=.65))};
// best card for a list of guesses: {id} when it is clear, {q} for the list of results, null when nothing fits
const match=G=>{const S=new Map();G.forEach((g,r)=>{const k=key(g);if(!k)return;for(const [i,K] of names()){let b=0;for(const n of K){const v=n===k?1:Math.min(n.length,k.length)<5?0:near(n,k);if(v>b)b=v}b-=r*.012;if(b>(S.get(i)||0))S.set(i,b)}});
const B=[...S].sort((a,b)=>b[1]-a[1]||rank(a[0])-rank(b[0])),[x,y]=B;
if(x&&x[1]>=.8&&(x[1]>=.94||!y||x[1]-y[1]>=.06))return{id:x[0].id};
for(const g of G)if(V.find(g).length)return{q:g};
if(x&&x[1]>=.8)return{id:x[0].id};
for(const g of G){const m=V.mend(g);if(m?.q&&(m.say==='part'?m.q.split(/\s+/).some(w=>own(w)&&V.norm(g).includes(w)):m.say!=='mean'||like(m.q,g)))return{q:m.q}}return null};
// Misheard names. How alike two words sound: swapped vowels and easily confused consonants (b/p, d/t, g/k, m/n, r/l) cost little
const ph=s=>V.norm(V.plain(s).normalize('NFKC')).replace(/\([^)]*\)/g,'').replace(/[^a-z0-9]/g,'').replace(/ph|v|w/g,'f').replace(/sch|sh|ch(?=[ei])/g,'s').replace(/chs|x/g,'ks').replace(/ch|ck|qu|[cq]/g,'k').replace(/ts|tz|z/g,'s').replace(/([tr])h/g,'$1').replace(/ee|ie|ea|y|j/g,'i').replace(/oo|ou/g,'u').replace(/[ao]e/g,'e').replace(/([aeiou])h/g,'$1').replace(/(.)\1+/g,'$1');
const AZ='0123456789abcdefghijklmnopqrstuvwxyz',VO=/[aeiou]/,PAIR='bp dt gk bf fp mn lr fs ks kt'.split(' '),SUB=[...AZ].map(x=>[...AZ].map(y=>x===y?0:VO.test(x)&&VO.test(y)?.35:PAIR.includes(x+y)||PAIR.includes(y+x)?.5:1)),GAP=[...AZ].map(x=>x==='h'?.2:VO.test(x)?.5:.8),code=s=>[...s].map(c=>AZ.indexOf(c));
const alike=(a,b)=>{const n=a.length,l=b.length,m=Math.max(n,l);if(Math.min(n,l)<4||Math.abs(n-l)>m*.4)return 0;let p=[0];for(let j=0;j<l;j++)p[j+1]=p[j]+GAP[b[j]];for(let i=0;i<n;i++){const g=GAP[a[i]],S=SUB[a[i]],c=[p[0]+g];let low=c[0];for(let j=0;j<l;j++){let v=p[j]+S[b[j]];if(p[j+1]+g<v)v=p[j+1]+g;if(c[j]+GAP[b[j]]<v)v=c[j]+GAP[b[j]];c[j+1]=v;if(v<low)low=v}if(low>m*.45)return 0;p=c}return 1-p[l]/m-(SUB[a[0]][b[0]]===1?.06:0)};
// words shared by many names say nothing about which card is meant
const GEN=/(^|[\s-])(morbus|syndrom[se]?|syndromes|disease|krankheit|zeichen|signs?|akute[rs]?|acute|chronische[rs]?|chronic|trias|triad|the|der|die|das)(?=$|[\s-])/gi,core=s=>{const c=s.replace(GEN,' ').replace(GEN,' ').trim();return ph(c).length>3?c:s};
let NS=null;const sounds=()=>NS??=V.items.map(i=>[i,[...new Set([...i.t,...[].concat(i.x?.w||[]).join(',').split(','),...V.enOf(i)].map(n=>ph(core(V.plain(n)))))].filter(k=>k.length>3).map(code)]);
// cards tapped after an earlier mishearing: the first tap puts the card on top, from the second on it opens by itself
let mem={};try{mem=JSON.parse(localStorage.akh||'{}')}catch{}
const learn=(G,id)=>{for(const g of G.slice(0,2)){const k=ph(g);if(k.length>3)mem[k]=[id,mem[k]?.[0]===id?mem[k][1]+1:1]}try{localStorage.akh=JSON.stringify(mem)}catch{}};
const SIDE=new Set('ecg ct xr organ curve score lab'.split(' '));
// the closest cards for all guesses together, best first
const close=G=>{const S=new Map(),A=new Map();G.forEach((g,r)=>{const c=core(g),w=c.split(/\s+/),put=(k,f)=>{const v=f-r*.01;if(k.length>3&&v>(A.get(k)||0))A.set(k,v)};put(ph(c),1);if(w.length>1)w.map(ph).filter(k=>k.length>5).forEach(k=>put(k,.92))});
const K=[...A].map(([k,f])=>[code(k),f]);for(const [i,N] of sounds()){let b=0;for(const n of N)for(const [k,f] of K)if(f>b){const v=alike(k,n)*f;if(v>b)b=v}if(b>.5&&(b>=.9||!SIDE.has(i.g)))S.set(i,b)}
G.forEach(g=>{const m=mem[ph(g)],i=m&&V.items.find(x=>x.id===m[0]);if(i)S.set(i,m[1]>1?2:1.01)});return[...S].sort((a,b)=>b[1]-a[1]||rank(a[0])-rank(b[0]))};
// what to do with spoken words: {id} opens a card, {q} shows the results, {pick} offers the closest cards, null means nothing is close
const hear=G=>{const C=close(G),x=C[0],top=x?.[1]||0,y=C.find(c=>c!==x&&!SIDE.has(c[0].g)),lead=top-(y?.[1]||0);if(top>1.5)return{id:x[0].id};
const m=top>1?null:match(G),own=m?.id?C.find(c=>c[0].id===m.id)?.[1]||0:0,said=m?.id&&names().some(([i,K])=>i.id===m.id&&G.some(g=>K.includes(key(g))));
if(m?.id&&(said||own>=.985||own&&own>=top))return m;
const long=G.some(g=>ph(core(g)).length>4);if(top<=1&&(long&&top>=.86&&lead>=.1||top>=.95&&lead>=.05))return{id:x[0].id};
if(m?.q&&G.includes(m.q)&&top<(/\s/.test(m.q)?.8:.84))return m;
const pick=C.filter(c=>c[1]>=Math.max(.68,Math.min(top,1)-.16)).slice(0,4).map(c=>c[0]);if(top<.7)return m;
if(m?.id&&!pick.some(i=>i.id===m.id))pick.splice(3,1,V.items.find(i=>i.id===m.id));return{pick}};
const ready=()=>new Promise(r=>{const f=()=>document.body.classList.contains('wait')?setTimeout(f,60):r();f()});
let rec=null,run=0;const other=l=>l==='de-DE'?'en-US':'de-DE';let first=root.lang==='en'?'en-US':'de-DE';
const idle=(a,b)=>{d.classList.remove('on');vm.textContent=a;vh.textContent=b||''};
// Google: a button as soon as the first try found no card, opened by itself after the second
// On Android it goes to the Google app like the button on the cards. Chrome may refuse that without a tap: if the app is still in front then, Google opens the normal way
const web=q=>'https://www.google.com/search?q='+encodeURIComponent(q),gapp=/\.github\.io$/.test(location.hostname)&&/Android.*Chrome\//.test(navigator.userAgent),out=u=>gapp?u.replace('https://www.google.com/search','intent://www.google.com/gasearch')+'#Intent;scheme=https;package=com.google.android.googlequicksearchbox;S.browser_fallback_url='+encodeURIComponent(u)+';end':u;
let heard=[],all=[],next='',timer=0;const noPick=()=>{vp.hidden=true;d.classList.remove('pk')},noGoogle=()=>{clearTimeout(timer);heard=[];all=[];next='';vg.hidden=true;noPick()};
const offer=()=>{const q=heard.reduce((a,b)=>b.c>a.c?b:a).q;vg.href=out(web(q));vg.textContent='Google: '+q;vg.hidden=false;return q};
// the closest cards to tap; the microphone below listens again, in the other language
const choose=(L,G,lang)=>{offer();next=other(lang);idle(L2('Meintest du?','Did you mean?'),L2('Gehört: ','Heard: ')+G[0]);d.classList.add('pk');vp.replaceChildren(...L.map(i=>{const b=document.createElement('button');b.type='button';b.textContent=V.plain(i.t[root.lang==='en'?0:1]||i.t[0]);b.onclick=()=>{learn(all,i.id);first=lang;d.close();V.nav(i.id)};return b}));vp.hidden=false};
const google=()=>{const q=offer();idle(L2('Keine Karte gefunden','No card found'),L2('Google wird geöffnet: ','Opening Google: ')+q);timer=setTimeout(()=>{location.href=vg.href;if(gapp)timer=setTimeout(()=>{if(d.open&&!document.hidden)location.href=web(q)},2000)},1200)};
addEventListener('pagehide',()=>d.close());document.addEventListener('visibilitychange',()=>{if(document.hidden&&!vg.hidden)d.close()});
const stop=()=>{run++;clearTimeout(timer);try{rec?.abort()}catch{}rec=null};
const listen=(lang,second)=>{stop();if(!second)noGoogle();if(!SR)return idle(L2('Dieser Browser kann keine Sprachsuche','This browser has no voice search'),L2('Bitte die App mit Chrome öffnen','Please open the app with Chrome'));const me=run,r=rec=new SR();let G=[],err='',sure=0;r.lang=lang;r.maxAlternatives=8;r.interimResults=true;r.continuous=false;
noPick();d.classList.add('on');vm.textContent=second?(lang==='en-US'?L2('Bitte noch einmal, jetzt auf Englisch','Once more please, now in English'):L2('Bitte noch einmal, jetzt auf Deutsch','Once more please, now in German')):L2('Ich höre: Deutsch oder Englisch','Listening: German or English');if(!second)vh.textContent='';
r.onresult=e=>{if(me!==run)return;const x=e.results[e.results.length-1];vh.textContent=x[0].transcript;sure=x[0].confidence||0;G=[...x].map(a=>a.transcript.trim().replace(/[.?!]+$/,'').replace(FILL,'')).filter(Boolean)};
r.onerror=e=>{err=e.error};
r.onend=async()=>{if(me!==run)return;d.classList.remove('on');
if(G.length){await ready();if(me!==run)return;heard.push({q:G[0],c:sure});all=[G[0],...all,...G.slice(1)];let m=hear(G);if(second&&(!m||m.pick))m=hear(all)||m;if(m?.pick)return choose(m.pick,G,lang);if(m){first=lang;d.close();return V.nav(m.id||'s:'+V.enc(m.q))}if(second)return google();offer();return listen(other(lang),true)}
if(heard.length)return google();
if(/not-allowed|service-not-allowed/.test(err))return idle(L2('Zum Sprechen auf das Mikrofon tippen','Tap the microphone to speak'),L2('Falls nichts passiert: Mikrofon für diese App erlauben','If nothing happens: allow the microphone for this app'));
if(err==='network')return idle(L2('Sprachsuche braucht Internet','Voice search needs internet'));
if(err==='audio-capture')return idle(L2('Kein Mikrofon gefunden','No microphone found'));
if(err==='language-not-supported'&&!second)return listen(other(lang),true);
idle(L2('Nichts gehört','Nothing heard'),L2('Zum Wiederholen auf das Mikrofon tippen','Tap the microphone to try again'))};
try{r.start()}catch{idle(L2('Zum Sprechen auf das Mikrofon tippen','Tap the microphone to speak'))}};
const open=()=>{if(!d.open)d.showModal();listen(first)};
mic.onclick=open;vb.onclick=()=>d.classList.contains('on')?rec?.stop():next?listen(next,true):listen(first);vx.onclick=()=>d.close();d.onclose=()=>{stop();noGoogle()};
// started from the shortcut on the app icon
if(new URLSearchParams(location.search).has('voice')){history.replaceState(history.state,'',location.pathname+location.hash);ready().then(open)}
// text shared from another app (Android's share menu, see share_target in the manifest): opens the card it names, or else the search.
// Browsers add quotes and the page address to a shared selection. In a longer text the longest card name in it counts
const P=new URLSearchParams(location.search),bare=x=>(x||'').replace(/https?:\/\/\S+/g,' ').replace(/["“”„«»]/g,' ').replace(/\s+/g,' ').trim(),got=['text','title','url'].map(k=>bare(P.get(k))).find(Boolean);
const words=x=>' '+V.norm(V.plain(x).normalize('NFKC')).replace(/[^a-z0-9]+/g,' ').trim()+' ';
const within=x=>{const t=words(x);let id='',n=4;for(const i of V.items)for(const y of new Set([...i.t,...[].concat(i.x?.w||[]).join(',').split(','),...V.enOf(i)])){const w=words(y.replace(/\([^)]*\)/g,''));if(w.length>n+1&&t.includes(w)){id=i.id;n=w.length-1}}return id};
if(['text','title','url'].some(k=>P.has(k))){history.replaceState(history.state,'',location.pathname+location.hash);if(got)ready().then(()=>{const q=got.replace(/^[\s.,;:!?()]+|[\s.,;:!?()]+$/g,'').slice(0,400),many=q.split(' ').length>4,m=many?null:match([q]),id=m?.id||within(q);V.nav(id||'s:'+V.enc(m?.q||(many?q.split(' ').slice(0,4).join(' '):q)))})}
Object.assign(window.akVoice,{match,hear,close})}}
