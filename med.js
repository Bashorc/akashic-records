// med-drawings: teaching drawings for medicine. Usage: README.md
(()=>{
const CSS=`.ek{--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;font-size:14px;line-height:1.35}
[data-mode="dark"] .ek{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.ek .b{--o:#878787;margin-bottom:12px;border:0.5px solid var(--border-strong);border-radius:8px;overflow:hidden}
.ek .h{position:relative;padding:6px 10px;background:var(--bg-neutral);color:var(--text-primary)}
.ek .h b{font-weight:500;margin-right:6px}
.ek .path{--o:#7F77DD}.ek .path .h{background:var(--p);color:var(--pt)}
.ek .sign{--o:#1D9E75}.ek .sign .h{background:var(--t1);color:var(--tt)}
.ek .rx{--o:#378ADD}.ek .rx .h{background:var(--bg-accent);color:var(--text-accent)}
.ek .flag{--o:#E24B4A}.ek .flag .h{background:var(--bg-danger);color:var(--text-danger)}
.ek .ex{color:var(--a)}
.ek svg{display:block;width:100%;height:auto}
.cv{--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;font-size:14px;line-height:1.35}
[data-mode="dark"] .cv{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.cv .b{--o:#878787;margin-bottom:6px;border:0.5px solid var(--border-strong);border-radius:8px;overflow:hidden}
.cv .h{position:relative;display:flex;gap:6px;padding:4px 10px;background:var(--bg-neutral);color:var(--text-primary)}
.cv .h b{font-weight:500}
.cv .h span{flex:1;min-width:0}
.cv .h i{font-style:normal}.cv .v{font-size:18px;line-height:1;font-weight:500}
.cv .path{--o:#7F77DD}.cv .path .h{background:var(--p);color:var(--pt)}
.cv .sign{--o:#1D9E75}.cv .sign .h{background:var(--t1);color:var(--tt)}
.cv .rx{--o:#378ADD}.cv .rx .h{background:var(--bg-accent);color:var(--text-accent)}
.cv .flag{--o:#E24B4A}.cv .flag .h{background:var(--bg-danger);color:var(--text-danger)}
.cv .ex{color:var(--a)}
.cv svg{display:block;width:100%}
.cv input{display:block;width:100%;height:28px;margin:0;accent-color:var(--text-primary)}
.cv .r{font-size:13px;text-align:center;color:var(--text-secondary)}
.cv .r b{font-weight:500;color:var(--text-primary)}
.bm{--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;position:relative;display:flex;gap:16px;align-items:flex-start;font-size:14px;line-height:1.35}
[data-mode="dark"] .bm{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.bm .fig{flex:0 0 44%;color:var(--text-secondary)}
.bm svg{display:block;width:100%;height:auto}
.bm .ln{position:absolute;inset:0;height:100%;pointer-events:none}
.bm .ls{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.bm.wide{display:block}
.bm.wide .ls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:12px}
.bm .b{--o:#878787;padding:6px 10px;border-radius:8px;background:var(--bg-neutral);color:var(--text-primary);overflow-wrap:break-word}
.bm .b b{display:block;font-weight:500}
.bm .path{--o:#7F77DD;background:var(--p);color:var(--pt)}
.bm .sign{--o:#1D9E75;background:var(--t1);color:var(--tt)}
.bm .rx{--o:#378ADD;background:var(--bg-accent);color:var(--text-accent)}
.bm .flag{--o:#E24B4A;background:var(--bg-danger);color:var(--text-danger)}
.bm .ex{color:var(--a)}
.mm{--l:var(--border-stronger);--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;font-size:14px;line-height:1.45}
[data-mode="dark"] .mm{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.mm .root{display:inline-block;padding:10px 16px;border:1px solid var(--l);border-radius:12px;font-weight:500;font-size:16px}
.mm ul{list-style:none;margin:0 0 0 18px;padding:0;border-left:1px solid var(--l)}
.mm li{position:relative;padding:12px 0 0 20px}
.mm li::before{content:"";position:absolute;left:0;top:30px;width:20px;border-top:1px solid var(--l)}
.mm .b{padding:8px 12px;border-radius:8px;background:var(--bg-neutral);color:var(--text-primary)}
.mm .b b{display:block;font-weight:500}
.mm .path{background:var(--p);color:var(--pt)}
.mm .sign{background:var(--t1);color:var(--tt)}
.mm .rx{background:var(--bg-accent);color:var(--text-accent)}
.mm .flag{background:var(--bg-danger);color:var(--text-danger)}
.mm .ex{color:var(--a);font-size:16px}
.mm .r{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mm .f{margin:12px 0 4px;font-size:13px;color:var(--text-secondary)}.mm .f~.b{margin-bottom:6px}.mm .r .b{overflow-wrap:break-word}
.bm .b b:empty{display:none}.tst .tm{margin-top:12px}.tst i.ex{font-style:normal}
.tst .key{margin-top:12px;font-size:12px;line-height:1.5;color:var(--text-secondary)}.tst .key a{color:var(--text-accent)}
.tst.on .q{position:relative;cursor:pointer}.tst.on .key,.tst.on .r.rd{visibility:hidden}
.strip.on .q:not(.show) .h{background:var(--bg-neutral);color:var(--text-secondary)}.strip.on .q:not(.show) .h>:not(.v),.strip.on .q:not(.show) .m{visibility:hidden}
.strip.on .q:not(.show) .h::after{content:attr(data-h);position:absolute;left:10px;top:4px;font-size:13px}
.card.on .q:not(.show) .c{visibility:hidden}.card.on .q:not(.show)::after{content:attr(data-h);position:absolute;left:10px;top:calc(6px + 1.35em);font-size:13px}
.card.on .q.nt:not(.show)::after{top:6px}.card.on .r .q:not(.show)::after{content:"?";top:8px}
.flow+.tm{margin-top:14px}.tst.on .q:not(.show) .label{visibility:hidden}`;
const A={I:0,II:60,III:120,aVR:-150,aVL:-30,aVF:90},limb=(ax,n='I II III aVR aVL aVF')=>n.split(' ').map(n=>({n,ax,s:230,rr:900}));
const V=[[0,0],[55,.35],[100,1.15],[165,0]],W=[[0,0],[75,1],[150,.1],[215,-.55],[330,0]],tdp=(s,n)=>[...Array(n)].map((_,i)=>({at:s+i*230,p:0,q:[[0,0],[75,1],[160,-.25],[230,0]],x:[],z:Math.sin((i+.7)*.62)}));

const AB={PR:['start of P to start of QRS','Beginn P bis Beginn QRS','PR interval ECG'],PQ:['start of P to start of QRS','Beginn P bis Beginn QRS','PQ-Zeit EKG'],QTc:['QT corrected for heart rate','frequenzkorrigierte QT-Zeit','QTc Bazett'],VT:['ventricular tachycardia','ventrikuläre Tachykardie','ventricular tachycardia ECG'],AVNRT:['AV nodal re-entrant tachycardia','AV-Knoten-Reentrytachykardie','AVNRT ECG'],WPW:['Wolff-Parkinson-White','Wolff-Parkinson-White','WPW ECG'],STEMI:['ST elevation myocardial infarction','ST-Hebungsinfarkt','STEMI ECG'],RR:['distance between two R waves','Abstand zweier R-Zacken','RR interval ECG'],
HBsAg:['surface antigen','Oberflächenantigen','HBsAg hepatitis B'],HBeAg:['e antigen','e-Antigen','HBeAg hepatitis B'],'Anti-HBc':['antibody against the core antigen','Antikörper gegen das Core-Antigen','anti-HBc window period'],'Anti-HBs':['antibody against the surface antigen','Antikörper gegen das Oberflächenantigen','anti-HBs immunity'],VCA:['viral capsid antigen','Kapsidantigen','EBV VCA'],EBNA:['EBV nuclear antigen','EBV-Kernantigen','EBNA EBV'],EA:['early antigen','Early Antigen','EBV early antigen'],'CK-MB':['creatine kinase, heart type','Kreatinkinase, Herztyp','CK-MB infarction'],LDH:['lactate dehydrogenase','Laktatdehydrogenase','LDH infarction'],CRP:['C-reactive protein','C-reaktives Protein','CRP kinetics'],FSH:['follicle-stimulating hormone','follikelstimulierendes Hormon','FSH cycle'],LH:['luteinising hormone','luteinisierendes Hormon','LH surge'],NPH:['neutral protamine Hagedorn','Neutrales Protamin Hagedorn','NPH insulin'],
NKCC2:['sodium-potassium-chloride cotransporter','Natrium-Kalium-Chlorid-Kotransporter','NKCC2 thick ascending limb'],NCC:['sodium-chloride cotransporter','Natrium-Chlorid-Kotransporter','NCC distal tubule'],SGLT2:['sodium-glucose cotransporter 2','Natrium-Glukose-Kotransporter 2','SGLT2 inhibitor'],QT:['start of QRS to end of T','Beginn QRS bis Ende T','QT interval ECG']};
const HINT=[['Test me','Show all','Say it, then tap'],['Teste mich','Alles zeigen','Erst sagen, dann tippen']];
const one=(v,de)=>Array.isArray(v)?v[de]:v??'',star=s=>String(s).replace(/★/g,'<i class="ex" role="img" aria-label="★">★</i>'),link=(q,t)=>`<a href="https://www.google.com/search?q=${encodeURIComponent(q)}">${t}</a>`;
// frame, abbreviation key and self-test, the same for every drawing
const frame=(cls,kind,o)=>{if(!document.getElementById('md-css')){const s=document.createElement('style');s.id='md-css';s.textContent=CSS;document.head.append(s)}
const de=o.lang==='de'?1:0,tx=o.buttons||HINT[de],host=o.el||document.getElementById('md'),root=document.createElement('div');root.className='tst '+kind;
if(o.title&&!host.querySelector('.sr-only'))host.insertAdjacentHTML('beforeend',`<h2 class="sr-only">${o.title}</h2>`);
root.innerHTML=`<div class="${cls}"></div><button class="tm" type="button">${tx[0]}</button><div class="key"></div>`;host.append(root);return{de,tx,root,box:root.firstChild}};
const key=(f,o,note)=>{const tn=[],w=document.createTreeWalker(f.box,4);while(w.nextNode())tn.push(w.currentNode.data);const own=o.key||{},t=tn.join(' | '),all=Object.keys(AB).filter(k=>!(k in own)&&new RegExp(`(^|[^\\wÄÖÜäöü-])${k}(?![\\wäöü]|-?[A-Z]{2})`,'').test(t)).map(k=>[k,AB[k][f.de],AB[k][2]]).concat(Object.entries(own).map(([k,x])=>[k,x,k+' '+x]));
f.root.querySelector('.key').innerHTML=[all.map(([k,x,q])=>link(q,k)+' = '+x).join('; '),one(o.note,f.de),one(note,f.de)].filter(Boolean).join('. ').replace(/\.\. /g,'. ')};
const quiz=(f,boxes,mix)=>{const tm=f.root.querySelector('.tm'),show=(b,v)=>{b.classList.toggle('show',v);b.setAttribute('aria-expanded',v)};
boxes.forEach(b=>{(b.querySelector('.h')||b).dataset.h=f.tx[2]});
tm.onclick=()=>{const on=f.root.classList.toggle('on');tm.textContent=f.tx[+on];(on&&mix?[...boxes].sort(()=>Math.random()-.5):boxes).forEach(b=>{if(mix)b.parentNode.append(b);b.classList.toggle('q',on);if(on){b.setAttribute('tabindex','0');b.setAttribute('role','button');show(b,false)}else{b.classList.remove('show');['tabindex','role','aria-expanded'].forEach(a=>b.removeAttribute(a))}})};
const tap=e=>{const b=e.target.closest('.q');if(b&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();show(b,!b.classList.contains('show'))}};
f.root.addEventListener('click',tap);f.root.addEventListener('keydown',tap)};
const cards=S=>S.map(s=>`<div class="b ${s.k||''}${s.t?'':' nt'}" data-o="${s.o||''}"${s.at?` data-at="${s.at}"`:''}><b>${s.t||''}</b><span class="c">${star(s.c||'')}</span></div>`).join('');

// ECG strips
const ecg=o=>{const f=frame('ek','strip',o),ek=f.box,S=o.S.map(s=>{if(typeof s==='string')s={use:s};const p=s.use?MED.ecg[s.use]:{};if(!p)throw Error('no ECG called '+s.use);const x={...p,...s};return{...x,t:one(x.t,f.de),c:star(one(x.c,f.de)),m:x.m&&x.m.map(q=>[q[0],q[1],one(q[2],f.de)])}}),D=o.D||Math.max(...S.map(s=>s.D||2800));
const def={n:'II',rr:800,s:360,pr:160,p:.12,q:[[0,0],[14,-.08],[40,1],[64,-.2],[90,0]],st:0,T:.3,w:170,qt:380,u:0,z:1};
const base={fib:t=>.045*Math.sin(t/27)+.035*Math.sin(t/19+1)+.02*Math.sin(t/12+2),flutter:t=>{const x=t%200/200;return x<.7?-.4*x:-.28*(1-x)/.3},vf:t=>.42*Math.sin(t/38)*(.6+.4*Math.sin(t/330))+.24*Math.sin(t/29+1)+.2*Math.sin(t/61+2)};
const val=(k,t)=>{const n=k.length-1;if(t<=k[0][0]||t>=k[n][0])return 0;let i=1;while(k[i][0]<t)i++;const s=j=>(k[j][1]-k[j-1][1])/(k[j][0]-k[j-1][0]),m=j=>j<1||j>=n||s(j)*s(j+1)<=0?0:2*s(j)*s(j+1)/(s(j)+s(j+1)),[a,b]=k[i-1],[c,d]=k[i],h=c-a,u=(t-a)/h;return(2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*h*m(i-1)+(3*u*u-2*u**3)*d+(u**3-u*u)*h*m(i)};
const waves=(o,L)=>{o={...def,...o};if(o.ax!==undefined){const c=g=>Math.cos((g-A[o.n])*Math.PI/180)*(o.n[0]==='a'?.87:1);Object.assign(o,{p:.1*c(50),T:.22*c(o.ax*.6+15),q:[[0,0],[14,.08*c(o.ax+148)],[40,.68*c(o.ax+8)],[66,.16*c(o.ax-122)],[90,0]]})}
const r=(o.r||[...Array(Math.ceil(L/o.rr)+1)].map((_,i)=>o.s+i*o.rr)).map(e=>({...o,...(e.at===undefined?{at:e}:e)})),out=[];
r.forEach(b=>{const d=b.q.at(-1)[0];out.push([b.at,(b.x?[...b.q,...b.x]:[...b.q.slice(0,-1),[d,b.st],[Math.max(b.qt-b.w,d+8),b.st],[b.qt-b.w*.4,b.T],[b.qt,0]]).map(([t,v])=>[t,v*b.z])]);if(b.u)out.push([b.at+b.qt+10,[[0,0],[70,b.u],[160,0]]])});
(o.P||r.filter(b=>b.p).map(b=>b.at-b.pr)).forEach(t=>out.push([t,o.pk||[[0,0],[45,o.p],[90,0]]]));
return{o,r,f:t=>out.reduce((s,[a,k])=>s+val(k,t-a),0)+(o.f?base[o.f](t):0)}};
const draw=()=>{const W=ek.clientWidth-1,k=W/D,mm=40*k,mv=10*mm;[...ek.querySelectorAll('.b')].forEach(b=>{const s=S[b.dataset.i],c=s.cols||1,L=D/c,w=s.leads.map(o=>waves(o,L)),R=Math.ceil(w.length/c),pts=w.map(x=>[...Array(Math.floor(L/4)+1)].map((_,i)=>x.f(i*4))),all=pts.flat(),
hi=Math.ceil(Math.max(.4,...all)*10+1.5)/10,lo=Math.floor(Math.min(-.2,...all)*10-1.5)/10,H=(hi-lo)*mv,foot=s.m?20:0,col=getComputedStyle(b).getPropertyValue('--o'),e=(n,a,t='')=>{const x=Object.entries(a).map(([q,v])=>`${q}="${v}"`).join(' ');return`<${n} ${x}>${t}</${n}>`};
let g='',big='',out='';for(let i=0;i*mm<=W;i++){const l=`M${i*mm} 0V${R*H}`;i%5?g+=l:big+=l}
for(let j=0;j<R;j++)for(let v=Math.round(lo*10);v<=Math.round(hi*10);v++){const l=`M0 ${j*H+(hi-v/10)*mv}H${W}`;v%5?g+=l:big+=l}
out+=e('path',{d:g,style:'fill:none;stroke:#E24B4A;stroke-opacity:.16;stroke-width:.6'})+e('path',{d:big,style:'fill:none;stroke:#E24B4A;stroke-opacity:.38;stroke-width:.7'});
(s.m||[]).forEach(([n,i,t])=>{const o=w[0].o,q=w[0].r[i]||o;let a,z;if(typeof n==='number'){a=n;z=i}else{const d=q.q.at(-1)[0],T=q.x?.length?q.x.at(-1)[0]:q.qt;[a,z]={PR:[q.at-q.pr,q.at],QRS:[q.at,q.at+d],QT:[q.at,q.at+T],RR:[q.at,w[0].r[i+1]?.at]}[n];t=t||`${n==="PR"&&f.de?"PQ":n} ${Math.round(z-a)} ms`}
const x=a*k,X=z*k,y=R*H+4,l=t.length*6.4/2;out+=e('g',{class:'m'},e('rect',{x,y:0,width:X-x,height:R*H,style:`fill:${col};fill-opacity:.2`})+e('path',{d:`M${x} ${y-4}V${y}H${X}V${y-4}`,style:`fill:none;stroke:${col};stroke-width:1.5`})+e('text',{x:Math.min(Math.max((x+X)/2,l+4),W-l-4),y:y+13,'text-anchor':'middle',style:`fill:var(--text-primary);font-size:12px`},t))});
w.forEach((x,i)=>{const X0=i%c*L*k,Y0=Math.floor(i/c)*H;out+=e('path',{d:'M'+pts[i].map((v,j)=>`${(X0+j*4*k).toFixed(1)} ${(Y0+(hi-v)*mv).toFixed(1)}`).join('L'),style:'fill:none;stroke:var(--text-primary);stroke-width:1.4;stroke-linejoin:round'})+e('text',{x:X0+5,y:Y0+13,style:'fill:var(--text-secondary);font-size:12px;font-weight:500;paint-order:stroke;stroke:var(--surface-1);stroke-width:3px'},x.o.n)});
b.querySelector('svg').outerHTML=e('svg',{viewBox:`0 0 ${W} ${R*H+foot}`,'aria-hidden':'true'},out)})};
ek.innerHTML=S.map((s,i)=>`<div class="b ${s.k||''}" data-i="${i}"><div class="h"><b>${s.t}</b><span>${s.c||''}</span></div><svg></svg></div>`).join('');
draw();let last=ek.clientWidth;new ResizeObserver(()=>{if(ek.clientWidth!==last){last=ek.clientWidth;draw()}}).observe(ek);
key(f,o,["Drawn to scale: 1 small box = 40 ms and 0.1 mV. A teaching drawing, not a patient’s ECG","Maßstäblich: 1 kleines Kästchen = 40 ms und 0,1 mV. Lehrzeichnung, kein Patienten-EKG"]);quiz(f,[...ek.children],1);return f.root};

// curves over time, one lane per marker
const curves=(o,extra)=>{if(typeof o==='string')o={use:o,...extra};const p=o.use?MED.curves[o.use]:{};if(!p)throw Error('no course called '+o.use);o={...p,...o};const f=frame('cv','strip',o),cv=f.box,X=o.X.map(x=>[x[0],String(one(x[1],f.de))]),U=one(o.U,f.de),AT=o.AT??null,H=o.H||42,P=(o.P||[]).map(q=>[q[0],q[1],one(q[2],f.de),q[3],one(q[4],f.de)]),S=o.S.map(s=>({...s,t:one(s.t,f.de),c:star(one(s.c,f.de))}));
const NS='http://www.w3.org/2000/svg',n=X.length-1,pos=t=>{let i=1;while(i<n&&t>X[i][0])i++;const a=X[i-1][0];return Math.max(0,Math.min(1,(i-1+(t-a)/(X[i][0]-a))/n))};
const val=(k,t)=>{const n=k.length-1;if(t<=k[0][0])return k[0][1];if(t>=k[n][0])return k[n][1];let i=1;while(k[i][0]<t)i++;const s=j=>(k[j][1]-k[j-1][1])/(k[j][0]-k[j-1][0]),m=j=>j<1||j>=n||s(j)*s(j+1)<=0?0:2*s(j)*s(j+1)/(s(j)+s(j+1)),[a,b]=k[i-1],[c,d]=k[i],h=c-a,u=(t-a)/h;return(2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*h*m(i-1)+(3*u*u-2*u**3)*d+(u**3-u*u)*h*m(i)};
const Y=S.map(s=>{const m=s.max||Math.max(...s.y.map(p=>p[1]))||1,k=s.y.map(([t,v])=>[pos(t),v/m]);return{m,f:p=>val(k,p)}});
cv.innerHTML='<svg class="p"></svg><div>'+S.map((s,i)=>`<div class="b ${s.k||''}" data-i="${i}"><div class="h"><b>${s.t}</b><span>${s.c||''}</span><i class="v"></i></div><svg></svg></div>`).join('')+'</div><svg class="a"></svg>'+(AT==null?'':`<input type="range" max="1000" value="${pos(AT)*1000}" aria-label="${U}"><div class="r rd" aria-live="polite"></div>`);
const ls=cv.children[1],boxes=[...ls.children],inp=cv.querySelector('input');
const draw=()=>{const W=cv.clientWidth,x=p=>9+(W-18)*p,T=(x,y,t,s='')=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:12px;fill:var(--text-secondary);${s}">${t}</text>`,put=(e,h,g)=>{e.setAttribute('viewBox',`0 0 ${W} ${h}`);e.innerHTML=g},L=(x,a,b,s)=>`<path d="M${x} ${a}V${b}" style="stroke:var(--text-secondary);${s}"/>`;
const [ph,ax]=cv.querySelectorAll('.p,.a');put(ph,1,P.map(p=>T(0,0,p[2],'font-weight:500')).join(''));let e=[-9,-9],row=0;
const lb=[...ph.children].map((q,i)=>{const w=q.getComputedTextLength()/2,c=Math.min(Math.max(x((pos(P[i][0])+pos(P[i][1]))/2),w),W-w),r=c-w<e[0]+6?1:0;e[r]=c+w;row=Math.max(row,r);return[c,r]});const hp=17+row*15;ph.style.display=P.length?'':'none';
put(ph,hp,P.map((p,i)=>T(lb[i][0],12+(row-lb[i][1])*15,p[2],`font-weight:500;fill:var(--text-${p[3]==='flag'?'danger':'primary'})`)).join(''));
boxes.forEach(b=>{const i=+b.dataset.i,s=S[i],o=getComputedStyle(b).getPropertyValue('--o'),y=v=>H-2-(H-8)*v;let d='';for(let q=0;q<=W;q+=2)d+=`${q?'L':'M'}${q} ${y(Y[i].f((q-9)/(W-18))).toFixed(1)}`;
put(b.lastChild,H,P.map(p=>p[3]?`<rect x="${x(pos(p[0]))}" width="${x(pos(p[1]))-x(pos(p[0]))}" height="${H}" style="fill:var(--bg-${p[3]==='flag'?'danger':'accent'});fill-opacity:.65"/>`:'').join('')+X.map(t=>L(x(pos(t[0])),0,H,'stroke-opacity:.18')).join('')+P.slice(1).map(p=>L(x(pos(p[0])),0,H,'stroke-dasharray:2 3;stroke-opacity:.8')).join('')+(s.l?`<path d="M0 ${y(s.l[0]/Y[i].m)}H${W}" style="stroke:var(--text-danger);stroke-dasharray:4 3"/>`:'')+`<path d="${d}V${H}H0Z" style="fill:${o};fill-opacity:.28"/><path d="${d}" style="fill:none;stroke:${o};stroke-width:2;stroke-linejoin:round"/>`+(s.l?`<text x="${W-6}" y="${y(s.l[0]/Y[i].m)-4}" text-anchor="end" style="font-size:12px;fill:var(--text-danger);paint-order:stroke;stroke:var(--surface-1);stroke-width:3px">${s.l[1]}</text>`:'')+(inp?'<path class="cur" style="stroke:var(--text-primary);stroke-width:1.5"/>':''))});
put(ax,30,X.map((t,i)=>{const s=`<text x="${i?i<n?x(i/n):W:0}" y="12" text-anchor="${i?i<n?'middle':'end':'start'}" style="font-size:12px;fill:var(--text-secondary)">${t[1]}</text>`;return s}).join('')+T(W/2,27,U));
move()};
const move=()=>{if(!inp)return;const p=inp.value/1000,W=cv.clientWidth,x=9+(W-18)*p;cv.querySelectorAll('.cur').forEach(c=>c.setAttribute('d',`M${x} 0V99`));boxes.forEach(b=>b.querySelector('.v').textContent=Y[b.dataset.i].f(p)>.08?'+':'−');const f=P.find((q,i)=>p<=pos(q[1])||i===P.length-1);cv.querySelector('.r').innerHTML=`<b>${f[2]}</b>${f[4]?': '+f[4]:''}`};
inp&&inp.addEventListener('input',move);draw();document.fonts.ready.then(draw);let last=cv.clientWidth;new ResizeObserver(()=>{if(cv.clientWidth!==last){last=cv.clientWidth;draw()}}).observe(cv);
key(f,o,["Heights schematic","Höhen schematisch"]);quiz(f,boxes,1);return f.root};

// body map
const BODY={trunk:['homo_sapiens.female','30 0 46 104'],'trunk-male':['homo_sapiens.male','30 0 46 110'],whole:['homo_sapiens.female','0 0 105.4 195'],'whole-male':['homo_sapiens.male','0 0 105.4 195'],head:['homo_sapiens.female','38 0 30 34'],'brain-left':['homo_sapiens.brain','78 70 66 48'],'brain-midline':['homo_sapiens.brain','0 69 64 52'],'basal-ganglia':['homo_sapiens.brain','82 0 62 60'],midbrain:['homo_sapiens.brain','0 0 64 60']};
const EMBL=['Drawing: '+'<a href="https://github.com/ebi-gene-expression-group/anatomogram">EMBL-EBI</a>, CC BY 4.0, recoloured','Zeichnung: <a href="https://github.com/ebi-gene-expression-group/anatomogram">EMBL-EBI</a>, CC BY 4.0, umgefärbt'];
const body=o=>{const f=frame('bm','card',o),bm=f.box,[FILE,VIEW]=BODY[o.view||'trunk'];bm.innerHTML=`<div class="fig" style="color:#8f8f8a"></div><div class="ls">${cards(o.S)}</div>`;const NS='http://www.w3.org/2000/svg',bg='var(--surface-1)',[fig,ls]=bm.children,boxes=[...ls.children];
fetch(MED.svg('anatomogram@2.4.0',FILE)).then(r=>r.ok?r.text():Promise.reject()).then(t=>{
const svg=document.importNode(new DOMParser().parseFromString(t,'image/svg+xml').documentElement,true),organ={},px=e=>e.getBoundingClientRect();
svg.querySelectorAll('title').forEach(x=>{const e=x.parentNode,n=x.textContent.trim();if(n&&e.style&&e.tagName!=='use')organ[n]??=e;x.remove()});
svg.querySelectorAll('a').forEach(x=>x.remove());svg.append(svg.querySelector('#LAYER_EFO'));
['width','height'].forEach(k=>svg.removeAttribute(k));svg.setAttribute('viewBox',VIEW);svg.setAttribute('aria-hidden','true');fig.append(svg);
const paint=(e,c,o,w)=>{const p={fill:c,fillOpacity:o,stroke:c,strokeWidth:w,vectorEffect:'non-scaling-stroke'};Object.assign(e.style,p);for(const k in p)p[k]='inherit';e.querySelectorAll('*').forEach(x=>Object.assign(x.style,p))};
const names=b=>(b.dataset.o||'').split(',').map(k=>organ[k.trim()]).filter(Boolean),col=b=>getComputedStyle(b).getPropertyValue('--o'),size=e=>px(e).width*px(e).height;
['brain','lung','heart','liver','stomach','colon','small intestine','kidney'].forEach(k=>organ[k]&&paint(organ[k],'currentColor',.16,0));
boxes.flatMap(b=>names(b).map(e=>[b,e])).sort((m,n)=>size(n[1])-size(m[1])).forEach(([b,e])=>{const h=e.cloneNode(true);paint(h,bg,1,4);paint(e,col(b),1,.7);e.parentNode.append(h,e)});
const inv=(e,x,y)=>new DOMPoint(x,y).matrixTransform(e.getScreenCTM().inverse()),hit=(e,x,y)=>[e,...e.querySelectorAll('*')].some(s=>s.isPointInFill&&s.isPointInFill(inv(s,x,y)));
const spot=e=>{const r=px(e),s=px(svg),L=Math.max(r.left,s.left),T=Math.max(r.top,s.top),W=Math.min(r.right,s.right)-L,H=Math.min(r.bottom,s.bottom)-T;
for(const d of [3,1.5,.6])for(let i=.94;i>.05;i-=.04)for(const j of [.5,.4,.6,.3,.7,.2,.8,.1,.9]){const x=L+W*i,y=T+H*j;if([[0,0],[d,0],[-d,0],[0,d],[0,-d]].every(k=>hit(e,x+k[0],y+k[1])))return inv(svg,x,y)}return inv(svg,L+W/2,T+H/2)};
const V=VIEW.split(' ').map(Number),pts=boxes.map(b=>({b,p:b.dataset.at?new DOMPoint(...b.dataset.at.split(' ').map(Number)):names(b)[0]?spot(names(b)[0]):null}));
pts.sort((m,n)=>(m.p?.y??999)-(n.p?.y??999)).forEach(m=>ls.append(m.b));
const ln=document.createElementNS(NS,'svg');ln.setAttribute('class','ln');bm.append(ln);
const draw=(n,a,s)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);e.setAttribute('style',s);ln.append(e)};
const place=()=>{const g=6,h=pts.map(m=>m.b.offsetHeight),F=px(svg).height,H=Math.max(F,h.reduce((a,x)=>a+x+g,-g));fig.style.marginTop=(H-F)/2+'px';
const R=px(bm),X=px(ls).left-R.left,q=pts.map(m=>{const s=(m.p||new DOMPoint(0,V[1]+V[3])).matrixTransform(svg.getScreenCTM());return[s.x-R.left,s.y-R.top]});
let end=-g;const top=q.map((s,i)=>{const y=Math.max(end+g,s[1]-h[i]/2);end=y+h[i];return y});
for(let i=top.length-1,lim=H;i>=0;i--){top[i]=Math.min(top[i],lim-h[i]);lim=top[i]-g}
end=-g;ln.replaceChildren();pts.forEach((m,i)=>{m.b.style.marginTop=top[i]-end-g+'px';end=top[i]+h[i];if(!m.p)return;
const [x,y]=q[i],c=col(m.b),d=`M${x} ${y}L${X-8} ${top[i]+h[i]/2}H${X}`;draw('path',{d},`fill:none;stroke:${bg};stroke-width:3.6`);draw('path',{d},`fill:none;stroke:${c};stroke-width:1.2`);draw('circle',{cx:x,cy:y,r:2.4},`fill:${c};stroke:${bg};stroke-width:1.2`)})};
place();document.fonts.ready.then(place);new ResizeObserver(place).observe(fig)}).catch(()=>fig.remove())
key(f,o,EMBL);quiz(f,boxes);return f.root};

// organ close-ups
const ORGAN={kidney:'kidney.kidney',nephron:'kidney.nephron',glomerulus:'kidney.glomerulus',duct:'kidney.duct',liver:'liver.liver',sinusoid:'liver.lobule',lung:'lung.lung',bronchus:'lung.airway',alveolus:'lung.alveoli_section',bowel:'gut.gut','colon-wall':'gut.colon',pancreas:'pancreas.pancreas',islet:'pancreas.acinus',placenta:'placenta.placenta'};
const organ=o=>{const f=frame('bm','card',o),bm=f.box,FILE=ORGAN[o.view],VIEW={nephron:'0 8 128 205',sinusoid:'0 46 178.5 76'}[o.view]||'',NS='http://www.w3.org/2000/svg',bg='var(--surface-1)';bm.innerHTML=`<div class="fig"></div><div class="ls">${cards(o.S)}</div>`;
const [fig,ls]=bm.children,boxes=[...ls.children],px=e=>e.getBoundingClientRect(),make=(n,a,s,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);e.setAttribute('style',s);p.append(e);return e};
fetch(MED.svg('organ-anatomogram@1.2.0',FILE)).then(r=>r.ok?r.text():Promise.reject()).then(t=>{
const svg=document.importNode(new DOMParser().parseFromString(t,'image/svg+xml').documentElement,true),part={},V=(VIEW||svg.getAttribute('viewBox')).split(' ').map(Number),wide=V[2]>V[3]*1.1;
svg.querySelectorAll('title').forEach(x=>{const e=x.parentNode,n=x.textContent.trim().toLowerCase();x.remove();if(n.startsWith('link'))e.remove();else if(n&&e.style&&e.tagName!=='use')(part[n]??=[]).push(e)});
svg.querySelectorAll('a').forEach(x=>x.remove());bm.classList.toggle('wide',wide);
['width','height'].forEach(k=>svg.removeAttribute(k));svg.setAttribute('viewBox',V.join(' '));svg.setAttribute('aria-hidden','true');fig.append(svg);
svg.querySelectorAll('*').forEach(x=>{if(!x.isPointInFill)return;const s=getComputedStyle(x),f=s.fill,l=s.stroke;if(/^rgb\(0, \d+, 2/.test(l))x.remove();else{if(f!=='none')Object.assign(x.style,{fill:'currentColor',fillOpacity:f==='rgb(176, 176, 176)'?.35:1});if(l!=='none')x.style.stroke='currentColor'}});
if(FILE==='kidney.nephron'){const g=make('g',{},'',svg);svg.prepend(g);part['distal convoluted tubule']=[make('path',{d:'M88.5 23.6L82.7 23.3L78.5 24.6L76.2 26.8L74.5 29.9L74.5 30.9L76.2 32L74 31.9L72 32.7L68.8 36L67.5 39.8L66.5 49L64.2 55.1L64 60.5L66.7 59L71.5 53L72 51.6L71.7 40.5L72.2 38.9L74 37.6L72.4 41.3L72.2 48.4L72.8 51.9L74.3 54.4L77.5 56.7L81.7 57.5L84.8 56.6L87.8 53.8L88.8 50.8L88.7 46.3L83.7 35.5L83.2 33L84.5 31.2L87.7 30.8ZM80.3 37.9L80.3 42.5L82.5 45.8L83.2 48L82.8 49.6L81.3 50.9L79.8 50.1L78.7 47.1Z'},'fill:none;fill-rule:evenodd',g)]}
const paint=(e,c,w)=>{const p={fill:c,fillOpacity:1,stroke:c,strokeWidth:w,vectorEffect:'non-scaling-stroke'};Object.assign(e.style,p);for(const k in p)p[k]='inherit';e.querySelectorAll('*').forEach(x=>Object.assign(x.style,p))};
const names=b=>(b.dataset.o||'').toLowerCase().split(',').flatMap(k=>part[k.trim()]||[]),col=b=>getComputedStyle(b).getPropertyValue('--o'),size=e=>px(e).width*px(e).height;
boxes.flatMap(b=>names(b).map(e=>[b,e])).sort((m,n)=>size(n[1])-size(m[1])).forEach(([b,e])=>{const h=e.cloneNode(true);paint(h,bg,4);paint(e,col(b),.7);e.parentNode.append(h,e)});
const inv=(e,x,y)=>new DOMPoint(x,y).matrixTransform(e.getScreenCTM().inverse()),J=[.5,.4,.6,.3,.7,.2,.8,.1,.9],I=wide?J:[...Array(23)].map((_,k)=>.94-k*.04),m=wide?10:0;
const spot=es=>{const s=px(svg);let q=es.flatMap(e=>[e,...e.querySelectorAll('*')]).filter(x=>x.isPointInFill).map(x=>{const r=px(x),L=Math.max(r.left,s.left+m),T=Math.max(r.top,s.top+m);return{x,L,T,W:Math.min(r.right,s.right-m)-L,H:Math.min(r.bottom,s.bottom-m)-T}}).filter(p=>p.W>0&&p.H>0).sort((u,v)=>v.W*v.H-u.W*u.H);
if(!wide)q=q.filter(p=>p.W*p.H>q[0].W*q[0].H/4).sort((u,v)=>v.L+v.W-u.L-u.W);
for(const d of [3,1.5,.6])for(const p of q.slice(0,12))for(const i of I)for(const j of J){const x=p.L+p.W*i,y=p.T+p.H*j;if([[0,0],[d,0],[-d,0],[0,d],[0,-d]].every(k=>p.x.isPointInFill(inv(p.x,x+k[0],y+k[1]))))return inv(svg,x,y)}return null};
const pts=boxes.map(b=>({b,p:b.dataset.at?new DOMPoint(...b.dataset.at.split(' ').map(Number)):spot(names(b))}));
pts.sort((m,n)=>(m.p?.y??1e9)-(n.p?.y??1e9)).forEach((m,i)=>{ls.append(m.b);if(wide&&m.p)m.b.querySelector('b').prepend(i+1+' ')});
const ln=make('svg',{class:'ln'},'',bm);
const place=()=>{const g=6,h=pts.map(m=>m.b.offsetHeight),F=px(svg).height,H=Math.max(F,h.reduce((a,x)=>a+x+g,-g));if(!wide)fig.style.marginTop=(H-F)/2+'px';
const R=px(bm),X=px(ls).left-R.left,q=pts.map(m=>{const s=(m.p||new DOMPoint(0,V[1]+V[3])).matrixTransform(svg.getScreenCTM());return[s.x-R.left,s.y-R.top]});ln.replaceChildren();
if(wide)return pts.forEach((m,i)=>{if(!m.p)return;const [x,y]=q[i];make('circle',{cx:x,cy:y,r:9},`fill:${col(m.b)};stroke:${bg};stroke-width:2`,ln);make('text',{x,y:y+4,'text-anchor':'middle'},'fill:#fff;font-size:12px;font-weight:500',ln).textContent=i+1});
let end=-g;const top=q.map((s,i)=>{const y=Math.max(end+g,s[1]-h[i]/2);end=y+h[i];return y});
for(let i=top.length-1,lim=H;i>=0;i--){top[i]=Math.min(top[i],lim-h[i]);lim=top[i]-g}
end=-g;pts.forEach((m,i)=>{m.b.style.marginTop=top[i]-end-g+'px';end=top[i]+h[i];if(!m.p)return;
const [x,y]=q[i],c=col(m.b),d=`M${x} ${y}L${X-8} ${top[i]+h[i]/2}H${X}`;make('path',{d},`fill:none;stroke:${bg};stroke-width:3.6`,ln);make('path',{d},`fill:none;stroke:${c};stroke-width:1.2`,ln);make('circle',{cx:x,cy:y,r:2.4},`fill:${c};stroke:${bg};stroke-width:1.2`,ln)})};
place();document.fonts.ready.then(place);new ResizeObserver(place).observe(fig)}).catch(()=>fig.remove())
key(f,o,EMBL);quiz(f,boxes);return f.root};

// mind map, comparison card and cause-and-effect chain
const ICON={path:'dna',sign:'stethoscope',rx:'pill',flag:'alert-triangle'};
const mind=o=>{const f=frame('mm','card',o);f.box.innerHTML=`<div class="root">${o.root}</div><ul>${o.S.map(s=>`<li><div class="b ${s.k||''}"><b><i class="ti ti-${s.i||ICON[s.k]||'search'}" aria-hidden="true"></i> ${s.t}</b><span class="c">${star(s.c)}</span></div></li>`).join('')}</ul>`;key(f,o);quiz(f,[...f.box.querySelectorAll('.b')]);return f.root};
const compare=o=>{const f=frame('mm','card',o),two=o.names.length===2;f.box.innerHTML=(two?`<div class="r">${o.names.map(n=>`<div class="root">${n}</div>`).join('')}</div>`:'')+o.rows.map(([t,k,...x])=>`<div class="f">${t}</div>`+(two?`<div class="r">${x.map(c=>`<div class="b ${k||''}"><span class="c">${star(c)}</span></div>`).join('')}</div>`:x.map((c,i)=>`<div class="b ${k||''}"><b>${o.names[i]}</b><span class="c">${star(c)}</span></div>`).join(''))).join('');key(f,o);quiz(f,[...f.box.querySelectorAll('.b')]);return f.root};
const chain=async o=>{const f=frame('flow','flowchart',o),mermaid=(await import('https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs')).default,mode=document.documentElement.dataset.mode,dark=mode?mode==='dark':matchMedia('(prefers-color-scheme: dark)').matches,font='"anthropic-sans", sans-serif';
await document.fonts.ready;mermaid.initialize({startOnLoad:false,theme:'base',fontFamily:font,flowchart:{nodeSpacing:20,rankSpacing:32,wrappingWidth:130},themeVariables:{darkMode:dark,fontSize:'13px',fontFamily:font,lineColor:dark?'#9a9a9a':'#727272',textColor:dark?'#c0c0c0':'#3d3d3d',edgeLabelBackground:dark?'#3d3d3a':'#ffffff'}});
const {svg}=await mermaid.render('chain'+Date.now(),'flowchart TD\n'+o.src+`
classDef path fill:#EEEDFE,stroke:#3C3489,color:#3C3489
classDef sign fill:#E1F5EE,stroke:#085041,color:#085041
classDef dx fill:#F1EFE8,stroke:#5F5E5A,color:#2C2C2A
classDef rx fill:#E6F1FB,stroke:#0C447C,color:#0C447C
classDef flag fill:#FCEBEB,stroke:#A32D2D,color:#791F1F`);f.box.innerHTML=svg;key(f,o);quiz(f,[...f.box.querySelectorAll('.node')].slice(1));return f.root};
const MED={svg:(p,f)=>`https://cdn.jsdelivr.net/npm/@ebi-gene-expression-group/${p}/lib/svg/${f}.svg`,ecg:{
'normal':{t:['Normal sinus rhythm','Sinusrhythmus'],c:['PR 120 to 200, QRS under 120 ms','PQ 120–200, QRS unter 120 ms'],k:'',leads:[{}],m:[['PR',0],['QT',1]]},
'brady':{t:['Sinus bradycardia','Sinusbradykardie'],c:['under 60 per minute','unter 60 pro Minute'],k:'sign',leads:[{rr:1333,qt:440}]},
'af':{t:['Atrial fibrillation','Vorhofflimmern'],c:['★ no P wave, irregular RR','★ ohne P, RR unregelmäßig'],k:'sign',leads:[{p:0,f:'fib',r:[260,820,1250,2050,2520]}]},
'flutter':{t:['Atrial flutter 4:1','Vorhofflattern 4:1'],c:['★ saw-tooth, 300 per minute','★ Sägezahn, 300 pro Minute'],k:'sign',leads:[{p:0,f:'flutter',T:.12,qt:340}]},
'avnrt':{t:['AVNRT','AVNRT'],c:['narrow, regular, no visible P','schmal, regelmäßig, P unsichtbar'],k:'sign',leads:[{p:0,rr:340,s:120,qt:270,T:.2}]},
'wpw':{t:['WPW pattern','WPW-Muster'],c:['★ short PR, delta wave','★ kurze PQ-Zeit, Deltawelle'],k:'sign',leads:[{pr:100,q:[[0,0],[45,.28],[82,1],[108,-.12],[130,0]],T:-.12,qt:390}],m:[['PR',0],[1160,1215,['delta wave','Deltawelle']]]},
'av1':{t:['First degree AV block','AV-Block I°'],c:['PR over 200 ms, all conducted','PQ über 200 ms, kein Ausfall'],k:'sign',leads:[{pr:280,s:420}],m:[['PR',1]]},
'wenckebach':{t:['Wenckebach','AV-Block II° Wenckebach'],c:['★ PR lengthens, then P blocked','★ PQ wird länger, dann Ausfall'],k:'sign',D:4000,leads:[{P:[80,880,1680,2480,3280],r:[{at:260,pr:180},{at:1140,pr:260},{at:2000,pr:320},3460]}],m:[['PR',0,'180'],['PR',1,'260'],['PR',2,'320'],[2480,2570,['P blocked','P blockiert']]]},
'mobitz2':{t:['Mobitz II','AV-Block II° Mobitz'],c:['★ constant PR, sudden block','★ PQ gleich, plötzlich Ausfall'],k:'flag',D:4000,leads:[{P:[80,880,1680,2480,3280],r:[240,1040,2640,3440]}],m:[['PR',0,'160'],['PR',1,'160'],[1680,1770,['P blocked','P blockiert']]]},
'av3':{t:['Third degree AV block','AV-Block III°'],c:['★ P and QRS independent','★ P und QRS unabhängig'],k:'flag',D:4000,leads:[{P:[60,760,1460,2160,2860,3560],r:[500,2000,3500],q:V,T:-.3,qt:460}],m:[['RR',0,['escape rhythm, 40 per minute','Ersatzrhythmus, 40 pro Minute']]]},
'pvc':{t:['Ventricular ectopic beat','Ventrikuläre Extrasystole'],c:['early, broad, no P, pause','früh, breit, ohne P, Pause'],k:'sign',leads:[{r:[300,1100,{at:1560,p:0,q:V,T:-.35,qt:430},2700]}],m:[['QRS',2]]},
'vt':{t:['Monomorphic VT','Monomorphe VT'],c:['broad, regular, one shape','breit, regelmäßig, gleiche Form'],k:'flag',leads:[{p:0,rr:330,s:30,q:W,x:[]}],m:[[360,520,'QRS 160 ms']]},
'torsades':{t:['Torsades de pointes','Torsade de pointes'],c:['★ twists around the baseline','★ dreht sich um die Nulllinie'],k:'flag',leads:[{r:[{at:330,qt:560,w:230},...tdp(760,9)]}],m:[['QT',0]]},
'vf':{t:['Ventricular fibrillation','Kammerflimmern'],c:['chaotic, no QRS','chaotisch, kein QRS'],k:'flag',leads:[{r:[],f:'vf'}]},
'asystole':{t:['Asystole','Asystolie'],c:['flat line','Nulllinie'],k:'flag',leads:[{r:[]}]},
'pacing':{t:['Ventricular pacing','Ventrikulärer Schrittmacher'],c:['spike before a broad QRS','Spike vor breitem QRS'],k:'rx',leads:[{p:0,rr:860,q:[[-10,0],[-7,.9],[-3,0],[0,0],[60,-.55],[90,-.95],[160,0]],T:.35,qt:430}],m:[[1200,1225,['spike','Spike']]]},
'rbbb':{t:['Right bundle branch block','Rechtsschenkelblock'],c:['★ rsR′ in V1, broad S in V6','★ rsR′ in V1, breites S in V6'],k:'sign',cols:2,leads:[{n:'V1',s:300,q:[[0,0],[18,.2],[44,-.35],[88,.7],[135,0]],T:-.25,st:-.04,qt:410},{n:'V6',s:300,q:[[0,0],[12,-.06],[38,.95],[78,-.3],[135,0]],qt:410}],m:[['QRS',0]]},
'lbbb':{t:['Left bundle branch block','Linksschenkelblock'],c:['★ rS in V1, notched R in V6','★ rS in V1, gekerbtes R in V6'],k:'sign',cols:2,leads:[{n:'V1',s:300,q:[[0,0],[16,.08],[80,-1.2],[145,.12]],x:[[220,.15],[330,.45],[430,0]]},{n:'V6',s:300,q:[[0,0],[46,.75],[74,.6],[104,.85],[150,-.08]],x:[[230,-.1],[330,-.32],[430,0]]}],m:[['QRS',0]]},
'stemi':{t:['Acute STEMI','Akuter STEMI'],c:['★ ST elevation runs into T','★ ST-Hebung geht in T über'],k:'flag',leads:[{q:[[0,0],[16,-.12],[42,.75],[70,.32]],x:[[140,.34],[260,.6],[400,0]]}],m:[[1230,1420,['ST elevation','ST-Hebung']]]},
'old-mi':{t:['Old infarction','Alter Infarkt'],c:['broad deep Q, negative T','breites tiefes Q, T negativ'],k:'sign',leads:[{q:[[0,0],[34,-.45],[70,.45],[98,0]],T:-.35}],m:[[1160,1212,['Q wave','Q-Zacke']]]},
'ischaemia':{t:['Ischaemia','Ischämie'],c:['horizontal ST depression','horizontale ST-Senkung'],k:'flag',leads:[{st:-.18,T:.12}],m:[[1250,1370,['ST depression','ST-Senkung']]]},
'pericarditis':{t:['Pericarditis','Perikarditis'],c:['★ concave ST, PR depression','★ konkave ST-Hebung, PQ-Senkung'],k:'sign',leads:[{pk:[[0,0],[45,.12],[92,-.07],[150,-.07],[165,0]],q:[[0,0],[14,-.05],[40,.85],[66,-.02],[90,.13]],x:[[150,.13],[290,.38],[390,0]]}],m:[[1090,1160,['PR depression','PQ-Senkung']],[2050,2190,['concave ST','konkave ST-Hebung']]]},
'brugada':{t:['Brugada type 1','Brugada Typ 1'],c:['★ coved ST, negative T in V1','★ zeltförmiges ST, T negativ in V1'],k:'flag',leads:[{n:'V1',q:[[0,0],[18,.12],[44,-.15],[84,.32]],x:[[190,.16],[300,-.18],[390,0]]}],m:[[1244,1460,['coved ST, negative T','ST zeltförmig, T negativ']]]},
'pe':{t:['Pulmonary embolism','Lungenembolie'],c:['S in I, Q and negative T in III','S in I, Q und negatives T in III'],k:'flag',cols:2,leads:[{n:'I',s:300,q:[[0,0],[34,.45],[64,-.4],[92,0]]},{n:'III',s:300,q:[[0,0],[24,-.25],[54,.6],[88,0]],T:-.22}]},
'hyperk':{t:['Hyperkalaemia','Hyperkaliämie'],c:['★ narrow peaked T, flat P','★ schmales spitzes T, flaches P'],k:'flag',leads:[{p:.04,pr:210,q:[[0,0],[18,-.05],[52,.8],[92,-.35],[125,0]],T:.9,w:120,qt:370}],m:[[1410,1530,['peaked T','spitzes T']]]},
'hypok':{t:['Hypokalaemia','Hypokaliämie'],c:['★ flat T, U wave','★ flaches T, U-Welle'],k:'sign',leads:[{st:-.07,T:.05,u:.17,qt:390}],m:[[1560,1720,['U wave','U-Welle']]]},
'hypoca':{t:['Hypocalcaemia','Hypokalzämie'],c:['long ST, so long QT','ST lang, dadurch QT lang'],k:'sign',leads:[{qt:500,w:150,T:.25}],m:[['QT',1]]},
'hyperca':{t:['Hypercalcaemia','Hyperkalzämie'],c:['short QT, almost no ST','QT kurz, ST fast weg'],k:'sign',leads:[{qt:290,w:165}],m:[['QT',1]]},
'long-qt':{t:['Long QT','Langes QT'],c:['★ QTc 534 ms, 55 per minute','★ QTc 534 ms, 55 pro Minute'],k:'sign',leads:[{rr:1100,qt:560,w:230}],m:[['QT',1]]},
'digitalis':{t:['Digitalis effect','Digitaliseffekt'],c:['scooped ST: intake, not toxicity','muldenförmiges ST, nicht toxisch'],k:'rx',leads:[{x:[[110,-.05],[210,-.2],[310,.04],[350,0]]}]},
'rechtstyp':{t:'Rechtstyp',c:['★ minus in I','★ Minus in I'],k:'sign',cols:4,leads:limb(110,'I II III aVL')},
'ueberdreht':{t:'Überdrehter Linkstyp',c:['★ minus in II','★ Minus in II'],k:'sign',cols:4,leads:limb(-50,'I II III aVL')},
'linkstyp':{t:'Linkstyp',c:['minus in III','Minus in III'],k:'',cols:4,leads:limb(5,'I II III aVL')},
'steiltyp':{t:'Steiltyp',c:['minus in aVL','Minus in aVL'],k:'',cols:4,leads:limb(75,'I II III aVL')},
'indifferenz':{t:'Indifferenztyp',c:['no minus','kein Minus'],k:'',cols:4,leads:limb(45,'I II III aVL')}},curves:{
'hbv':{X:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6'],[7,'7'],[8,'8'],[12,'12']],
U:['months after infection','Monate nach Infektion'],AT:5.8,H:42,
P:[
[0,3,['Incubation','Inkubation'],'',['HBsAg is the first marker','HBsAg ist der erste Marker']],
[3,5.5,['Acute','Akut'],'',['symptoms from about day 90','Symptome etwa ab Tag 90']],
[5.5,7,['Window','Fenster'],'flag',['only anti-HBc is positive','nur Anti-HBc ist positiv']],
[7,12,['Recovery','Ausheilung'],'',['anti-HBs means immunity','Anti-HBs bedeutet Immunität']]
],S:[
{t:'HBsAg',c:['★ over 6 months = chronic','★ über 6 Monate: chronisch'],k:'path',y:[[1,0],[2.6,1],[4,.8],[5.5,0]]},
{t:'HBeAg',c:['high infectivity','hohe Infektiosität'],k:'path',y:[[1.2,0],[2.6,1],[4.8,0]]},
{t:['Anti-HBc IgM','Anti-HBc-IgM'],c:['★ recent infection','★ frische Infektion'],k:'sign',y:[[2.9,0],[4,1],[5,.8],[6.5,0]]},
{t:['Anti-HBc IgG','Anti-HBc-IgG'],c:['for life, never after vaccination','bleibt, fehlt nach Impfung'],k:'sign',y:[[3.1,0],[5,.9],[7,1],[12,.95]]},
{t:'Anti-HBs',c:['recovery or vaccination','Ausheilung oder Impfung'],k:'sign',y:[[6.9,0],[9,.85],[12,1]]}
]},
'hbv-chronic':{X:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6'],[7,'7'],[8,'8'],[12,'12']],
U:['months after infection','Monate nach Infektion'],AT:9,H:42,
P:[
[0,3,['Incubation','Inkubation'],'',['HBsAg is the first marker','HBsAg ist der erste Marker']],
[3,6,['Acute','Akut']],
[6,12,['Chronic','Chronisch'],'flag',['HBsAg for over 6 months','HBsAg länger als 6 Monate']]
],S:[
{t:'HBsAg',c:['★ over 6 months = chronic','★ über 6 Monate: chronisch'],k:'path',y:[[1,0],[2.6,1],[12,.95]]},
{t:'HBeAg',c:['stays at first, often for years','bleibt zunächst, oft jahrelang'],k:'path',y:[[1.2,0],[2.6,1],[12,.9]]},
{t:['Anti-HBc IgM','Anti-HBc-IgM'],c:['★ recent infection','★ frische Infektion'],k:'sign',y:[[2.9,0],[4,1],[5,.8],[6.5,0]]},
{t:['Anti-HBc IgG','Anti-HBc-IgG'],c:['for life, never after vaccination','bleibt, fehlt nach Impfung'],k:'sign',y:[[3.1,0],[5,.9],[7,1],[12,.95]]},
{t:'Anti-HBs',c:['recovery or vaccination','Ausheilung oder Impfung'],k:'sign',y:[[0,0],[12,0]]}
]},
'hiv':{X:[[0,'0'],[10,'10'],[18,'18'],[23,'23'],[33,'33'],[45,'45'],[90,'90']],
U:['days after infection','Tage nach Infektion'],AT:14,H:42,
P:[
[0,10,['Eclipse','Eklipse'],'',['no test is positive yet','noch kein Test positiv']],
[10,22,['Acute','Akut'],'flag',['virus present, antibodies still missing','Virus da, Antikörper fehlen noch']],
[22,90,['Seroconversion','Serokonversion']]
],S:[
{t:['HIV RNA','HIV-RNA'],c:['test positive after 10 to 33 days','positiv nach 10–33 Tagen'],k:'path',y:[[9,0],[14,.6],[21,1],[33,.6],[90,.45]]},
{t:['p24 antigen','p24-Antigen'],c:['★ combined test: 18 to 45 days','★ Kombitest: 18–45 Tage'],k:'path',y:[[16,0],[21,1],[30,.5],[45,0]]},
{t:['Antibodies','Antikörper'],c:['test alone: after 23 to 90 days','allein: nach 23–90 Tagen'],k:'sign',y:[[21,0],[33,.6],[45,.85],[90,1]]}
]},
'ebv':{X:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[12,'12'],[16,'16'],[26,'26'],[52,'52']],
U:['weeks after the first symptoms','Wochen nach Symptombeginn'],AT:3,H:42,
P:[
[0,8,['Fresh infection','Frisch'],'',['VCA IgM positive, EBNA negative','VCA-IgM positiv, EBNA negativ']],
[8,16,['Change','Übergang']],
[16,52,['Past infection','Durchgemacht'],'',['EBNA positive, VCA IgM negative','EBNA positiv, VCA-IgM negativ']]
],S:[
{t:['VCA IgM','VCA-IgM'],c:['★ gone after 4 to 6 weeks','★ weg nach 4–6 Wochen'],k:'sign',y:[[0,.5],[1,1],[3,.7],[6,0]]},
{t:['VCA IgG','VCA-IgG'],c:['peak in week 2 to 4, for life','Gipfel Woche 2–4, bleibt'],k:'sign',y:[[0,.4],[3,1],[8,.8],[52,.75]]},
{t:['EA IgG','EA-IgG'],c:['gone after 3 to 6 months','weg nach 3–6 Monaten'],k:'sign',y:[[0,.3],[3,1],[8,.6],[20,0]]},
{t:['EBNA IgG','EBNA-IgG'],c:['★ appears after 2 to 4 months','★ erst nach 2–4 Monaten'],k:'sign',y:[[8,0],[16,.8],[26,1],[52,1]]}
]},
'toxo':{X:[[0,'0'],[1,'1'],[2,'2'],[4,'4'],[8,'8'],[16,'16'],[30,'30'],[52,'52']],
U:['weeks after infection','Wochen nach Infektion'],AT:6,H:42,
P:[
[0,1,['Silent','Stumm']],
[1,16,['Fresh','Frisch'],'',['IgM positive, avidity low','IgM positiv, Avidität niedrig']],
[16,52,['Older','Älter'],'',['avidity high','Avidität hoch']]
],S:[
{t:'IgM',c:['from week 1, sometimes for years','ab Woche 1, teils jahrelang'],k:'sign',y:[[.9,0],[4,1],[16,.45],[32,0]]},
{t:'IgG',c:['peak after 1 to 2 months, for life','Gipfel nach 1–2 Monaten, bleibt'],k:'sign',y:[[1.5,0],[8,1],[30,.75],[52,.7]]},
{t:['IgG avidity','IgG-Avidität'],c:['★ high = older than 4 months','★ hoch: älter als 4 Monate'],k:'',y:[[2,.03],[8,.05],[16,.5],[26,.95],[52,1]]}
]},
'mi':{X:[[0,'0'],[3,'3 h'],[6,'6 h'],[12,'12 h'],[24,['1 d','1 T']],[48,['2 d','2 T']],[72,['3 d','3 T']],[168,['7 d','7 T']],[336,['14 d','14 T']]],
U:['time after the first symptoms','Zeit nach Symptombeginn'],AT:null,H:42,
P:[],S:[
{t:['Myoglobin','Myoglobin'],c:['first to rise, not specific','steigt zuerst, unspezifisch'],k:'sign',y:[[1,0],[8,1],[22,0]]},
{t:'Troponin',c:['★ from 3 to 6 h, up to 14 days','★ ab 3–6 h, bis 14 Tage'],k:'sign',y:[[3,0],[17,1],[72,.6],[168,.25],[312,0]]},
{t:'CK-MB',c:['★ gone by day 3: finds reinfarction','★ weg an Tag 3: Reinfarkt'],k:'sign',y:[[4,0],[17,1],[64,0]]},
{t:'LDH',c:['peak on day 1 to 3','Gipfel Tag 1–3'],k:'sign',y:[[8,0],[48,1],[168,.4],[270,0]]}
]},
'infection':{X:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[12,'12'],[24,'24'],[36,'36'],[48,'48'],[72,'72'],[96,'96']],
U:['hours after the trigger','Stunden nach dem Auslöser'],AT:null,H:42,
P:[],S:[
{t:['Interleukin 6','Interleukin 6'],c:['★ first: peak at 2 to 3 h','★ zuerst: Gipfel nach 2–3 h'],k:'path',y:[[.7,0],[2.5,1],[4.5,.2],[7,0]]},
{t:['Procalcitonin','Procalcitonin'],c:['peak 12 to 24 h, halves daily','Gipfel 12–24 h, halbiert täglich'],k:'sign',y:[[3.6,0],[12,.85],[20,1],[44,.5],[68,.25],[96,.11]]},
{t:'CRP',c:['★ a day late: peak at 36 to 50 h','★ später: Gipfel 36–50 h'],k:'sign',y:[[5.5,0],[12,.15],[24,.55],[42,1],[61,.5],[80,.25],[96,.14]]}
]},
'cycle':{X:[[0,''],[7,'7'],[14,'14'],[21,'21'],[28,'28']],
U:['day of the cycle','Zyklustag'],AT:null,H:42,
P:[
[0,14,['Follicular phase','Follikelphase']],
[14,14,['Ovulation','Eisprung']],
[14,28,['Luteal phase','Lutealphase']]
],S:[
{t:'FSH',c:['lets the follicles grow','lässt Follikel reifen'],k:'path',y:[[1,.75],[4,.8],[10,.45],[13.5,1],[16,.5],[22,.3],[28,.6]]},
{t:'LH',c:['★ peak 10 to 12 h before ovulation','★ Gipfel 10–12 h vor Eisprung'],k:'path',y:[[1,6.4],[8,7.4],[12,8.5],[13.5,24],[15.5,9.7],[21,5.4],[28,5]]},
{t:['Oestradiol','Östradiol'],c:['★ peak one day before LH','★ Gipfel ein Tag vor LH'],k:'sign',y:[[1,125],[6,172],[10.5,464],[12.6,817],[16,390],[21,505],[26,396],[28,150]]},
{t:['Progesterone','Progesteron'],c:['corpus luteum, peak day 21','Gelbkörper, Gipfel Tag 21'],k:'sign',y:[[1,.4],[12,.2],[14,1.6],[17,22.6],[21,39.2],[26,18.2],[28,2]]},
{t:['Basal temperature','Basaltemperatur'],c:['rises after ovulation','steigt nach dem Eisprung'],k:'',y:[[1,.2],[13,.15],[16,.9],[26,.95],[28,.3]]}
]},
'insulin':{X:[[0,'0'],[4,'4'],[8,'8'],[12,'12'],[16,'16'],[20,'20'],[24,'24']],
U:['hours after the injection','Stunden nach der Injektion'],AT:null,H:42,
P:[],S:[
{t:['Rapid (lispro, aspart)','Schnell (Lispro, Aspart)'],c:['peak 1 h, lasts 3 to 5 h','Gipfel 1 h, 3–5 h lang'],k:'rx',y:[[.15,0],[1,1],[2.4,.35],[4,0]]},
{t:['Regular insulin','Normalinsulin'],c:['peak 2 to 4 h, lasts 6 to 8 h','Gipfel 2–4 h, 6–8 h lang'],k:'rx',y:[[.7,0],[3,.7],[7,0]],max:1},
{t:['NPH insulin','NPH-Insulin'],c:['★ peak 4 to 12 h, lasts 18 to 26 h','★ Gipfel 4–12 h, 18–26 h lang'],k:'rx',y:[[2,0],[8,.45],[22,0]],max:1},
{t:['Glargine U100','Glargin U100'],c:['no peak, lasts 24 h','kein Gipfel, 24 h lang'],k:'rx',y:[[2.5,0],[5,.22],[22,.2],[26,0]],max:1},
{t:'Degludec',c:['★ no peak, lasts over 40 h','★ kein Gipfel, über 40 h'],k:'rx',y:[[1.5,0],[4,.18],[24,.18]],max:1}
]}}};
Object.assign(window,{MED,ecg,curves,body,organ,mind,compare,chain,limb,tdp,V,W});
})();

