/* Fitxer únic: les cinc eines van dins d'aquest mateix document i s'obren en un marc a pantalla completa.
   L'adreça guarda on ets: #Diedric/peca obre la lliçó «peca» del dièdric. */
(function(){
var AP=['Diedric','Axonometria','Perspectiva','Ombres','Cobertes'],fr=null,cur=null,sy=0,T0='',box=document.getElementById('gdapp');
var lang=function(){return document.documentElement.lang==='es'?'es':'ca'};
var setLang=function(l){if(l!==lang())document.getElementById('lang').click()};
var parse=function(){var m=/^#(\w+)(?:\/([\w-]*))?$/.exec(location.hash);return m&&AP.indexOf(m[1])>=0?{a:m[1],l:m[2]||''}:null};
function src(a,l){var t=document.getElementById('gd-'+a).textContent.split('<@').join('<');
  return t.replace('<head>',function(){return'<head><script>window.GDBOOT='+JSON.stringify({lang:lang(),l:l})+'<\/script>'})}
function open(a,l){var f=document.createElement('iframe');f.title=a;f.setAttribute('allow','fullscreen; clipboard-write');f.srcdoc=src(a,l);
  f.onload=function(){try{document.title=f.contentDocument.title}catch(e){}f.focus()};
  if(!cur){sy=window.scrollY;T0=document.title}
  if(fr)fr.remove();box.appendChild(f);fr=f;cur=a;box.hidden=false;document.documentElement.classList.add('inapp')}
function close(){if(!cur)return;fr.remove();fr=null;cur=null;box.hidden=true;document.documentElement.classList.remove('inapp');document.title=lang()==='es'?'Representación lineal':'Representació lineal';window.scrollTo(0,sy)}
function route(){var r=parse();if(r)open(r.a,r.l);else close()}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-app]');if(!a)return;e.preventDefault();
  location.hash=a.getAttribute('href').split('.html')[0]},true);
addEventListener('hashchange',route);
addEventListener('message',function(e){if(!fr||e.source!==fr.contentWindow||!e.data)return;var d=e.data;
  if(d.gd==='home'){location.hash='inici'}
  else if(d.gd==='at'){try{history.replaceState(null,'','#'+cur+'/'+d.l)}catch(x){}}
  else if(d.gd==='lang'){setLang(d.v);open(cur,d.l)}});
route()})();
