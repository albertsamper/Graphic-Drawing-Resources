/* ---------- app shell ---------- */
const VAL={};LS.forEach(l=>{VAL[l.id]={seed:7};l.c.forEach(c=>VAL[l.id][c.k]=c.v);dfV(VAL[l.id])});
let cur=LS[0],pend=0,anim=0;
const c1=$('#c1'),c2=$('#c2');
function render(){const v=VAL[cur.id],S1=sc(),S2=sc();
  cur.a(v,S1);r3(c1,S1,typeof cur.cen==='function'?cur.cen(v):cur.cen,typeof cur.r==='function'?cur.r(v):cur.r);
  r2(c2,S2,cur.b(v,S2));
  if(cur.steps)$('#key').innerHTML='<b>'+cur.c.find(c=>c.k==='st').o.find(o=>o[0]===v.st)[1]+':</b> '+(typeof cur.steps==='function'?cur.steps(v):cur.steps)[v.st];$('#out').innerHTML=cur.o?cur.o(v).map(([k,x])=>`<div${x.length>14?' style="grid-column:1/-1;white-space:normal"':''}><b>${k}</b>${x}</div>`).join(''):''}
const draw=()=>{if(!pend)pend=requestAnimationFrame(()=>{pend=0;render()})};
function syncCtl(){const v=VAL[cur.id];cur.c.forEach(c=>{if(c.t==='s'){$('#c-'+c.k).value=v[c.k];$('#o-'+c.k).textContent=fu(c.u,v[c.k])}else if(c.t==='d')dfY(c,v);else if(c.t==='c')$('#c-'+c.k).checked=!!v[c.k];else document.querySelectorAll(`[data-k="${c.k}"]`).forEach(b=>b.setAttribute('aria-pressed',String(c.o[+b.dataset.i][0]===v[c.k])))})}
function buildCtl(){$('#ctl').innerHTML=cur.c.map(c=>c.t==='s'?`<div class="row"><label for="c-${c.k}">${c.l}</label><input id="c-${c.k}" type="range" min="${c.min}" max="${c.max}" step="${c.st}"><output id="o-${c.k}" for="c-${c.k}"></output></div>`
  :c.t==='d'?dfH(c):c.t==='c'?`<label class="chk"><input type="checkbox" id="c-${c.k}">${c.l}</label>`
  :`<div class="row segrow"><span class="lab">${c.l}</span><div class="seg" role="group" aria-label="${c.l}">${c.o.map((o,i)=>`<button type="button" data-k="${c.k}" data-i="${i}">${o[1]}</button>`).join('')}</div></div>`).join('');
  const bt=$('#btns');bt.querySelectorAll('.x').forEach(e=>e.remove());(cur.btn||[]).forEach(([l,f],i)=>{const b=document.createElement('button');b.className='btn x'+(i?'':' pri');b.type='button';b.textContent=l;b.onclick=()=>{f(VAL[cur.id]);syncCtl();draw()};bt.insertBefore(b,$('#reset'))});
  syncCtl()}
$('#ctl').addEventListener('input',e=>{const t=e.target,k=t.id.slice(2),c=cur.c.find(x=>x.k===k);if(!c)return;if(c.t==='d'){const v=VAL[cur.id];v[k]=+t.value;if(dfV(v)){v.st=0;syncCtl();draw()}else dfY(c,v);return}VAL[cur.id][k]=c.t==='c'?(t.checked?1:0):+t.value;syncCtl();draw()});
$('#ctl').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const c=cur.c.find(x=>x.k===b.dataset.k);VAL[cur.id][c.k]=c.o[+b.dataset.i][0];syncCtl();draw()});
function setCam(){cam.yaw=cur.cam?cur.cam[0]:-.6;cam.pitch=cur.cam?cur.cam[1]:.45;cam.z=1}
function nav(){
  $('#blocks').innerHTML=BL.map((b,i)=>`<button type="button" role="tab" data-b="${i}" aria-selected="${cur.bk===i}"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${b.i}</svg>${b.n}</button>`).join('');
  const ls=LS.filter(l=>l.bk===cur.bk);$('#lessons').innerHTML=ls.map((l,i)=>`<button type="button" data-l="${l.id}" aria-pressed="${l===cur}"${l.ex?' class="ex"':''}>${l.ex?l.t:(i+1)+'. '+l.t}</button>`).join('')}
function select(id,push){const l=LS.find(x=>x.id===id)||LS[0];cancelAnimationFrame(anim);anim=0;cur=l;setCam();
  $('#tt').textContent=l.t;$('#cap').textContent=l.cap;$('#key').innerHTML=l.key||'';$('#l1').textContent=l.l1;$('#l2').textContent=l.l2;
  $('#leg').innerHTML=l.leg.map(([c,t])=>`<span><i style="background:var(--${c})"></i>${t}</span>`).join('');
  $('#play').hidden=!l.anim;nav();buildCtl();draw();if(push&&location.hash!=='#'+l.id)try{history.replaceState(null,'','#'+l.id)}catch(e){}}
$('#blocks').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b)select(LS.find(l=>l.bk===+b.dataset.b).id,1)});
$('#lessons').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)select(b.dataset.l,1)});
$('#reset').onclick=()=>{cur.c.forEach(c=>VAL[cur.id][c.k]=c.v);dfV(VAL[cur.id]);setCam();syncCtl();draw()};
$('#rv').onclick=()=>{setCam();draw()};
$('#play').onclick=()=>{const c=cur.c.find(x=>x.k===cur.anim),v=VAL[cur.id];if(!c)return;cancelAnimationFrame(anim);
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,from=v[c.k]>=c.max-(c.max-c.min)*.02?c.min:v[c.k],dur=2600*(c.max-from)/(c.max-c.min)+200,t0=performance.now();
  if(rm){v[c.k]=c.max;syncCtl();draw();return}
  const step=t=>{const k=Math.min(1,(t-t0)/dur),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;v[c.k]=from+(c.max-from)*e;syncCtl();render();if(k<1)anim=requestAnimationFrame(step);else anim=0};anim=requestAnimationFrame(step)};
let drag=null;
c1.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];c1.setPointerCapture(e.pointerId);c1.style.cursor='grabbing'});
c1.addEventListener('pointermove',e=>{if(!drag)return;cam.yaw-=(e.clientX-drag[0])*.008;cam.pitch=Math.max(-.15,Math.min(1.5,cam.pitch+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];draw()});
const end=()=>{drag=null;c1.style.cursor='grab'};c1.addEventListener('pointerup',end);c1.addEventListener('pointercancel',end);
c1.addEventListener('dblclick',()=>{setCam();draw()});
c1.addEventListener('wheel',e=>{e.preventDefault();cam.z=Math.max(.5,Math.min(3,cam.z*Math.exp(-e.deltaY*.0012)));draw()},{passive:false});
c1.style.touchAction='none';c1.style.cursor='grab';
const ro=new ResizeObserver(draw);ro.observe(c1);ro.observe(c2);
const retheme=()=>{readC();draw()};
const mo=new MutationObserver(retheme);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',retheme);
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&id!==cur.id&&LS.some(l=>l.id===id))select(id)});
readC();select(location.hash.slice(1));if(document.fonts)document.fonts.ready.then(draw);
{const u1=document.getElementById('urv'),u2=document.getElementById('urv2');if(u1&&u2)u2.src=u1.src}