// 12-lead teaching drawings and the Cabrera circle. Only I and II (and V1 to V6) are drawn from numbers:
// III, aVR, aVL and aVF are calculated from I and II (Einthoven, Goldberger), so the limb leads always fit together.
(()=>{
const R=Math.PI/180,LIMB=['I','II','III','aVR','aVL','aVF'],CH=['V1','V2','V3','V4','V5','V6'];
const val=(k,t)=>{const n=k.length-1;if(n<1||t<=k[0][0]||t>=k[n][0])return 0;let i=1;while(k[i][0]<t)i++;const s=j=>(k[j][1]-k[j-1][1])/(k[j][0]-k[j-1][0]),m=j=>j<1||j>=n||s(j)*s(j+1)<=0?0:2*s(j)*s(j+1)/(s(j)+s(j+1)),[a,b]=k[i-1],[c,d]=k[i],h=c-a,u=(t-a)/h;return(2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*h*m(i-1)+(3*u*u-2*u**3)*d+(u**3-u*u)*h*m(i)};
// frontal plane: [amplitude, angle]; chest lead: [q, R, S, ST, T]
const F={p:[.12,50],q:[.08,200],r:[.85,50],s:[.14,-70],st:[0,0],t:[.26,42]};
const C={V1:[0,.2,-.8,0,.05],V2:[0,.35,-1.1,.04,.4],V3:[0,.65,-.7,.04,.45],V4:[-.04,1.15,-.35,0,.4],V5:[-.08,1.1,-.12,0,.32],V6:[-.08,.85,-.04,0,.26]};
const B={rr:800,s:260,pr:160,qt:380,w:170,qd:90,D:1400,o:0};
const fl=t=>{const x=((t%200)+200)%200/200;return x<.7?-.32*x:-.224*(1-x)/.3},bump=t=>{const x=((t%200)+200)%200;return x<90?.13*Math.sin(Math.PI*x/90)**2:0},fib=(t,a)=>a*(.5*Math.sin(t/27)+.35*Math.sin(t/19+1)+.2*Math.sin(t/12+2));
const PV={V1:.05,V2:.07,V3:.08,V4:.08,V5:.08,V6:.08};
// one beat of one lead as [time, height] points
const qrs=(q,r,s,d,st)=>[[0,0],[d*.15,q],[d*.44,r],[d*.73,s],[d,st]],rep=(d,st,T,qt,w)=>[[Math.max(qt-w,d+8),st],[qt-w*.4,T],[qt,0]];
const beat=(P,b,n)=>{const c={...P,...b},d=c.qd;if(n==='I'||n==='II'){const A=n==='I'?0:60,f={...F,...(c.ax===undefined?{}:{r:[.85,c.ax],q:[.08,c.ax+150],s:[.14,c.ax-120],t:[.26,c.ax*.6+12]}),...c.F},a=([m,g])=>m*Math.cos((g-A)*R);
return f.x?f.x.map(([t,m,g])=>[t,a([m,g])]):[...qrs(a(f.q),a(f.r),a(f.s),d,a(f.st)),...rep(d,a(f.st),a(f.t),c.qt,c.w)]}
const v=c.V?.[n]??(c.V?.all?C[n].map((x,i)=>c.V.all[i]??x):C[n]);return Array.isArray(v[0])?v:[...qrs(v[0],v[1],v[2],d,v[3]),...rep(d,v[3],v[4],c.qt,c.w)]};
const make=P0=>{const P={...B,...P0},N=Math.floor(P.D/4)+1,rs=(P.r||[...Array(Math.ceil((P.o+P.D)/P.rr)+2)].map((_,i)=>P.s+(i-1)*P.rr)).map(e=>typeof e==='number'?{at:e}:e),ps=P.p0?[]:P.P||rs.filter(b=>!b.np).map(b=>b.at-(b.pr||P.pr));
const tr=n=>{const L=rs.map(b=>[b.at,beat(P,b,n),b.z?b.z(n):1]),fr=n==='I'||n==='II',A=n==='I'?0:60,p=P.F?.p||F.p,ph=fr?p[0]*Math.cos((p[1]-A)*R):PV[n]*(p[0]/.12),pk=fr?null:n==='V1'?[[0,0],[28,.05],[62,-.035],[90,0]]:0;
const pd=P.pd?(fr?-.06*Math.cos((45-A)*R):n==='V1'?.04:-.05):0,um=P.u?(fr?.07*Math.cos((50-A)*R):P.u*({V1:.5,V2:1,V3:1,V4:.7,V5:.45,V6:.35})[n]):0;
return[...Array(N)].map((_,i)=>{const t=P.o+i*4;let y=0;for(const[a,k,z]of L)if(t>a-20&&t<a+800)y+=val(k,t-a)*z;for(const a of ps)y+=pd?val([[0,0],[45,ph],[90,pd],[P.pr-12,pd],[P.pr,0]],t-a):val(P.p0?[]:pk&&!P.flatP?pk:[[0,0],[45,ph],[90,0]],t-a);
if(um)for(const b of rs)y+=val([[0,0],[70,um],[160,0]],t-b.at-P.qt-6);
if(P.f==='fib')y+=fib(t,n==='V1'?.11:n==='II'?.07:n==='I'?.03:.035);if(P.f==='flutter')y+=n==='I'?.1*fl(t):n==='II'?fl(t):n==='V1'?bump(t):n==='V2'?.5*bump(t):0;return y})};
const o={I:tr('I'),II:tr('II')},g=(a,b)=>o.I.map((x,i)=>a*x+b*o.II[i]);Object.assign(o,{III:g(-1,1),aVR:g(-.5,-.5),aVL:g(1,-.5),aVF:g(-.5,1),'−aVR':g(.5,.5)});if(!P.limb)CH.forEach(n=>o[n]=tr(n));return{o,P}};
const e=(n,a,t='')=>`<${n} ${Object.entries(a).map(([q,v])=>`${q}="${v}"`).join(' ')}>${t}</${n}>`;
// grid of leads, column by column; every row is as high as its traces need, 1 small box stays 40 ms and 0.1 mV
const sheet=(P0,names,cols,W,hl=[],fix)=>{const {o,P}=make(P0),k=(W/cols)/P.D,mm=40*k,mv=10*mm,rows=Math.ceil(names.length/cols);let y=0,g='',b='',tint='',tr='';
for(let j=0;j<rows;j++){const L=[...Array(cols)].map((_,c)=>names[c*rows+j]).filter(Boolean),all=L.flatMap(n=>o[n]),hi=fix?fix:Math.ceil(Math.max(.35,...all)*10+1)/10,lo=fix?-fix:Math.floor(Math.min(-.15,...all)*10-1)/10,H=(hi-lo)*mv;
for(let v=Math.round(lo*10);v<=Math.round(hi*10);v++){const l=`M0 ${(y+(hi-v/10)*mv).toFixed(1)}H${W}`;v%5?g+=l:b+=l}
L.forEach((n,c)=>{const X=c*W/cols,on=hl.includes(n);if(on)tint+=e('rect',{class:'hl',x:X+1,y:(y+1).toFixed(1),width:W/cols-2,height:(H-2).toFixed(1),rx:4});
tr+=e('path',{class:'tr',d:'M'+o[n].map((v,i)=>`${(X+i*4*k).toFixed(1)} ${(y+(hi-v)*mv).toFixed(1)}`).join('L')})+e('text',{class:on?'on':'',x:X+5,y:(y+13).toFixed(1)},n)});
y+=H;if(j<rows-1)tr+=`<path class="sp" d="M0 ${y.toFixed(1)}H${W}"/>`}
for(let i=0;i*mm<=W;i++){const l=`M${(i*mm).toFixed(1)} 0V${y.toFixed(1)}`;i%5?g+=l:b+=l}
for(let c=1;c<cols;c++)tr+=`<path class="sp" d="M${c*W/cols} 0V${y.toFixed(1)}"/>`;
return`<svg viewBox="0 0 ${W} ${y.toFixed(1)}" aria-hidden="true"><path class="g1" d="${g}"/><path class="g2" d="${b}"/>${tint}${tr}</svg>`};

// broad beats of a left bundle branch block, also used for right ventricular pacing, escape and ectopic beats
const lb=(t,m,g)=>[t,m,g],LB=(ax,T=.28)=>[[0,0,0],lb(46,.7,ax),lb(76,.56,ax),lb(106,.8,ax),lb(150,.08,ax+180),lb(230,.09,ax+180),lb(330,T,ax+180),[430,0,0]];
const LV={V1:[[0,0],[16,.08],[80,-1.1],[146,.12],[220,.16],[330,.42],[430,0]],V2:[[0,0],[16,.1],[80,-1.4],[146,.16],[220,.2],[330,.5],[430,0]],V3:[[0,0],[18,.14],[82,-1.1],[146,.12],[220,.16],[330,.4],[430,0]],V4:[[0,0],[40,.45],[96,-.5],[146,.04],[220,.04],[330,.12],[430,0]],V5:[[0,0],[46,.62],[74,.5],[104,.72],[150,-.06],[230,-.08],[330,-.24],[430,0]],V6:[[0,0],[46,.75],[74,.6],[104,.85],[150,-.08],[230,-.1],[330,-.3],[430,0]]};
const PM={...LV,V4:LV.V3,V5:[[0,0],[24,.12],[90,-.7],[150,.06],[230,.08],[330,.26],[430,0]],V6:[[0,0],[30,.2],[92,-.45],[150,.04],[230,.05],[330,.18],[430,0]]};
const spike=v=>[[-10,0],[-7,.6],[-3,0],...v],sx=(ax)=>[[-10,0,0],[-7,.6,60],[-3,0,0],...LB(ax)],map=(o,f)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,f(v)]));
const wide=(z)=>[[0,0],[75,z],[150,z*.1],[230,-z*.18],[330,0]],WF=ax=>[[0,0,0],[75,.9,ax],[150,.09,ax],[230,.16,ax+180],[330,0,0]];
const tw=(q)=>[[0,0],[75,q],[160,-q*.25],[230,0]],PH={I:.2,II:1.3,V1:-.7,V2:-.2,V3:.2,V4:.6,V5:1,V6:1.4};
const scoop=(q,r,s,m)=>[[0,0],[14,q],[40,r],[64,s],[90,-.02*m],[110,-.05*m],[210,-.2*m],[310,.04*m],[350,0]];
const per=(q,r,s,m)=>[[0,0],[14,q],[40,r],[66,s],[90,.13*m],[150,.13*m],[290,.36*m],[390,0]];
const cove=m=>[[0,0],[18,.12],[44,-.3],[84,.32*m],[190,.16*m],[300,-.2*m],[390,0]];
const inf=(m)=>({F:{q:[.12,-70],r:[.7,45],s:[.05,-60],st:[.24*m,105],t:[.42*m,100]}});
const Pn={
normal:{},brady:{rr:1333,qt:440,D:2000,s:300},
af:{D:2000,p0:1,f:'fib',r:[-500,260,820,1250]},flutter:{D:2000,p0:1,f:'flutter',qt:340,s:360,F:{t:[.1,45]}},
avnrt:{rr:340,s:120,qt:285,w:150,qd:90,p0:1,F:{x:[[0,0,0],[14,.08,200],[40,.8,50],[66,.1,-60],[88,0,0],[108,.16,-90],[132,0,0],[215,.17,45],[285,0,0]]},V:{V1:[[0,0],[16,.18],[48,-.7],[86,0],[106,.16],[130,0],[215,.05],[285,0]]}},
wpw:{pr:100,qd:130,qt:390,F:{x:[[0,0,0],[45,.26,-45],[82,.85,5],[108,.08,-120],[130,0,0],[220,.02,170],[320,.18,150],[390,0,0]]},V:{V1:[[0,0],[45,.22],[82,.75],[108,-.15],[130,0],[230,-.03],[320,-.18],[390,0]],V2:[[0,0],[45,.3],[82,1.15],[108,-.25],[130,0],[230,-.02],[320,-.12],[390,0]],V3:[[0,0],[45,.3],[82,1.2],[108,-.25],[130,0],[230,0],[320,.1],[390,0]],V4:[[0,0],[45,.28],[82,1.2],[108,-.15],[130,0],[230,0],[320,.1],[390,0]],V5:[[0,0],[45,.24],[82,1],[108,-.1],[130,0],[230,0],[320,-.08],[390,0]],V6:[[0,0],[45,.2],[82,.8],[108,-.06],[130,0],[230,0],[320,-.1],[390,0]]}},
av1:{pr:280,s:420,D:2000},wenckebach:{D:2000,o:1600,P:[80,880,1680,2480,3280],r:[260,1140,2000,3460]},mobitz2:{D:2000,o:800,P:[80,880,1680,2480,3280],r:[240,1040,2640,3440]},
av3:{D:2000,o:300,P:[60,760,1460,2160,2860],r:[500,2000,3500],F:{x:LB(-20)},V:LV,np:1},
pvc:{D:2000,r:[260,{at:860,np:1,F:{x:LB(80)},V:LV},1860]},
vt:{rr:330,s:30,p0:1,F:{x:WF(-140)},V:map({V1:-.8,V2:-1,V3:-1,V4:-.9,V5:-.7,V6:-.6},wide)},
torsades:{D:2000,o:200,p0:1,r:[{at:330,qt:560,w:230},...[...Array(7)].map((_,i)=>({at:760+i*230,F:{x:[[0,0,0],[75,1,30],[160,.25,210],[230,0,0]]},V:Object.fromEntries(CH.map(n=>[n,tw(1)])),z:n=>Math.sin((i+.7)*.62+PH[n])*(n==='I'?.55:.95)}))]},
pacing:{p0:1,rr:860,F:{x:sx(-65)},V:map(PM,spike)},
rbbb:{qd:135,qt:410,F:{x:[[0,0,0],[12,.08,200],[40,.85,45],[74,.2,-60],[100,.34,180],[135,0,0],[240,0,0],[330,.26,40],[410,0,0]]},V:{V1:[[0,0],[18,.2],[44,-.35],[88,.75],[135,-.04],[240,-.05],[330,-.25],[410,0]],V2:[[0,0],[18,.3],[48,-.45],[90,.65],[135,-.04],[240,-.05],[330,-.22],[410,0]],V3:[[0,0],[24,.55],[56,-.4],[92,.25],[135,-.02],[240,-.02],[330,-.08],[410,0]],V4:[[0,0],[12,-.04],[38,1.1],[80,-.35],[135,0],[240,0],[330,.3],[410,0]],V5:[[0,0],[12,-.07],[38,1.05],[80,-.34],[135,0],[240,0],[330,.3],[410,0]],V6:[[0,0],[12,-.06],[38,.9],[80,-.32],[135,0],[240,0],[330,.25],[410,0]]}},
lbbb:{qd:150,qt:430,F:{x:LB(-10)},V:LV},
brugada:{V:{V1:cove(1),V2:cove(1.15),V3:[0,.6,-.6,.1,.3]}},'long-qt':{rr:1100,qt:560,w:230,D:2000},
'old-mi':{F:{x:[[0,0,0],[34,.42,-75],[70,.5,15],[98,0,0],[210,0,0],[312,.3,-60],[380,0,0]]}},
ischaemia:{F:{st:[.15,-135],t:[.1,45]},V:{V1:[0,.2,-.8,.05,.08],V2:[0,.35,-1.1,0,.25],V3:[0,.65,-.7,-.08,.15],V4:[-.04,1.15,-.35,-.18,.08],V5:[-.08,1.1,-.12,-.2,.06],V6:[-.08,.85,-.04,-.16,.06]}},
pericarditis:{pd:1,F:{x:[[0,0,0],[14,.05,200],[40,.8,50],[66,.08,-60],[90,.13,48],[150,.13,48],[290,.33,46],[390,0,0]]},V:{V1:[[0,0],[18,.2],[52,-.7],[90,-.05],[150,-.05],[290,-.04],[390,0]],V2:per(0,.4,-.9,1),V3:per(0,.7,-.5,1.05),V4:per(-.04,1.1,-.2,1.05),V5:per(-.05,1.05,-.05,1),V6:per(-.05,.85,-.02,.9)}},
pe:{rr:570,s:220,qt:330,w:150,F:{x:[[0,0,0],[18,.3,-55],[46,.6,70],[72,.38,175],[92,0,0],[180,0,0],[270,.24,-15],[330,0,0]]},V:{V1:[0,.3,-.6,-.03,-.22],V2:[0,.4,-.8,-.03,-.28],V3:[0,.6,-.7,-.02,-.24],V4:[0,.8,-.6,0,-.14],V5:[-.03,.8,-.45,0,.12],V6:[-.04,.7,-.38,0,.16]}},
hyperk:{pr:210,qd:125,qt:370,w:120,s:300,flatP:1,F:{p:[.04,50],q:[.05,200],r:[.75,50],s:[.3,-120],t:[.62,60]},V:{V1:[0,.2,-.7,0,.3],V2:[0,.35,-1,.02,1],V3:[0,.6,-.8,.02,1.1],V4:[-.03,.9,-.5,0,1],V5:[-.05,.9,-.35,0,.7],V6:[-.05,.75,-.25,0,.5]}},
hypok:{qt:390,D:1400,u:.22,F:{st:[.08,-130],t:[.05,45]},V:{V1:[0,.2,-.8,-.02,.02],V2:[0,.35,-1.1,-.05,.05],V3:[0,.65,-.7,-.07,.05],V4:[-.04,1.15,-.35,-.09,.04],V5:[-.08,1.1,-.12,-.09,.04],V6:[-.08,.85,-.04,-.07,.04]}},
hypoca:{qt:500,w:150},hyperca:{qt:290,w:165},
digitalis:{pr:200,F:{x:[[0,0,0],[14,.08,200],[40,.8,50],[64,.12,-70],[90,.02,-130],[110,.05,-130],[210,.2,-130],[310,.04,50],[350,0,0]]},V:{V4:scoop(-.04,1.15,-.35,.7),V5:scoop(-.08,1.1,-.12,1),V6:scoop(-.08,.85,-.04,1)}}};
Pn.av3.F.p=[.12,50];
const anterior={F:{r:[.7,30],st:[.1,-30],t:[.2,-10]},V:{V1:[0,.12,-.7,.16,.35],V2:[0,.25,-.8,.34,.75],V3:[0,.4,-.45,.4,.85],V4:[-.05,.7,-.15,.32,.7],V5:[-.06,.9,-.05,.12,.4],V6:[-.08,.85,-.04,.04,.28]}},
inferior={...inf(1),V:{V1:[0,.2,-.8,.02,.05],V2:[0,.4,-1,-.07,.15],V3:[0,.65,-.7,-.05,.25]}},
lateral={F:{r:[.7,30],st:[.18,-30],t:[.32,-22]},V:{V1:[0,.2,-.8,-.05,0],V2:[0,.4,-1,-.08,.15],V3:[0,.65,-.7,-.04,.25],V5:[-.1,.95,-.04,.2,.45],V6:[-.1,.75,0,.22,.45]}},
posterior={V:{V1:[0,.55,-.35,-.14,.2],V2:[0,.9,-.4,-.22,.45],V3:[0,.95,-.4,-.18,.42]}};
// name: [leads to look at, German, English, drawing]
const I={
normal:['','R wächst von V1 bis V5, S wird kleiner. aVR ist negativ.','R grows from V1 to V5, S shrinks. aVR is negative.'],
brady:['II','Sieht in allen Ableitungen normal aus, nur langsam. P am besten in II.','Looks normal in every lead, just slow. P is clearest in II.'],
af:['II V1','Flimmerwellen sieht man am besten in V1. Unregelmäßig ist es überall.','Fibrillation waves show best in V1. The rhythm is irregular everywhere.'],
flutter:['II III aVF V1','★ Negative Sägezähne in II, III, aVF. In V1 positiv, sie ähneln dort P-Wellen.','★ Negative saw-teeth in II, III, aVF. Upright in V1, where they look like P waves.'],
avnrt:['II III aVF V1','★ Pseudo-r′ in V1 und Pseudo-S in II, III, aVF: Das ist das rückläufige P.','★ Pseudo r′ in V1 and pseudo S in II, III, aVF: this is the retrograde P.'],
wpw:['III aVF V1 V2','Typ A (linke Bahn): Delta in V1 bis V6 positiv, hohes R in V1. ★ Negatives Delta in III und aVF täuscht einen Infarkt vor.','Type A (left pathway): delta upright in V1 to V6, tall R in V1. ★ Negative delta in III and aVF mimics an infarct.'],
av1:['II V1','PQ ist in jeder Ableitung gleich lang. In II messen.','PR is equally long in every lead. Measure it in II.'],
wenckebach:['II V1','Dieselbe Pause erscheint in allen Ableitungen. P in II und V1 suchen.','The same pause shows in every lead. Look for P in II and V1.'],
mobitz2:['II V1','Dieselbe Pause erscheint in allen Ableitungen. P in II und V1 suchen.','The same pause shows in every lead. Look for P in II and V1.'],
av3:['II V1','Hier breiter Ersatzrhythmus. P läuft in jeder Ableitung unabhängig weiter.','Broad escape rhythm here. P marches on independently in every lead.'],
pvc:['V1 II','Hier linksschenkelblockartig, Achse nach unten: Ursprung meist im rechten Ausflusstrakt.','Left bundle branch pattern with an inferior axis here: usually from the right outflow tract.'],
vt:['aVR V1 V2 V3 V4 V5 V6','★ aVR positiv mit I und aVF negativ, V1 bis V6 alle gleich gerichtet: Das spricht für VT.','★ aVR upright with I and aVF negative, V1 to V6 all pointing the same way: this favours VT.'],
torsades:['II V1','Die Drehung ist nicht in jeder Ableitung gleich gut zu sehen: mehrere ansehen.','The twisting is not equally clear in every lead: look at several.'],
pacing:['II III aVF V1','Reiz in der rechten Kammerspitze: V1 negativ wie beim Linksschenkelblock, II, III und aVF negativ.','Paced from the right ventricular apex: V1 negative as in left bundle branch block, II, III and aVF negative.'],
rbbb:['V1 V2 I aVL V5 V6','★ rsR′ und negatives T in V1 bis V3. Breites S in I, aVL, V5, V6.','★ rsR′ and negative T in V1 to V3. Broad S in I, aVL, V5, V6.'],
lbbb:['I aVL V5 V6 V1','★ Breites gekerbtes R in I, aVL, V5, V6, dort kein Q. Tiefes S in V1 bis V3, die leichte ST-Hebung dort gehört dazu.','★ Broad notched R in I, aVL, V5, V6 without Q. Deep S in V1 to V3, where slight ST elevation is expected.'],
stemi:[0,[['anterior','Vorderwand','Anterior','V1 V2 V3 V4','★ Hebung in V1 bis V4: Ramus interventricularis anterior (RIVA). Bei Hebung in I und aVL auch Senkung in III und aVF.','★ Elevation in V1 to V4: left anterior descending artery (LAD). With elevation in I and aVL also depression in III and aVF.',anterior],
['inferior','Hinterwand','Inferior','II III aVF','★ Hebung in II, III, aVF, Senkung in aVL. III höher als II: rechte Koronararterie. Dann V4R schreiben.','★ Elevation in II, III, aVF, depression in aVL. III higher than II: right coronary artery. Then record V4R.',inferior],
['lateral','Seitenwand','Lateral','I aVL V5 V6','★ Hebung in I, aVL, V5, V6, Senkung in III und aVF: Äste von RIVA oder Ramus circumflexus.','★ Elevation in I, aVL, V5, V6, depression in III and aVF: branches of the LAD or circumflex artery.',lateral],
['posterior','Streng posterior','Posterior','V1 V2 V3','★ Keine Hebung im Standard-EKG: Senkung mit hohem R in V1 bis V3. V7 bis V9 schreiben, dort ist die Hebung.','★ No elevation in the standard ECG: depression with tall R in V1 to V3. Record V7 to V9, where the elevation is.',posterior]]],
'old-mi':['II III aVF','Hier alter Hinterwandinfarkt: Q und negatives T in II, III, aVF. Das Q zeigt, welche Wand vernarbt ist.','Old inferior infarct here: Q and negative T in II, III, aVF. The Q shows which wall is scarred.'],
ischaemia:['I II V4 V5 V6 aVR','Senkung in I, II, V4 bis V6. ★ Hebung in aVR dazu: an den Hauptstamm denken.','Depression in I, II, V4 to V6. ★ With elevation in aVR: think of the left main artery.'],
pericarditis:['I II aVF V3 V4 V5 V6 aVR','★ Hebung in fast allen Ableitungen, keinem Gefäß zuzuordnen. In aVR (und V1) umgekehrt.','★ Elevation in almost all leads, matching no single artery. Reversed in aVR (and V1).'],
brugada:['V1 V2','★ Nur rechts präkordial: V1 bis V3. Der Rest ist normal.','★ Right chest leads only: V1 to V3. The rest is normal.'],
pe:['I III V1 V2 V3 V4','S in I, Q und negatives T in III. ★ Negatives T zugleich in III und V1 bis V4 ist am spezifischsten.','S in I, Q and negative T in III. ★ Negative T in III and V1 to V4 together is most specific.'],
hyperk:['V2 V3 V4 II','★ Spitze T-Wellen am deutlichsten in V2 bis V4, auch in II und III.','★ Peaked T waves are clearest in V2 to V4, also in II and III.'],
hypok:['V2 V3','★ U-Welle am besten in V2 und V3. ST-Senkung in vielen Ableitungen.','★ U wave best in V2 and V3. ST depression in many leads.'],
hypoca:['II V5','QT in II oder V5 messen. Das T selbst ist normal.','Measure QT in II or V5. The T wave itself is normal.'],
hyperca:['II V5','QT in II oder V5 messen. T beginnt fast direkt nach dem QRS.','Measure QT in II or V5. T starts almost directly after the QRS.'],
'long-qt':['II V5','QT in II oder V5 messen, dort ist das T-Ende am klarsten.','Measure QT in II or V5, where the end of T is clearest.'],
digitalis:['I II V5 V6','Muldenförmige Senkung vor allem in V4 bis V6, I und II.','Scooped depression mainly in V4 to V6, I and II.']};
const NO={vf:['Kreislaufstillstand: nicht auf 12 Ableitungen warten, sofort defibrillieren.','Cardiac arrest: do not wait for 12 leads, defibrillate at once.'],asystole:['Nulllinie in einer zweiten Ableitung bestätigen, Elektroden und Verstärkung prüfen. Reanimation dabei nicht unterbrechen.','Confirm the flat line in a second lead, check electrodes and gain. Do not stop resuscitation for it.']};
const star=s=>s.replace(/★/g,'<i class="ex" role="img" aria-label="★">★</i>');
const css=document.createElement('style');css.textContent=`
.l12{margin-top:16px}.l12 h2,.l12 h3{margin:0 0 6px;font-size:18px;font-weight:600;line-height:1.3}.l12 .pn{border:.5px solid var(--border-strong);border-radius:8px;overflow:hidden}
.l12 svg{display:block;width:100%;height:auto}.l12 p{margin:0 0 8px;font-size:15px;line-height:1.4}.l12 .ex{font-style:normal;color:light-dark(#854f0b,#fac775)}
.l12 .g1,.l12 .g2{fill:none;stroke:#e24b4a;stroke-opacity:.16;stroke-width:.6}.l12 .g2{stroke-opacity:.38;stroke-width:.7}.l12 .sp{fill:none;stroke:var(--border-strong);stroke-width:1}
.l12 .tr{fill:none;stroke:var(--text-primary);stroke-width:1.4;stroke-linejoin:round}.l12 .pn text{fill:var(--text-secondary);font-size:12px;font-weight:600;paint-order:stroke;stroke:var(--bg);stroke-width:3px}
.l12 .hl{fill:#1d9e75;fill-opacity:.17;stroke:#1d9e75;stroke-width:1.2}.l12 .pn text.on{fill:light-dark(#085041,#9fe1cb)}
.l12 .kn{margin:6px 0 0;font-size:13px;color:var(--text-secondary)}.l12 .sw{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}.l12 .sw button{min-height:44px;padding:0 12px;font-size:15px}.l12 .sw button[aria-pressed=true]{background:var(--text-primary);color:var(--bg);border-color:transparent}
.b12{margin-top:8px}
.cab{max-width:330px;margin:0 auto}.cab text{font:600 13px Barlow,"Segoe UI",Roboto,sans-serif;fill:var(--text-primary)}.cab .dg{font-weight:400;font-size:11px;fill:var(--text-secondary)}.cab .sn{font-size:12px}
.cab .ax{stroke:var(--border-stronger);stroke-width:1}.cab .ax.m{stroke-dasharray:3 4}.cab .sc{stroke:var(--bg);stroke-width:2;opacity:.5}.cab .sc.on{opacity:1}
.cab .iso{stroke:#d08700;stroke-width:3}.cab .vec{stroke:var(--red);stroke-width:4;stroke-linecap:round}.cab .kb{fill:var(--red);cursor:grab;touch-action:none}.cab .kh{fill:transparent;cursor:grab;touch-action:none}
.l12 output{display:block;margin:4px 0;text-align:center;font-size:18px;font-weight:600;line-height:1.3}.l12 output small{display:block;font-size:14px;font-weight:400;color:var(--text-secondary)}.l12 input[type=range]{display:block;width:100%;height:44px;margin:0;accent-color:var(--red)}
.test .l12 p,.test .l12 .hl,.test .l12 .sw,.test .l12.axw{display:none}.test .l12 .pn text.on{fill:var(--text-secondary)}`;document.head.append(css);
const watch=(box,draw)=>{let w=box.clientWidth;draw();new ResizeObserver(()=>{if(box.clientWidth&&box.clientWidth!==w){w=box.clientWidth;draw()}}).observe(box)};
const T={h:['All 12 leads','Alle 12 Ableitungen'],k:['Green: look here first. Same scale in every lead: 1 small box = 40 ms and 0.1 mV. Teaching drawing.','Grün: hier zuerst hinsehen. Überall gleicher Maßstab: 1 kleines Kästchen = 40 ms und 0,1 mV. Lehrzeichnung.'],b:['Show in 12 leads','In 12 Ableitungen zeigen']};
const leads=(id,host,de,head=1)=>{const x=I[id],root=document.createElement('div');root.className='l12';
if(NO[id]){root.innerHTML=`<p>${NO[id][de?0:1]}</p>`;host.append(root);return}if(!x)return;
const VAR=x[0]===0?x[1]:0;let v=0;root.innerHTML=(head?`<h2>${T.h[de]}</h2>`:'')+(VAR?`<div class="sw">${VAR.map((a,j)=>`<button type="button" data-j="${j}">${a[de?1:2]}</button>`).join('')}</div>`:'')+`<p></p><div class="pn" role="img"></div><p class="kn">${T.k[de]}</p>`;host.append(root);
const pn=root.querySelector('.pn'),draw=()=>{const a=VAR?VAR[v]:0,hl=(a?a[3]:x[0]).split(' '),tx=a?a[de?4:5]:x[de?1:2];root.querySelector('p').innerHTML=star(tx);pn.setAttribute('aria-label',T.h[de]);root.querySelectorAll('.sw button').forEach((b,j)=>b.setAttribute('aria-pressed',j===v));pn.innerHTML=sheet(a?a[6]:Pn[id],[...LIMB,...CH],2,Math.max(pn.clientWidth,280),hl)};
root.querySelectorAll('.sw button').forEach(b=>b.onclick=()=>{v=+b.dataset.j;draw()});watch(pn,draw)};
const btn=(id,host,de,name)=>{if(!I[id])return;const b=document.createElement('button');b.type='button';b.className='b12';b.textContent=T.b[de]+(name?': '+name:'');b.onclick=()=>{const d=document.createElement('div');b.replaceWith(d);leads(id,d,de,0)};host.append(b)};

