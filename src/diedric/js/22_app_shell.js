/* ---------- app shell ---------- */
const VAL={};LS.forEach(l=>{VAL[l.id]={seed:7};l.c.forEach(c=>VAL[l.id][c.k]=c.v);dfV(VAL[l.id])});
let cur=LS[0],pend=0,anim=0;
const c1=$('#c1'),c2=$('#c2');
function render(){const v=VAL[cur.id],S1=sc(),S2=sc();if(typeof cur.leg==='function')$('#leg').innerHTML=cur.leg(v).map(([c,t])=>`<span><i style="background:var(--${c})"></i>${t}</span>`).join('');
  const e=cur.a(v,S1)||[[0,0,0],8];r3(c1,S1,e[0],e[1]);
  r2(c2,S2,cur.b(v,S2));
  if(cur.steps){const _l=cur.c.find(x=>x.k==='st').o[v.st][1],_s=String((typeof cur.steps==='function'?cur.steps(v):cur.steps)[v.st]),_m=_l.match(/^(\d+\.)\s*(.*)$/);$('#key').innerHTML=_m&&_s.startsWith(_m[2]+':')?'<b>'+_m[1]+'</b> '+_s:'<b>'+_l+':</b> '+_s}$('#out').innerHTML=cur.o?cur.o(v).map(([k,x])=>`<div><b>${k}</b>${x}</div>`).join(''):''}
const draw=()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;render()})};
function syncCtl(){const v=VAL[cur.id];if(cur.pl)$('#play').hidden=!cur.pl(v);cur.c.forEach(c=>{if(c.sh){const e=document.getElementById('c-'+c.k)||document.querySelector('#ctl [data-k="'+c.k+'"]'),r=e&&e.closest('.row,.chk');if(r)r.hidden=!c.sh(v)}});cur.c.forEach(c=>{if(c.t==='s'){$('#c-'+c.k).value=v[c.k];$('#o-'+c.k).textContent=fu(c.u,v[c.k])}else if(c.t==='d')dfY(c,v);else if(c.t==='c')$('#c-'+c.k).checked=!!v[c.k];else document.querySelectorAll(`[data-k="${c.k}"]`).forEach(b=>b.setAttribute('aria-pressed',String(c.o[+b.dataset.i][0]===v[c.k])))})}
function buildCtl(){$('#ctl').innerHTML=cur.c.map(c=>c.t==='s'?`<div class="row"><label for="c-${c.k}">${c.l}</label><input id="c-${c.k}" type="range" min="${c.min}" max="${c.max}" step="${c.st}"><output id="o-${c.k}" for="c-${c.k}"></output></div>`
  :c.t==='d'?dfH(c):c.t==='c'?`<label class="chk"><input type="checkbox" id="c-${c.k}">${c.l}</label>`
  :`<div class="row segrow"><span class="lab">${c.l}</span><div class="seg" role="group" aria-label="${c.l}">${c.o.map((o,i)=>`<button type="button" data-k="${c.k}" data-i="${i}">${o[1]}</button>`).join('')}</div></div>`).join('');
  const bt=$('#btns');bt.querySelectorAll('.x').forEach(e=>e.remove());(cur.btn||[]).forEach(([l,f],i)=>{const b=document.createElement('button');b.className='btn x'+(i?'':' pri');b.type='button';b.textContent=l;b.onclick=()=>{f(VAL[cur.id]);syncCtl();draw()};bt.insertBefore(b,$('#reset'))});
  syncCtl()}
$('#ctl').addEventListener('input',e=>{const t=e.target,k=t.id.slice(2),c=cur.c.find(x=>x.k===k);if(!c)return;if(c.t==='d'){const v=VAL[cur.id];v[k]=+t.value;if(dfV(v)){v.st=0;syncCtl();draw()}else dfY(c,v);return}VAL[cur.id][k]=c.t==='c'?(t.checked?1:0):+t.value;if(cur.on)cur.on(VAL[cur.id],k);syncCtl();draw()});
$('#ctl').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const c=cur.c.find(x=>x.k===b.dataset.k);VAL[cur.id][c.k]=c.o[+b.dataset.i][0];if(cur.on)cur.on(VAL[cur.id],c.k);const go=c.k==='st'&&stepA();syncCtl();draw();if(go)$('#play').onclick()});
const AUT=()=>(typeof cur.au==='function'?cur.au(VAL[cur.id]):cur.au)||[];
function stepA(){const v=VAL[cur.id];cancelAnimationFrame(anim);anim=0;let go=false;AUT().forEach(([k,ss,af])=>{const c=cur.c.find(x=>x.k===k);if(ss.includes(v.st)){v[k]=c.min;cur.anim=k;go=true}else v[k]=v.st<ss[0]?c.v:af==null?c.max:af});return go}
function setCam(){cam.yaw=cur.cam?cur.cam[0]:-.5;cam.pitch=cur.cam?cur.cam[1]:.3;cam.z=1;v2.z=1;v2.x=0;v2.y=0}
function nav(){
  $('#blocks').innerHTML=BL.map((b,i)=>`<button type="button" role="tab" data-b="${i}" aria-selected="${cur.bk===i}"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${b.i}</svg>${b.n}</button>`).join('');
  const sb=BL[cur.bk].sb;$('#subs').hidden=!sb;$('#subs').innerHTML=(sb||[]).map((n,i)=>`<button type="button" data-s="${i}" aria-pressed="${(cur.sb||0)===i}">${n}</button>`).join('');
  const ls=LS.filter(l=>l.bk===cur.bk&&(l.sb||0)===(cur.sb||0));$('#lessons').innerHTML=ls.map((l,i)=>`<button type="button" data-l="${l.id}" aria-pressed="${l===cur}"${l.ex?' class="ex"':''}>${l.ex?l.t:(i+1)+'. '+l.t}</button>`).join('')}
