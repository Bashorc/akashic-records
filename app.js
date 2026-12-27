{const de=document.documentElement.lang!=='en',b=document.createElement('div');b.setAttribute('role','status');
b.style.cssText='position:fixed;left:12px;right:12px;bottom:76px;z-index:99;margin:auto;max-width:420px;padding:12px 14px;border-radius:10px;background:#1f1f1f;color:#fff;font:500 15px/1.4 system-ui,sans-serif;display:flex;gap:12px;align-items:center;justify-content:space-between;box-sizing:border-box';
const say=(x,act)=>{b.textContent=x;if(act){const k=document.createElement('button');k.type='button';k.textContent=de?'Anzeigen':'Show';k.style.cssText='min-height:44px;padding:0 14px;border:0;border-radius:8px;background:#fff;color:#111;font:inherit';k.onclick=()=>location.reload();b.append(k)}document.body.append(b);clearTimeout(say.t);if(!act)say.t=setTimeout(()=>b.remove(),6000)};
if('serviceWorker'in navigator){let first=!navigator.serviceWorker.controller,last=0;
navigator.serviceWorker.onmessage=({data:d})=>{if(d.all&&first)say((de?'Wird für offline gespeichert: ':'Saving for offline: ')+d.done+' / '+d.all);
if(d.ok&&d.first){first=false;say(de?'Fertig. Funktioniert jetzt auch ohne Internet.':'Done. Works without internet now.')}else if(d.ok&&d.neu)say(de?'Neue Karten sind da.':'New cards are here.',1)};
const ask=async()=>{if(Date.now()-last<6e4||!navigator.onLine)return;last=Date.now();(await navigator.serviceWorker.ready).active.postMessage('update')};
navigator.serviceWorker.register('sw.js').then(ask);addEventListener('online',ask);document.addEventListener('visibilitychange',()=>document.hidden||ask());navigator.storage?.persist?.()}}