// Cabrera circle: the axis can be turned, the six limb leads follow
const TY=[['rechts','Überdrehter Rechtstyp','Marked right axis',120,180,'#d4537e'],['rechtstyp','Rechtstyp','Rechtstyp (right axis)',90,120,'#7f77dd'],['steiltyp','Steiltyp','Steiltyp (vertical axis)',60,90,'#378add'],['indifferenz','Indifferenztyp','Indifferenztyp (normal axis)',30,60,'#1d9e75'],['linkstyp','Linkstyp','Linkstyp (horizontal axis)',-30,30,'#97c459'],['ueberdreht','Überdrehter Linkstyp','Überdrehter Linkstyp (left axis)',-90,-30,'#ef9f27'],['nw','Extreme Achse','Extreme axis',-180,-90,'#888780']];
const ST={rechtstyp:105,steiltyp:75,indifferenz:45,linkstyp:0,ueberdreht:-60,lagetyp:45},CAB=[['aVL',-30],['I',0],['−aVR',30],['II',60],['aVF',90],['III',120]];
const type=a=>a>120?TY[0]:a>90?TY[1]:a>60?TY[2]:a>=30?TY[3]:a>=-30?TY[4]:a>=-90?TY[5]:TY[6];
const sg=(a,g)=>{const c=Math.cos((a-g)*R);return Math.abs(c)<.06?'±':c>0?'+':'−'};
const axis=(id,host,de)=>{const root=document.createElement('div'),own=id==='lagetyp';root.className='l12 axw';let a=ST[id]??45;const c=170,r=104,pt=(g,q)=>[(c+q*Math.cos(g*R)).toFixed(1),(c+q*Math.sin(g*R)).toFixed(1)],arc=(p,q)=>{const[r1,r2]=[r+4,r+24],A=pt(p,r1),B=pt(q,r1),C=pt(q,r2),D=pt(p,r2);return`M${A}A${r1} ${r1} 0 0 1 ${B}L${C}A${r2} ${r2} 0 0 0 ${D}Z`};
root.innerHTML=`<h2>${de?'Cabrera-Kreis':'Cabrera circle'}</h2><p>${de?'Zieh den roten Pfeil: Er ist die Herzachse. Die sechs Ableitungen darunter drehen sich mit.':'Drag the red arrow: it is the heart axis. The six leads below follow it.'}</p>
<div class="cab"><svg viewBox="30 38 316 308" role="img" aria-label="${de?'Cabrera-Kreis mit den Lagetypen':'Cabrera circle with the axis types'}">${TY.map(t=>`<path class="sc" data-t="${t[0]}" fill="${t[5]}" d="${arc(t[3],t[4])}"/>`).join('')}${CAB.map(([n,g])=>{const p=pt(g,r),m=pt(g+180,r),l=pt(g,r+46);return`<line class="ax" x1="${c}" y1="${c}" x2="${p[0]}" y2="${p[1]}"/><line class="ax m" x1="${c}" y1="${c}" x2="${m[0]}" y2="${m[1]}"/><text x="${l[0]}" y="${l[1]}" text-anchor="middle" dominant-baseline="central">${n}<tspan class="dg" x="${l[0]}" dy="13">${(g>0?'+':g<0?'−':'')+Math.abs(g)}°</tspan></text>`}).join('')}
<line class="iso"/><line class="vec" x1="${c}" y1="${c}"/><circle class="kb" r="10"/><circle class="kh" r="26"/></svg></div>
<output aria-live="off"></output><div class="pn"></div><input type="range" min="-179" max="180" step="1" aria-label="${de?'Herzachse in Grad':'Heart axis in degrees'}">
<div class="sw">${TY.filter(t=>ST[t[0]]!==undefined).map(t=>`<button type="button" data-a="${ST[t[0]]}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
<p class="kn">${de?'Reihenfolge nach Cabrera: aVL, I, −aVR, II, aVF, III. Orange: Senkrechte zur Achse. Die Ableitung, die dort liegt, ist gleich weit positiv wie negativ. Lehrzeichnung.':'Cabrera order: aVL, I, −aVR, II, aVF, III. Orange: at right angles to the axis. The lead lying there is as much positive as negative. Teaching drawing.'}</p>${own?'':`<p><a href="#lagetyp">${de?'So bestimmst du den Lagetyp':'How to find the axis type'}</a></p>`}`;
host.append(root);const $=s=>root.querySelector(s),pn=$('.pn'),rg=$('input'),svg=$('.cab svg');
const draw=()=>{const t=type(a),p=pt(a,r-10),i1=pt(a+90,r),i2=pt(a-90,r),S=(s,o)=>Object.entries(o).forEach(([k,v])=>$(s).setAttribute(k,v));S('.vec',{x2:p[0],y2:p[1]});S('.kb',{cx:p[0],cy:p[1]});S('.kh',{cx:p[0],cy:p[1]});S('.iso',{x1:i1[0],y1:i1[1],x2:i2[0],y2:i2[1]});rg.value=a;
root.querySelectorAll('.sc').forEach(e=>e.classList.toggle('on',e.dataset.t===t[0]));root.querySelectorAll('.sw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t[0]));
const L=[['I',0],['II',60],['III',120],['aVL',-30],['aVF',90],['aVR',-150]].map(([n,g])=>n+' '+sg(a,g)).join(' · ');$('output').innerHTML=`${a>0?'+':a<0?'−':''}${Math.abs(a)}° · ${t[de?1:2]}<small>${L}</small>`;
pn.innerHTML=sheet({limb:1,D:900,s:240,rr:900,F:{p:[.1,50],q:[.12,a+90],r:[.75,a],s:[.12,a-90],t:[.2,a*.6+12]}},['aVL','II','I','aVF','−aVR','III'],3,Math.max(pn.clientWidth,280),[],.85)};
rg.oninput=()=>{a=+rg.value;draw()};root.querySelectorAll('.sw button').forEach(b=>b.onclick=()=>{a=+b.dataset.a;draw()});
let on=0;const mv=e=>{if(!on)return;const q=svg.getBoundingClientRect();a=Math.round(Math.atan2(38+(e.clientY-q.top)/q.height*308-c,30+(e.clientX-q.left)/q.width*316-c)/R);if(a===-180)a=180;draw()};
['.kh','.kb'].forEach(s=>$(s).addEventListener('pointerdown',e=>{on=1;$(s).setPointerCapture?.(e.pointerId);e.preventDefault()}));svg.addEventListener('pointermove',mv);['pointerup','pointercancel'].forEach(k=>svg.addEventListener(k,()=>on=0));watch(pn,draw)};
window.ecg12={show:(id,host,de)=>ST[id]!==undefined?axis(id,host,de?1:0):leads(id,host,de?1:0),btn:(id,host,de,name)=>ST[id]!==undefined?null:btn(id,host,de?1:0,name),make,Pn,I};
})();
// clinical scores. S: groups; a group with one entry list "c" is a tick list [text, points, points in the second variant], a group with "o" is a choice [text, points].
// f(sum, group answers, second sum) gives [result, meaning, what follows, 0 good | 1 middle | 2 high]. r: cards that show a button to this score
MED.scores=[
{id:'score-wells-tvt',t:['Wells score, deep vein thrombosis','Wells-Score: Beinvenenthrombose'],k:'Herz und Gefäße',e:'Wells score DVT,Wells criteria,deep vein thrombosis probability',s:'TVT: D-Dimer oder gleich Ultraschall?',o:'Ab 2 Punkten sofort Kompressionssonographie, bei 0–1 Punkt zuerst D-Dimer.',r:'beinvenenthrombose beinschwellung',
S:[{h:'Trifft zu',c:[['Aktive Tumorerkrankung',1],['Parese oder Ruhigstellung eines Beins (Verband)',1],['Bettruhe ≥ 3 Tage oder große Operation in den letzten 3 Monaten',1],['Druckschmerz im Verlauf der tiefen Venen',1],['Ganzes Bein geschwollen',1],['Unterschenkel ≥ 3 cm dicker als die Gegenseite',1],['Eindrückbares Ödem nur am symptomatischen Bein',1],['Oberflächliche Kollateralvenen (keine Varizen)',1],['Frühere Beinvenenthrombose',1],['Andere Diagnose mindestens ebenso wahrscheinlich',-2]]}],
f:s=>s>=2?[s,'Hohe Wahrscheinlichkeit','Kein D-Dimer, sofort Kompressionssonographie. Dauert sie: bis dahin antikoagulieren, wenn nichts dagegen spricht.',2]:[s,'Niedrige Wahrscheinlichkeit','D-Dimer. Normal: Thrombose ausgeschlossen. Erhöht: Kompressionssonographie.',0],
m:'## Deutung\n| Punkte | Wahrscheinlichkeit | Nächster Schritt |\n|---|---|---|\n| 0–1 | niedrig | D-Dimer |\n| ★ ≥ 2 | hoch | Kompressionssonographie |\n\nD-Dimer-Grenze: 500 µg/l, ab 50 Jahren ★ Alter × 10 µg/l.\n## Prüfungsfalle\nBei hoher Wahrscheinlichkeit hilft ein normales D-Dimer nicht weiter. Die Zeile mit der anderen Diagnose zieht 2 Punkte ab und wird gern vergessen.',
q:[['AWMF 065-002: Venenthrombose und Lungenembolie, S2k 2023','https://register.awmf.org/assets/guidelines/065-002l_S2k_Venenthrombose-Lungenembolie_2023-09.pdf']]},
{id:'score-wells-le',t:['Wells score, pulmonary embolism','Wells-Score: Lungenembolie'],k:'Herz und Gefäße',e:'Wells score PE,Wells criteria,pulmonary embolism probability',s:'Lungenembolie: D-Dimer oder gleich CT?',o:'Über 4 Punkte sofort CT-Angiographie, bei 0–4 Punkten zuerst D-Dimer. Nur bei stabilem Kreislauf.',r:'lungenembolie algo-lungenembolie dyspnoe brustschmerz',
S:[{h:'Trifft zu',c:[['Klinische Zeichen einer Beinvenenthrombose',3,1],['Lungenembolie wahrscheinlicher als eine andere Diagnose',3,1],['Herzfrequenz > 100/min',1.5,1],['Immobilisation oder Operation vor Kurzem (letzte 4 Wochen)',1.5,1],['Frühere Beinvenenthrombose oder Lungenembolie',1.5,1],['Hämoptyse',1,1],['Aktive Tumorerkrankung',1,1]]}],
f:(s,a,z)=>[...(s>4?[s,'Hohe Wahrscheinlichkeit','Kein D-Dimer, sofort CT-Angiographie der Pulmonalarterien.',2]:[s,'Niedrige Wahrscheinlichkeit','D-Dimer. Normal: Lungenembolie ausgeschlossen. Erhöht: CT-Angiographie.',0]),`Vereinfacht: ${z} (${z>=2?'hoch, ab 2':'niedrig, 0–1'})`],
w:'Hypotonie oder Schock: nicht rechnen, sondern Notfallablauf Lungenembolie.',
m:'## Deutung\n| Version | niedrig | hoch |\n|---|---|---|\n| ★ Original, zweistufig | 0–4 | über 4 |\n| Vereinfacht, je 1 Punkt | 0–1 | ab 2 |\n\nOriginal, dreistufig: 0–1 niedrig (2–6 % haben eine Lungenembolie), 2–6 mittel (17–24 %), ab 7 hoch (54–78 %).\n## Prüfungsfalle\nDer Score gilt für kreislaufstabile Patienten. Zwei Merkmale zählen 3 Punkte, nicht 1: Beinvenenthrombose-Zeichen und Lungenembolie als wahrscheinlichste Diagnose.',
q:[['AWMF 065-002: Venenthrombose und Lungenembolie, S2k 2023','https://register.awmf.org/assets/guidelines/065-002l_S2k_Venenthrombose-Lungenembolie_2023-09.pdf'],['DocCheck Flexikon: Wells-Score (4-Wochen-Grenze)','https://flexikon.doccheck.com/de/Wells-Score_(Lungenembolie)']]},
{id:'score-cha2ds2-va',t:['CHA₂DS₂-VA (formerly CHA₂DS₂-VASc)','CHA₂DS₂-VA (früher CHA₂DS₂-VASc)'],k:'Herz und Gefäße',e:'CHA2DS2-VA,CHA2DS2-VASc,CHADS-VASc,CHADSVASC,stroke risk atrial fibrillation',al:'CHA₂DS₂-VASc,CHA₂DS₂-VA,CHA2DS2-VASc,CHA2DS2-VA',s:'Vorhofflimmern: Schlaganfallrisiko',o:'Ab 2 Punkten antikoagulieren, bei 1 Punkt erwägen. Das Geschlecht zählt seit ESC 2024 nicht mehr.',r:'af flutter doak schlaganfall',
S:[{h:'Alter',o:[['unter 65',0],['65–74',1],['ab 75',2]]},{h:'Trifft zu',c:[['Herzinsuffizienz, auch mit erhaltener Pumpfunktion',1,1],['Hypertonie, auch wenn gut eingestellt',1,1],['Diabetes mellitus',1,1],['Früher Schlaganfall, TIA oder systemische Embolie',2,2],['Gefäßkrankheit: Herzinfarkt, pAVK oder Aortenplaque',1,1],['Weiblich (zählt nur im alten Score)',0,1]]}],
f:(s,a,z)=>[...(s>=2?[s,'Antikoagulation empfohlen','ESC 2024, Klasse I. DOAK oder Vitamin-K-Antagonist nach Klappenbefund wählen.',2]:s?[s,'Antikoagulation erwägen','ESC 2024, Klasse IIa. Mit dem Patienten entscheiden.',1]:[s,'Niedriges Risiko','Die ESC-Empfehlung zur Antikoagulation beginnt erst bei 1 Punkt. Regelmäßig neu berechnen.',0]),`Alter Score CHA₂DS₂-VASc: ${z}`],
m:'## Deutung\n| CHA₂DS₂-VA | Antikoagulation (ESC 2024) |\n|---|---|\n| 1 | erwägen (Klasse IIa) |\n| ★ ≥ 2 | empfohlen (Klasse I) |\n\nDer Score gilt für nichtvalvuläres Vorhofflimmern.\n## Prüfungsfalle\nÄltere Fragen nutzen noch CHA₂DS₂-VASc mit 1 Punkt für Frauen. ★ Zwei Merkmale zählen doppelt: Alter ab 75 und früherer Schlaganfall.\n## Merkhilfe\n**C**ongestive heart failure, **H**ypertension, **A**ge ab 75 (2), **D**iabetes, **S**troke (2), **V**ascular disease, **A**ge 65–74.',
q:[['ACC: Kernpunkte der ESC-Leitlinie Vorhofflimmern 2024','https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/09/17/04/05/2024-ESC-guidelines-for-AF-esc-2024'],['Europace 2024: Empfehlungsklassen','https://pmc.ncbi.nlm.nih.gov/articles/PMC11574616'],['Punktetabelle CHA₂DS₂-VA','https://pmc.ncbi.nlm.nih.gov/articles/PMC6954870/table/t1']]},
{id:'score-crb-65',t:['CRB-65 and CURB-65','CRB-65 und CURB-65'],k:'Infektion',e:'CRB-65,CURB-65,CRB65,CURB65,pneumonia severity',al:'CRB-65,CURB-65,CRB-65-Score',s:'Ambulant erworbene Pneumonie: Schweregrad',o:'CRB-65 von 0: ambulant möglich, wenn auch Sauerstoffsättigung und Begleitkrankheiten passen.',r:'pneumonie',
S:[{h:'Trifft zu',c:[['Neue Verwirrtheit',1,1],['Atemfrequenz ≥ 30/min',1,1],['Blutdruck systolisch < 90 oder diastolisch ≤ 60 mmHg',1,1],['Alter ≥ 65 Jahre',1,1],['Harnstoff > 7 mmol/l (> 42 mg/dl), nur für CURB-65',0,1]]}],
f:(s,a,z)=>[...(s>2?[s,'Hohes Risiko','Stationär, Intensivstation prüfen. Letalität im CAPNETZ-Register 23 %.',2]:s?[s,'Mittleres Risiko','Krankenhaus erwägen. Letalität im CAPNETZ-Register 6 %.',1]:[s,'Niedriges Risiko','Ambulant möglich, wenn SaO₂ > 92 %, keine instabile Begleitkrankheit und zu Hause versorgt.',0]),`CURB-65: ${z} (${z>2?'hoch':z>1?'mittel':'niedrig'})`],
m:'## Deutung\n| Risiko | CRB-65 | CURB-65 |\n|---|---|---|\n| niedrig | 0 | 0–1 |\n| mittel | 1–2 | 2 |\n| hoch | 3–4 | 3–5 |\n\nIn Deutschland empfohlen ist CRB-65, weil es ohne Labor geht.\n## Prüfungsfalle\n★ Nicht für die nosokomiale Pneumonie. Bei Heimbewohnern und Bettlägerigen schließt ein niedriger Wert eine hohe Letalität nicht aus. US-Quellen nennen Harnstoff-Stickstoff (BUN > 20 mg/dl), das ist nicht der deutsche Harnstoffwert.',
q:[['AWMF 020-020: ambulant erworbene Pneumonie, S3 2021','https://register.awmf.org/assets/guidelines/020-020l_S3_Behandlung-von-erwachsenen-Patienten-mit-ambulant-erworbener-Pneumonie__2021-05.pdf'],['Lim 2003: CURB-65','https://pmc.ncbi.nlm.nih.gov/articles/PMC1746657'],['CURB-65: Tabelle mit Vorgehen','https://pmc.ncbi.nlm.nih.gov/articles/PMC5022369/table/T3']]},
{id:'score-qsofa',t:['qSOFA','qSOFA'],k:'Infektion',e:'qSOFA,quick SOFA,sepsis screening',al:'qSOFA',s:'Infektion: Risiko für schlechten Verlauf',o:'Ab 2 Punkten hohes Risiko. Ein Wert unter 2 schließt eine Sepsis nicht aus.',r:'fieber-sepsis algo-sepsis',
S:[{h:'Trifft zu',c:[['Atemfrequenz ≥ 22/min',1],['Bewusstsein verändert (Glasgow Coma Scale < 15)',1],['Blutdruck systolisch ≤ 100 mmHg',1]]}],
f:s=>s>1?[s,'Hohes Risiko','Sepsis aktiv suchen: Laktat, Blutkulturen, Organfunktionen.',2]:[s,'Unter der Schwelle','★ Sepsis nicht ausgeschlossen. Bei Verdacht NEWS oder SIRS nutzen und Organfunktionen prüfen.',1],
m:'## Deutung\n★ Ab 2 Punkten ist das Sterberisiko bei Infektion erhöht. Die Surviving Sepsis Campaign 2021 empfiehlt klar, qSOFA nicht als einziges Suchwerkzeug zu nehmen: SIRS, NEWS und MEWS übersehen weniger.\n## Prüfungsfalle\nDie Definition der Sepsis ist ein Anstieg des SOFA-Scores um mindestens 2 Punkte, nicht ein qSOFA von 2.',
q:[['Surviving Sepsis Campaign 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/table/Tabb'],['Singer: Editorial zu qSOFA','https://discovery.ucl.ac.uk/id/eprint/10043188/1/Singer%20Annals%20qSOFA%20editorial%20Dec22.pdf']]},
{id:'score-gcs',t:['Glasgow Coma Scale (GCS)','Glasgow Coma Scale (GCS)'],k:'Nerven',e:'GCS,Glasgow Coma Scale,coma score',al:'GCS,Glasgow Coma Scale',s:'Bewusstsein: Augen, Sprache, Motorik',o:'3 bis 15 Punkte, immer die beste Reaktion zählt. 8 oder weniger heißt schwer.',r:'bewusstlosigkeit algo-trauma',
S:[{h:'Augen öffnen',l:'E',o:[['spontan',4],['auf Ansprache',3],['auf Schmerz (Druck)',2],['nicht',1]]},{h:'Beste Sprache',l:'V',o:[['orientiert',5],['verwirrt',4],['einzelne Wörter',3],['nur Laute',2],['keine',1]]},{h:'Beste Motorik',l:'M',o:[['befolgt Befehle',6],['gezielte Abwehr',5],['ungezielte Abwehr (normale Beugung)',4],['abnorme Beugung',3],['Streckung',2],['keine',1]]}],
f:(s,a)=>[...(s<9?[s,'Schwer','Atemweg gefährdet: Sicherung prüfen, Notfallteam rufen.',2]:s<13?[s,'Mittelschwer','Engmaschig wiederholen, Ursache klären.',1]:[s,s<15?'Leicht':'Normal',s<15?'Verlauf wiederholen: Ein Abfall zählt mehr als der Einzelwert.':'Beste Punktzahl, schließt eine Hirnverletzung nicht aus.',s<15?1:0]),`Notieren als E${a[0]} V${a[1]} M${a[2]}`],
m:'## Deutung\n| Punkte | Schädel-Hirn-Trauma |\n|---|---|\n| 13–15 | leicht |\n| 9–12 | mittelschwer |\n| ★ 3–8 | schwer |\n\nImmer die drei Teilwerte angeben, nicht nur die Summe.\n## Prüfungsfalle\n★ Der niedrigste Wert ist 3, nicht 0. Bei Intubation ist die Sprache nicht prüfbar, die Summe ist dann nicht verwertbar.',
q:[['StatPearls: Glasgow Coma Scale','https://www.ncbi.nlm.nih.gov/books/NBK513298/'],['Wortlaut der Skala nach Teasdale und Jennett','https://cdn.clinicaltrials.gov/large-docs/17/NCT02553317/Prot_000.pdf']]},
{id:'score-child-pugh',t:['Child-Pugh score','Child-Pugh-Score'],k:'Bauch',e:'Child-Pugh,Child-Turcotte-Pugh,CTP,cirrhosis severity',al:'Child-Pugh,Child-Pugh-Score',s:'Leberzirrhose: Schweregrad A bis C',o:'5–6 Punkte sind A, 7–9 sind B, 10–15 sind C.',r:'leberzirrhose oesophagusvarizen',
S:[{h:'Bilirubin (mg/dl)',o:[['< 2',1],['2–3',2],['> 3',3]]},{h:'Albumin (g/dl)',o:[['> 3,5',1],['2,8–3,5',2],['< 2,8',3]]},{h:'INR',o:[['< 1,7',1],['1,7–2,3',2],['> 2,3',3]]},{h:'Aszites',o:[['kein',1],['leicht',2],['mäßig bis stark',3]]},{h:'Enzephalopathie',o:[['keine',1],['Grad 1–2',2],['Grad 3–4',3]]}],
f:s=>s<7?[s,'Child A','Kompensiert. 2-Jahres-Überleben in älteren Daten etwa 85 %.',0]:s<10?[s,'Child B','Leberfunktion deutlich eingeschränkt. 2-Jahres-Überleben in älteren Daten etwa 60 %.',1]:[s,'Child C','Dekompensiert, an Transplantation denken. 2-Jahres-Überleben in älteren Daten etwa 35 %.',2],
m:'## Deutung\n| Klasse | Punkte | 2-Jahres-Überleben |\n|---|---|---|\n| A | 5–6 | 85 % |\n| B | 7–9 | 60 % |\n| C | 10–15 | 35 % |\n\nBei primär biliärer Cholangitis und primär sklerosierender Cholangitis gelten für Bilirubin andere Grenzen: unter 4, 4–10, über 10 mg/dl.\n## Prüfungsfalle\n★ Der niedrigste Wert ist 5, nicht 0. Transaminasen gehören nicht dazu.\n## Merkhilfe\n**ABCDE**: Albumin, Bilirubin, Coagulation (INR), Distension (Aszites), Enzephalopathie.',
q:[['MSD Manual: Child-Turcotte-Pugh','https://www.msdmanuals.com/professional/multimedia/table/child-turcotte-pugh-scoring-system'],['World J Gastroenterol 2007: Überleben','https://pmc.ncbi.nlm.nih.gov/articles/PMC4205305/table/T3']]},
{id:'score-blatchford',t:['Glasgow-Blatchford score','Glasgow-Blatchford-Score'],k:'Bauch',e:'Glasgow-Blatchford,GBS,upper GI bleeding score',al:'Glasgow-Blatchford-Score,Glasgow-Blatchford',s:'Obere GI-Blutung: ambulant oder stationär?',o:'0–1 Punkt: ambulant möglich. Ab 2 Punkten stationär und Endoskopie innerhalb von 24 Stunden.',r:'gi-blutung algo-gi-blutung ulkuskrankheit',
S:[{h:'Harnstoff in mmol/l (mg/dl)',o:[['< 6,5 (< 39)',0],['6,5–7,9 (39–47)',2],['8–9,9 (48–59)',3],['10–24,9 (60–149)',4],['≥ 25 (≥ 150)',6]]},{h:'Geschlecht',n:1,o:[['Mann',0],['Frau',0]]},{h:'Hämoglobin (g/dl), Mann',on:[1,0],o:[['≥ 13',0],['12–12,9',1],['10–11,9',3],['< 10',6]]},{h:'Hämoglobin (g/dl), Frau',on:[1,1],o:[['≥ 12',0],['10–11,9',1],['< 10',6]]},{h:'Blutdruck systolisch (mmHg)',o:[['≥ 110',0],['100–109',1],['90–99',2],['< 90',3]]},{h:'Trifft zu',c:[['Puls ≥ 100/min',1],['Meläna',1],['Synkope',2],['Lebererkrankung',2],['Herzinsuffizienz',2]]}],
f:s=>s<2?[s,'Sehr niedriges Risiko','Ambulante Behandlung mit ambulanter Endoskopie möglich (ESGE 2021).',0]:[s,'Behandlung in der Klinik','Erst Kreislauf stabilisieren, dann Endoskopie innerhalb von 24 Stunden.',2],
m:'## Deutung\n★ 0–1 Punkt: ambulant möglich. Ab 2 Punkten: Kreislauf stabilisieren, Endoskopie innerhalb von 24 Stunden. Eine Endoskopie unter 12 Stunden bringt laut ESGE 2021 keinen Vorteil.\n## Prüfungsfalle\nDer Score wird vor der Endoskopie berechnet, das Alter zählt nicht. US-Quellen nennen Harnstoff-Stickstoff (BUN). Die mg/dl hier sind Harnstoff, aus mmol/l mal 6 umgerechnet.',
q:[['ESGE-Leitlinie 2021: nichtvariköse obere GI-Blutung','https://pubmed.ncbi.nlm.nih.gov/33567467/'],['Punktetabelle Glasgow-Blatchford','https://pmc.ncbi.nlm.nih.gov/articles/PMC4753192/table/T5']]}
];
// English for the scores: x(text) for single strings, m for the text sections. Points and limits stay in MED.scores alone
MED.scoreEn={x:{'Herz und Gefäße':'Heart and vessels','Infektion':'Infection','Nerven':'Neurology','Bauch':'Abdomen','Trifft zu':'Applies',
'TVT: D-Dimer oder gleich Ultraschall?':'DVT: D-dimer or straight to ultrasound?','Ab 2 Punkten sofort Kompressionssonographie, bei 0–1 Punkt zuerst D-Dimer.':'2 points or more: compression ultrasound at once. 0–1 point: D-dimer first.',
'Aktive Tumorerkrankung':'Active cancer','Parese oder Ruhigstellung eines Beins (Verband)':'Paresis or immobilization of a leg (cast)','Bettruhe ≥ 3 Tage oder große Operation in den letzten 3 Monaten':'Bed rest ≥ 3 days or major surgery in the last 3 months','Druckschmerz im Verlauf der tiefen Venen':'Tenderness along the deep veins','Ganzes Bein geschwollen':'Entire leg swollen','Unterschenkel ≥ 3 cm dicker als die Gegenseite':'Calf ≥ 3 cm larger than the other side','Eindrückbares Ödem nur am symptomatischen Bein':'Pitting edema in the symptomatic leg only','Oberflächliche Kollateralvenen (keine Varizen)':'Collateral superficial veins (not varicose)','Frühere Beinvenenthrombose':'Previous deep vein thrombosis','Andere Diagnose mindestens ebenso wahrscheinlich':'Another diagnosis at least as likely',
'Hohe Wahrscheinlichkeit':'High probability','Niedrige Wahrscheinlichkeit':'Low probability','Kein D-Dimer, sofort Kompressionssonographie. Dauert sie: bis dahin antikoagulieren, wenn nichts dagegen spricht.':'No D-dimer, compression ultrasound at once. If it is delayed: anticoagulate until then unless contraindicated.','D-Dimer. Normal: Thrombose ausgeschlossen. Erhöht: Kompressionssonographie.':'D-dimer. Normal: thrombosis ruled out. Raised: compression ultrasound.',
'Lungenembolie: D-Dimer oder gleich CT?':'Pulmonary embolism: D-dimer or straight to CT?','Über 4 Punkte sofort CT-Angiographie, bei 0–4 Punkten zuerst D-Dimer. Nur bei stabilem Kreislauf.':'More than 4 points: CT angiography at once. 0–4 points: D-dimer first. Only if hemodynamically stable.',
'Klinische Zeichen einer Beinvenenthrombose':'Clinical signs of deep vein thrombosis','Lungenembolie wahrscheinlicher als eine andere Diagnose':'Pulmonary embolism more likely than another diagnosis','Herzfrequenz > 100/min':'Heart rate > 100/min','Immobilization oder Operation vor Kurzem (letzte 4 Wochen)':'Recent immobilization or surgery (last 4 weeks)','Frühere Beinvenenthrombose oder Lungenembolie':'Previous deep vein thrombosis or pulmonary embolism','Hämoptyse':'Hemoptysis',
'Kein D-Dimer, sofort CT-Angiographie der Pulmonalarterien.':'No D-dimer, CT pulmonary angiography at once.','D-Dimer. Normal: Lungenembolie ausgeschlossen. Erhöht: CT-Angiographie.':'D-dimer. Normal: pulmonary embolism ruled out. Raised: CT angiography.','Hypotonie oder Schock: nicht rechnen, sondern Notfallablauf Lungenembolie.':'Hypotension or shock: do not calculate, go to the pulmonary embolism emergency steps.',
'Vorhofflimmern: Schlaganfallrisiko':'Atrial fibrillation: stroke risk','Ab 2 Punkten antikoagulieren, bei 1 Punkt erwägen. Das Geschlecht zählt seit ESC 2024 nicht mehr.':'2 points or more: anticoagulate. 1 point: consider it. Sex no longer counts since ESC 2024.','Alter':'Age','unter 65':'under 65','ab 75':'75 or older','Herzinsuffizienz, auch mit erhaltener Pumpfunktion':'Heart failure, including preserved ejection fraction','Hypertonie, auch wenn gut eingestellt':'Hypertension, even if well controlled','Diabetes mellitus':'Diabetes mellitus','Früher Schlaganfall, TIA oder systemische Embolie':'Previous stroke, TIA or systemic embolism','Gefäßkrankheit: Herzinfarkt, pAVK oder Aortenplaque':'Vascular disease: myocardial infarction, PAD or aortic plaque','Weiblich (zählt nur im alten Score)':'Female (counts in the old score only)',
'Antikoagulation empfohlen':'Anticoagulation recommended','ESC 2024, Klasse I. DOAK oder Vitamin-K-Antagonist nach Klappenbefund wählen.':'ESC 2024, class I. Choose a DOAC or a vitamin K antagonist according to the valve findings.','Antikoagulation erwägen':'Consider anticoagulation','ESC 2024, Klasse IIa. Mit dem Patienten entscheiden.':'ESC 2024, class IIa. Decide together with the patient.','Niedriges Risiko':'Low risk','Die ESC-Empfehlung zur Antikoagulation beginnt erst bei 1 Punkt. Regelmäßig neu berechnen.':'The ESC recommendation for anticoagulation starts at 1 point. Recalculate regularly.',
'Ambulant erworbene Pneumonie: Schweregrad':'Community-acquired pneumonia: severity','CRB-65 von 0: ambulant möglich, wenn auch Sauerstoffsättigung und Begleitkrankheiten passen.':'CRB-65 of 0: outpatient care possible if oxygen saturation and comorbidities allow it.','Neue Verwirrtheit':'New confusion','Atemfrequenz ≥ 30/min':'Respiratory rate ≥ 30/min','Blutdruck systolisch < 90 oder diastolisch ≤ 60 mmHg':'Blood pressure systolic < 90 or diastolic ≤ 60 mmHg','Alter ≥ 65 Jahre':'Age ≥ 65 years','Harnstoff > 7 mmol/l (> 42 mg/dl), nur für CURB-65':'Urea > 7 mmol/l (> 42 mg/dl), for CURB-65 only',
'Hohes Risiko':'High risk','Stationär, Intensivstation prüfen. Letalität im CAPNETZ-Register 23 %.':'Admit, assess for intensive care. Mortality in the CAPNETZ registry 23%.','Mittleres Risiko':'Intermediate risk','Krankenhaus erwägen. Letalität im CAPNETZ-Register 6 %.':'Consider admission. Mortality in the CAPNETZ registry 6%.','Ambulant möglich, wenn SaO₂ > 92 %, keine instabile Begleitkrankheit und zu Hause versorgt.':'Outpatient care possible if SaO₂ > 92%, no unstable comorbidity and care at home is secured.',
'Infektion: Risiko für schlechten Verlauf':'Infection: risk of a poor outcome','Ab 2 Punkten hohes Risiko. Ein Wert unter 2 schließt eine Sepsis nicht aus.':'2 points or more: high risk. A score below 2 does not rule out sepsis.','Atemfrequenz ≥ 22/min':'Respiratory rate ≥ 22/min','Bewusstsein verändert (Glasgow Coma Scale < 15)':'Altered mental status (Glasgow Coma Scale < 15)','Blutdruck systolisch ≤ 100 mmHg':'Systolic blood pressure ≤ 100 mmHg','Sepsis aktiv suchen: Laktat, Blutkulturen, Organfunktionen.':'Actively look for sepsis: lactate, blood cultures, organ function.','Unter der Schwelle':'Below the threshold','★ Sepsis nicht ausgeschlossen. Bei Verdacht NEWS oder SIRS nutzen und Organfunktionen prüfen.':'★ Sepsis not ruled out. If suspected, use NEWS or SIRS and check organ function.',
'Bewusstsein: Augen, Sprache, Motorik':'Consciousness: eyes, verbal, motor','3 bis 15 Punkte, immer die beste Reaktion zählt. 8 oder weniger heißt schwer.':'3 to 15 points, the best response always counts. 8 or less means severe.','Augen öffnen':'Eye opening','spontan':'spontaneous','auf Ansprache':'to speech','auf Schmerz (Druck)':'to pain (pressure)','nicht':'none','Beste Sprache':'Best verbal response','orientiert':'oriented','verwirrt':'confused','einzelne Wörter':'single words','nur Laute':'sounds only','keine':'none','Beste Motorik':'Best motor response','befolgt Befehle':'obeys commands','gezielte Abwehr':'localizes pain','ungezielte Abwehr (normale Beugung)':'withdraws (normal flexion)','abnorme Beugung':'abnormal flexion','Streckung':'extension',
'Schwer':'Severe','Atemweg gefährdet: Sicherung prüfen, Notfallteam rufen.':'Airway at risk: assess need to secure it, call the emergency team.','Mittelschwer':'Moderate','Engmaschig wiederholen, Ursache klären.':'Repeat at short intervals, find the cause.','Leicht':'Mild','Normal':'Normal','Verlauf wiederholen: Ein Abfall zählt mehr als der Einzelwert.':'Repeat over time: a drop matters more than a single value.','Beste Punktzahl, schließt eine Hirnverletzung nicht aus.':'Best possible score, does not rule out a brain injury.',
'Leberzirrhose: Schweregrad A bis C':'Cirrhosis: severity A to C','5–6 Punkte sind A, 7–9 sind B, 10–15 sind C.':'5–6 points are A, 7–9 are B, 10–15 are C.','Bilirubin (mg/dl)':'Bilirubin (mg/dl)','Albumin (g/dl)':'Albumin (g/dl)','INR':'INR','Aszites':'Ascites','kein':'none','leicht':'mild','mäßig bis stark':'moderate to severe','Enzephalopathie':'Encephalopathy','Grad 1–2':'Grade 1–2','Grad 3–4':'Grade 3–4',
'Child A':'Child A','Child B':'Child B','Child C':'Child C','Kompensiert. 2-Jahres-Überleben in älteren Daten etwa 85 %.':'Compensated. 2-year survival in older data about 85%.','Leberfunktion deutlich eingeschränkt. 2-Jahres-Überleben in älteren Daten etwa 60 %.':'Liver function clearly impaired. 2-year survival in older data about 60%.','Dekompensiert, an Transplantation denken. 2-Jahres-Überleben in älteren Daten etwa 35 %.':'Decompensated, consider transplantation. 2-year survival in older data about 35%.',
'Obere GI-Blutung: ambulant oder stationär?':'Upper GI bleeding: outpatient or inpatient?','0–1 Punkt: ambulant möglich. Ab 2 Punkten stationär und Endoskopie innerhalb von 24 Stunden.':'0–1 point: outpatient care possible. 2 points or more: admit, endoscopy within 24 hours.','Harnstoff in mmol/l (mg/dl)':'Urea in mmol/l (mg/dl)','Geschlecht':'Sex','Mann':'Male','Frau':'Female','Hämoglobin (g/dl), Mann':'Hemoglobin (g/dl), male','Hämoglobin (g/dl), Frau':'Hemoglobin (g/dl), female','Blutdruck systolisch (mmHg)':'Systolic blood pressure (mmHg)','Puls ≥ 100/min':'Pulse ≥ 100/min','Meläna':'Melena','Synkope':'Syncope','Lebererkrankung':'Liver disease','Herzinsuffizienz':'Heart failure',
'Sehr niedriges Risiko':'Very low risk','Ambulante Behandlung mit ambulanter Endoskopie möglich (ESGE 2021).':'Outpatient care with outpatient endoscopy possible (ESGE 2021).','Behandlung in der Klinik':'Treat in hospital','Erst Kreislauf stabilisieren, dann Endoskopie innerhalb von 24 Stunden.':'Stabilize the circulation first, then endoscopy within 24 hours.',
'AWMF 065-002: Venenthrombose und Lungenembolie, S2k 2023':'AWMF 065-002: venous thrombosis and pulmonary embolism, S2k 2023 (German)','DocCheck Flexikon: Wells-Score (4-Wochen-Grenze)':'DocCheck Flexikon: Wells score, 4-week limit (German)','ACC: Kernpunkte der ESC-Leitlinie Vorhofflimmern 2024':'ACC: key points of the ESC atrial fibrillation guideline 2024','Europace 2024: Empfehlungsklassen':'Europace 2024: classes of recommendation','Punktetabelle CHA₂DS₂-VA':'CHA₂DS₂-VA points table','AWMF 020-020: ambulant erworbene Pneumonie, S3 2021':'AWMF 020-020: community-acquired pneumonia, S3 2021 (German)','CURB-65: Tabelle mit Vorgehen':'CURB-65: table with management','Singer: Editorial zu qSOFA':'Singer: editorial on qSOFA','Wortlaut der Skala nach Teasdale und Jennett':'Wording of the scale by Teasdale and Jennett','World J Gastroenterol 2007: Überleben':'World J Gastroenterol 2007: survival','ESGE-Leitlinie 2021: nichtvariköse obere GI-Blutung':'ESGE guideline 2021: non-variceal upper GI bleeding','Punktetabelle Glasgow-Blatchford':'Glasgow-Blatchford points table'},
// parts of the third result line, which holds numbers
p:[['Vereinfacht: ','Simplified: '],['hoch, ab 2','high, 2 or more'],['niedrig, 0–1','low, 0–1'],['Alter Score ','Old score '],['(hoch)','(high)'],['(mittel)','(intermediate)'],['(niedrig)','(low)'],['Notieren als ','Record as ']],
m:{
'score-wells-tvt':'## Interpretation\n| Points | Probability | Next step |\n|---|---|---|\n| 0–1 | low | D-dimer |\n| ★ ≥ 2 | high | Compression ultrasound |\n\nD-dimer cut-off: 500 µg/l, from age 50 ★ age × 10 µg/l.\n## Exam trap\nWith a high probability a normal D-dimer does not help. The line with the other diagnosis takes away 2 points and is easily forgotten.',
'score-wells-le':'## Interpretation\n| Version | low | high |\n|---|---|---|\n| ★ Original, two-level | 0–4 | over 4 |\n| Simplified, 1 point each | 0–1 | 2 or more |\n\nOriginal, three-level: 0–1 low (2–6% have a pulmonary embolism), 2–6 intermediate (17–24%), 7 or more high (54–78%).\n## Exam trap\nThe score is for hemodynamically stable patients. Two items count 3 points, not 1: signs of deep vein thrombosis, and pulmonary embolism as the most likely diagnosis.',
'score-cha2ds2-va':'## Interpretation\n| CHA₂DS₂-VA | Anticoagulation (ESC 2024) |\n|---|---|\n| 1 | consider (class IIa) |\n| ★ ≥ 2 | recommended (class I) |\n\nThe score is for non-valvular atrial fibrillation.\n## Exam trap\nOlder questions still use CHA₂DS₂-VASc with 1 point for women. ★ Two items count double: age 75 or older and previous stroke.\n## Memory aid\n**C**ongestive heart failure, **H**ypertension, **A**ge 75 or older (2), **D**iabetes, **S**troke (2), **V**ascular disease, **A**ge 65–74.',
'score-crb-65':'## Interpretation\n| Risk | CRB-65 | CURB-65 |\n|---|---|---|\n| low | 0 | 0–1 |\n| intermediate | 1–2 | 2 |\n| high | 3–4 | 3–5 |\n\nGermany recommends CRB-65 because it needs no lab test.\n## Exam trap\n★ Not for hospital-acquired pneumonia. In nursing home residents and bedridden patients a low score does not rule out a high mortality. US sources give blood urea nitrogen (BUN > 20 mg/dl), which is not the same as the German urea value.',
'score-qsofa':'## Interpretation\n★ From 2 points the risk of death from infection is raised. The Surviving Sepsis Campaign 2021 clearly advises against qSOFA as the only screening tool: SIRS, NEWS and MEWS miss fewer cases.\n## Exam trap\nSepsis is defined as a rise in the SOFA score of at least 2 points, not as a qSOFA of 2.',
'score-gcs':'## Interpretation\n| Points | Traumatic brain injury |\n|---|---|\n| 13–15 | mild |\n| 9–12 | moderate |\n| ★ 3–8 | severe |\n\nAlways give the three part scores, not just the sum.\n## Exam trap\n★ The lowest score is 3, not 0. In intubated patients the verbal response cannot be tested, so the sum cannot be used.',
'score-child-pugh':'## Interpretation\n| Class | Points | 2-year survival |\n|---|---|---|\n| A | 5–6 | 85% |\n| B | 7–9 | 60% |\n| C | 10–15 | 35% |\n\nIn primary biliary cholangitis and primary sclerosing cholangitis other bilirubin limits apply: under 4, 4–10, over 10 mg/dl.\n## Exam trap\n★ The lowest score is 5, not 0. Transaminases are not part of it.\n## Memory aid\n**ABCDE**: Albumin, Bilirubin, Coagulation (INR), Distension (ascites), Encephalopathy.',
'score-blatchford':'## Interpretation\n★ 0–1 point: outpatient care possible. 2 points or more: stabilize the circulation, endoscopy within 24 hours. According to ESGE 2021, endoscopy within 12 hours brings no benefit.\n## Exam trap\nThe score is calculated before endoscopy, and age does not count. US sources give blood urea nitrogen (BUN). The mg/dl values here are urea, converted from mmol/l by a factor of 6.'}};
