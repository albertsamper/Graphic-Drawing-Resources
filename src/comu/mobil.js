/* Mòbil: barra de passos fixa, full de controls, fileres desplaçables amb indicació, pessigar per ampliar el model 3D */
(function(){
var T=function(s){return window.GDT?window.GDT(s):s};
var mob=function(){return matchMedia('(max-width:760px)').matches};
function init(){
 if(document.getElementById('gdm-bar'))return;
 var stage=document.querySelector('.stage'),box=document.querySelector('.ctl'),lessons=document.getElementById('lessons');
 /* fileres de blocs i de lliçons: degradat on hi ha més contingut i la peça activa centrada */
 var fu=function(el){el.classList.toggle('gdm-l',el.scrollLeft>2);el.classList.toggle('gdm-r',el.scrollLeft+el.clientWidth<el.scrollWidth-2)};
 var centre=function(el,b){if(!b||el.scrollWidth<=el.clientWidth)return;var er=el.getBoundingClientRect(),br=b.getBoundingClientRect();el.scrollTo({left:Math.max(0,el.scrollLeft+(br.left-er.left)-(el.clientWidth-br.width)/2),behavior:'smooth'})};
 [document.getElementById('blocks'),lessons].forEach(function(el){if(!el)return;
  el.addEventListener('scroll',function(){fu(el)},{passive:true});
  new MutationObserver(function(){fu(el);if(mob())centre(el,el.querySelector('[aria-selected=true],[aria-pressed=true]'))}).observe(el,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-selected','aria-pressed']});
  addEventListener('resize',function(){fu(el)});fu(el);if(mob())setTimeout(function(){centre(el,el.querySelector('[aria-selected=true],[aria-pressed=true]'))},60)});
 /* textos d'ajuda per a pantalla tàctil */
 var H=[['Arrossega per girar · roda per ampliar','Arrossega per girar · pessiga per ampliar'],['Roda per ampliar · arrossega per moure','Pessiga per ampliar · arrossega per moure']],hd=false;
 var hints=function(){if(hd)return;hd=true;document.querySelectorAll('.panel .hint').forEach(function(h){var t=h.textContent.trim();H.forEach(function(p){if(t===p[0]||t===T(p[0]))h.textContent=p[1]})})};
 var mc=matchMedia('(pointer:coarse)');if(mc.matches)hints();else{if(mc.addEventListener)mc.addEventListener('change',function(){if(mc.matches)hints()});addEventListener('pointerdown',function(e){if(e.pointerType==='touch')hints()},true)}
 /* pessigar amb dos dits sobre el model 3D: es tradueix en el mateix zoom que la roda del ratolí */
 var c1=document.getElementById('c1');
 if(c1&&c1.parentElement){var fig=c1.parentElement,P=new Map(),d0=0,lock=false;
  var dist=function(){var q=Array.from(P.values());return Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])};
  fig.addEventListener('pointerdown',function(e){if(e.target!==c1||e.pointerType==='mouse')return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){lock=true;d0=dist()}},true);
  fig.addEventListener('pointermove',function(e){if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(!lock)return;e.stopPropagation();if(P.size<2)return;var d1=dist(),q=Array.from(P.values());
   if(d0>0&&d1>0&&d1!==d0)c1.dispatchEvent(new WheelEvent('wheel',{deltaY:-Math.log(d1/d0)/0.0012,clientX:(q[0][0]+q[1][0])/2,clientY:(q[0][1]+q[1][1])/2,bubbles:true,cancelable:true}));d0=d1},true);
  var up=function(e){P.delete(e.pointerId);if(P.size===0)lock=false};
  fig.addEventListener('pointerup',up,true);fig.addEventListener('pointercancel',up,true)}
 if(!box)return;
 /* barra inferior: pas anterior, pas actual, pas següent i botó de controls */
 var bar=document.createElement('div');bar.id='gdm-bar';bar.setAttribute('data-nt','');
 bar.innerHTML='<button type="button" class="gdm-nav" id="gdm-prev">‹</button><div class="gdm-lab" id="gdm-lab"></div><button type="button" class="gdm-nav" id="gdm-next">›</button><button type="button" class="gdm-ctl" id="gdm-ctl" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span></span></button>';
 document.body.appendChild(bar);document.body.classList.add('gdm');
 var prev=bar.querySelector('#gdm-prev'),next=bar.querySelector('#gdm-next'),lab=bar.querySelector('#gdm-lab'),cb=bar.querySelector('#gdm-ctl');
 prev.setAttribute('aria-label',T('Pas anterior'));next.setAttribute('aria-label',T('Pas següent'));
 var steps=function(){return Array.from(box.querySelectorAll('[data-k="st"]'))};
 var cur=function(s){for(var i=0;i<s.length;i++)if(s[i].getAttribute('aria-pressed')==='true')return i;return 0};
 var setOpen=function(o){document.body.classList.toggle('gdm-open',o);cb.setAttribute('aria-expanded',o?'true':'false');cb.lastChild.textContent=T(o?'Tanca':'Controls')};
 var show=function(force){if(!stage||!mob())return;var r=stage.getBoundingClientRect();if(force||r.bottom<90||r.top>innerHeight*.45)scrollTo({top:Math.max(0,scrollY+r.top-8),behavior:'smooth'})};
 var upd=function(){var s=steps(),has=s.length>0;bar.classList.toggle('nost',!has);lab.textContent='';var b=document.createElement('b');lab.appendChild(b);
  if(has){var i=cur(s);b.textContent=s[i].textContent.trim();var sp=document.createElement('span');sp.textContent=(i+1)+' / '+s.length;lab.appendChild(sp);prev.disabled=i<=0;next.disabled=i>=s.length-1}
  else{var tt=document.getElementById('tt');b.textContent=tt?tt.textContent.trim():''}};
 var go=function(d){var s=steps();if(!s.length)return;var i=cur(s),j=Math.max(0,Math.min(s.length-1,i+d));if(j!==i){s[j].click();show()}};
 prev.addEventListener('click',function(){go(-1)});next.addEventListener('click',function(){go(1)});
 cb.addEventListener('click',function(){var o=!document.body.classList.contains('gdm-open');setOpen(o);if(o)show(true)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('gdm-open'))setOpen(false)});
 if(lessons)lessons.addEventListener('click',function(e){if(e.target.closest('button'))setOpen(false)});
 var bl=document.getElementById('blocks');if(bl)bl.addEventListener('click',function(e){if(e.target.closest('button'))setOpen(false)});
 var q=0,sch=function(){if(q)return;q=requestAnimationFrame(function(){q=0;upd()})};
 new MutationObserver(sch).observe(box,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']});
 var tt=document.getElementById('tt');if(tt)new MutationObserver(sch).observe(tt,{subtree:true,childList:true,characterData:true});
 setOpen(false);upd()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