function select(id,push){let l=LS.find(x=>x.id===id)||LS[0];if(l.bk<0)l=LS.find(x=>x.id===l.to)||LS[0];/* lliçons que només fa servir el generador */cancelAnimationFrame(anim);anim=0;cur=l;setCam();
  $('#tt').textContent=l.t;$('#cap').textContent=l.cap;$('#key').innerHTML=l.key||'';$('#l1').textContent=l.l1;$('#l2').textContent=l.l2;
  $('#leg').innerHTML=(typeof l.leg==='function'?l.leg(VAL[l.id]):l.leg).map(([c,t])=>`<span><i style="background:var(--${c})"></i>${t}</span>`).join('');
  $('#play').hidden=!l.anim;nav();buildCtl();draw();if(push&&location.hash!=='#'+l.id)try{history.replaceState(null,'','#'+l.id)}catch(e){}}
$('#blocks').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b)select(LS.find(l=>l.bk===+b.dataset.b).id,1)});
$('#subs').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)select(LS.find(l=>l.bk===cur.bk&&(l.sb||0)===+b.dataset.s).id,1)});
$('#lessons').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)select(b.dataset.l,1)});
$('#reset').onclick=()=>{cur.c.forEach(c=>VAL[cur.id][c.k]=c.v);dfV(VAL[cur.id]);setCam();syncCtl();draw()};
$('#rv').onclick=()=>{setCam();draw()};
$('#play').onclick=()=>{const v=VAL[cur.id];const au=AUT();if(au.length&&!au.some(a=>a[1].includes(v.st))){v.st=au[0][1][0];if(cur.on)cur.on(v,'st');stepA();syncCtl()}const c=cur.c.find(x=>x.k===cur.anim);if(!c)return;cancelAnimationFrame(anim);
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,from=v[c.k]>=c.max-(c.max-c.min)*.02?c.min:v[c.k],dur=(cur.anim==='k'&&cur.du||2600)*(c.max-from)/(c.max-c.min)+200,t0=performance.now();
  if(rm){v[c.k]=c.max;syncCtl();draw();return}
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;v[c.k]=Math.round((from+(c.max-from)*e)/c.st)*c.st;syncCtl();render();if(k<1)anim=requestAnimationFrame(step);else anim=0};anim=requestAnimationFrame(step)};
let drag=null;
c1.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];c1.setPointerCapture(e.pointerId);c1.style.cursor='grabbing'});
c1.addEventListener('pointermove',e=>{if(!drag)return;cam.yaw-=(e.clientX-drag[0])*.008;cam.pitch=Math.max(-.15,Math.min(1.5,cam.pitch+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];draw()});
const end=()=>{drag=null;c1.style.cursor='grab'};c1.addEventListener('pointerup',end);c1.addEventListener('pointercancel',end);
c1.addEventListener('dblclick',()=>{setCam();draw()});
c1.addEventListener('wheel',e=>{e.preventDefault();cam.z=Math.max(.5,Math.min(4,cam.z*Math.exp(-e.deltaY*.0012)));draw()},{passive:false});
c1.style.touchAction='none';c1.style.cursor='grab';
let drag2=null;const pts2=new Map();
c2.addEventListener('pointerdown',e=>{pts2.set(e.pointerId,[e.clientX,e.clientY]);drag2=[e.clientX,e.clientY];c2.setPointerCapture(e.pointerId);c2.style.cursor='grabbing'});
c2.addEventListener('pointermove',e=>{if(!pts2.has(e.pointerId))return;const pr=[...pts2.values()];if(pr.length===2){const a=pr[0],b=pr[1],d0=Math.hypot(a[0]-b[0],a[1]-b[1]);pts2.set(e.pointerId,[e.clientX,e.clientY]);const q=[...pts2.values()],d1=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(d0>0)zoom2(d1/d0,(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2);return}
  pts2.set(e.pointerId,[e.clientX,e.clientY]);v2.x+=e.clientX-drag2[0];v2.y+=e.clientY-drag2[1];drag2=[e.clientX,e.clientY];draw()});
const end2=e=>{pts2.delete(e.pointerId);const r=[...pts2.values()];drag2=r.length?r[0]:null;c2.style.cursor='grab'};c2.addEventListener('pointerup',end2);c2.addEventListener('pointercancel',end2);
function zoom2(f,X,Y){const r=c2.getBoundingClientRect(),mx=X-r.left-r.width/2,my=Y-r.top-r.height/2,nz=Math.max(.6,Math.min(8,v2.z*f)),g=nz/v2.z;v2.x=mx-(mx-v2.x)*g;v2.y=my-(my-v2.y)*g;v2.z=nz;draw()}
c2.addEventListener('wheel',e=>{e.preventDefault();zoom2(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
c2.addEventListener('dblclick',()=>{v2.z=1;v2.x=0;v2.y=0;draw()});
c2.style.touchAction='none';c2.style.cursor='grab';
$('#rv2').onclick=()=>{v2.z=1;v2.x=0;v2.y=0;draw()};
const ro=new ResizeObserver(draw);ro.observe(c1);ro.observe(c2);
const retheme=()=>{readC();draw()};
const mo=new MutationObserver(retheme);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',retheme);
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&id!==cur.id&&LS.some(l=>l.id===id))select(id)});
readC();select(location.hash.slice(1));if(document.fonts)document.fonts.ready.then(draw);
{const u1=document.getElementById('urv'),u2=document.getElementById('urv2');if(u1&&u2)u2.src=u1.src}
