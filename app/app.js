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
// If that finds no card either, it opens a Google search for the words it was surest of.
{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,V=window.akVoice,root=document.documentElement,L2=(d,e)=>root.lang==='en'?e:d;
if(V){
const MIC='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6"/></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>#mic{flex:none;display:grid;place-items:center;border-radius:12px;background:none;color:var(--text-primary)}.test #mic{display:none}
#vd{width:min(360px,calc(100vw - 32px));padding:22px 18px 16px;border:0;border-radius:16px;background:var(--bg,#fff);color:var(--text-primary,#111);text-align:center;font:inherit}#vd::backdrop{background:#0009}
#vd p{margin:0;line-height:1.4}#vm{font-size:19px;font-weight:600}#vh{min-height:1.4em;margin:6px 0 0!important;font-size:16px;color:var(--text-secondary,#555);overflow-wrap:anywhere}
#vb{display:grid;place-items:center;width:84px;height:84px;margin:16px auto;padding:0;border:0;border-radius:50%;background:#0072bd;color:#fff}#vb svg{width:38px;height:38px}#vd.on #vb{background:#b3261e;animation:vp 1.2s ease-in-out infinite}@keyframes vp{50%{box-shadow:0 0 0 12px #b3261e33}}
#vg{display:flex;align-items:center;justify-content:center;min-height:48px;margin:0 0 6px;padding:6px 14px;border:1px solid currentColor;border-radius:12px;color:inherit;font-weight:600;text-decoration:none;overflow-wrap:anywhere}#vg[hidden]{display:none}
#vx{min-height:44px;padding:0 20px;border:0;background:none;color:inherit;font:inherit;font-weight:600}</style>`);
const top=document.getElementById('top'),mic=document.createElement('button'),d=document.createElement('dialog');mic.id='mic';mic.type='button';mic.innerHTML=MIC;top.append(mic);
d.id='vd';d.innerHTML=`<p id="vm" role="status"></p><p id="vh"></p><button id="vb" type="button">${MIC}</button><a id="vg" hidden></a><button id="vx" type="button"></button>`;document.body.append(d);
const [vm,vh,vb,vx,vg]=['vm','vh','vb','vx','vg'].map(i=>document.getElementById(i));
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
const ready=()=>new Promise(r=>{const f=()=>document.body.classList.contains('wait')?setTimeout(f,60):r();f()});
let rec=null,run=0;const other=l=>l==='de-DE'?'en-US':'de-DE';let first=root.lang==='en'?'en-US':'de-DE';
const idle=(a,b)=>{d.classList.remove('on');vm.textContent=a;vh.textContent=b||''};
// Google: a button as soon as the first try found no card, opened by itself after the second
// On Android it goes to the Google app like the button on the cards. Chrome may refuse that without a tap: if the app is still in front then, Google opens the normal way
const web=q=>'https://www.google.com/search?q='+encodeURIComponent(q),gapp=/\.github\.io$/.test(location.hostname)&&/Android.*Chrome\//.test(navigator.userAgent),out=u=>gapp?u.replace('https://www.google.com/search','intent://www.google.com/gasearch')+'#Intent;scheme=https;package=com.google.android.googlequicksearchbox;S.browser_fallback_url='+encodeURIComponent(u)+';end':u;
let heard=[],timer=0;const noGoogle=()=>{clearTimeout(timer);heard=[];vg.hidden=true};
const offer=()=>{const q=heard.reduce((a,b)=>b.c>a.c?b:a).q;vg.href=out(web(q));vg.textContent='Google: '+q;vg.hidden=false;return q};
const google=()=>{const q=offer();idle(L2('Keine Karte gefunden','No card found'),L2('Google wird geöffnet: ','Opening Google: ')+q);timer=setTimeout(()=>{location.href=vg.href;if(gapp)timer=setTimeout(()=>{if(d.open&&!document.hidden)location.href=web(q)},2000)},1200)};
addEventListener('pagehide',()=>d.close());document.addEventListener('visibilitychange',()=>{if(document.hidden&&!vg.hidden)d.close()});
const stop=()=>{run++;clearTimeout(timer);try{rec?.abort()}catch{}rec=null};
const listen=(lang,second)=>{stop();if(!second)noGoogle();if(!SR)return idle(L2('Dieser Browser kann keine Sprachsuche','This browser has no voice search'),L2('Bitte die App mit Chrome öffnen','Please open the app with Chrome'));const me=run,r=rec=new SR();let G=[],err='',sure=0;r.lang=lang;r.maxAlternatives=8;r.interimResults=true;r.continuous=false;
d.classList.add('on');vm.textContent=second?(lang==='en-US'?L2('Bitte noch einmal, jetzt auf Englisch','Once more please, now in English'):L2('Bitte noch einmal, jetzt auf Deutsch','Once more please, now in German')):L2('Ich höre: Deutsch oder Englisch','Listening: German or English');if(!second)vh.textContent='';
r.onresult=e=>{if(me!==run)return;const x=e.results[e.results.length-1];vh.textContent=x[0].transcript;sure=x[0].confidence||0;G=[...x].map(a=>a.transcript.trim().replace(/[.?!]+$/,'').replace(FILL,'')).filter(Boolean)};
r.onerror=e=>{err=e.error};
r.onend=async()=>{if(me!==run)return;d.classList.remove('on');
if(G.length){await ready();if(me!==run)return;const m=match(G);if(m){first=lang;d.close();return V.nav(m.id||'s:'+V.enc(m.q))}heard.push({q:G[0],c:sure});if(second)return google();offer();return listen(other(lang),true)}
if(heard.length)return google();
if(/not-allowed|service-not-allowed/.test(err))return idle(L2('Zum Sprechen auf das Mikrofon tippen','Tap the microphone to speak'),L2('Falls nichts passiert: Mikrofon für diese App erlauben','If nothing happens: allow the microphone for this app'));
if(err==='network')return idle(L2('Sprachsuche braucht Internet','Voice search needs internet'));
if(err==='audio-capture')return idle(L2('Kein Mikrofon gefunden','No microphone found'));
if(err==='language-not-supported'&&!second)return listen(other(lang),true);
idle(L2('Nichts gehört','Nothing heard'),L2('Zum Wiederholen auf das Mikrofon tippen','Tap the microphone to try again'))};
try{r.start()}catch{idle(L2('Zum Sprechen auf das Mikrofon tippen','Tap the microphone to speak'))}};
const open=()=>{if(!d.open)d.showModal();listen(first)};
mic.onclick=open;vb.onclick=()=>d.classList.contains('on')?rec?.stop():listen(first);vx.onclick=()=>d.close();d.onclose=()=>{stop();noGoogle()};
// started from the shortcut on the app icon
if(new URLSearchParams(location.search).has('voice')){history.replaceState(history.state,'',location.pathname+location.hash);ready().then(open)}
// text shared from another app (Android's share menu, see share_target in the manifest): opens the card it names, or else the search.
// Browsers add quotes and the page address to a shared selection. In a longer text the longest card name in it counts
const P=new URLSearchParams(location.search),bare=x=>(x||'').replace(/https?:\/\/\S+/g,' ').replace(/["“”„«»]/g,' ').replace(/\s+/g,' ').trim(),got=['text','title','url'].map(k=>bare(P.get(k))).find(Boolean);
const words=x=>' '+V.norm(V.plain(x).normalize('NFKC')).replace(/[^a-z0-9]+/g,' ').trim()+' ';
const within=x=>{const t=words(x);let id='',n=4;for(const i of V.items)for(const y of new Set([...i.t,...[].concat(i.x?.w||[]).join(',').split(','),...V.enOf(i)])){const w=words(y.replace(/\([^)]*\)/g,''));if(w.length>n+1&&t.includes(w)){id=i.id;n=w.length-1}}return id};
if(['text','title','url'].some(k=>P.has(k))){history.replaceState(history.state,'',location.pathname+location.hash);if(got)ready().then(()=>{const q=got.replace(/^[\s.,;:!?()]+|[\s.,;:!?()]+$/g,'').slice(0,400),many=q.split(' ').length>4,m=many?null:match([q]),id=m?.id||within(q);V.nav(id||'s:'+V.enc(m?.q||(many?q.split(' ').slice(0,4).join(' '):q)))})}
window.akVoice.match=match}}
