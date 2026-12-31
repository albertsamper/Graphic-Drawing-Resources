
/* Dissenya un examen. Cada eina s'obre en un marc ocult i torna les pàgines d'enunciat i de solució; aquí s'ajunten en dos PDF. */
(function(){
var $=function(i){return document.getElementById(i)},lg=function(){return document.documentElement.lang==='es'?'es':'ca'};
/* x: [català, castellà] */
var x=function(p){return typeof p==='string'?p:p[lg()==='es'?1:0]};
var ANY=['Qualsevol','Cualquiera'],POL=[['A',ANY],['T',['Tetraedre','Tetraedro']],['C',['Cub','Cubo']],['O',['Octaedre','Octaedro']],['D',['Dodecaedre','Dodecaedro']],['I',['Icosaedre','Icosaedro']]];
var DT={reg:[['Poliedre recolzat sobre el PH','Poliedro apoyado sobre el PH'],{tp:'R',pp:'reg'}],cara:[['Poliedre a partir d’una cara','Poliedro a partir de una cara'],{tp:'R',pp:'cara'}],trn:[['Poliedre truncat','Poliedro truncado'],{tp:'R',pp:'trn'}],tri:[['Triedre trirectangle','Triedro trirrectángulo'],{tp:'R',pp:'tri'}],
 irr:[['Recta i recta','Recta y recta'],{tp:'N',pi:'irr'}],irp:[['Recta i pla','Recta y plano'],{tp:'N',pi:'irp'}],ipp:[['Pla i pla','Plano y plano'],{tp:'N',pi:'ipp'}],irs:[['Recta i sòlid','Recta y sólido'],{tp:'N',pi:'irs'}],ips:[['Secció plana d’un sòlid','Sección plana de un sólido'],{tp:'N',pi:'ips'}],ipr:[['Prisma i prisma','Prisma y prisma'],{tp:'N',pi:'ipr'}],mac:[['Macla, buidat i volum comú','Macla, vaciado y volumen común'],{tp:'N',pi:'mac'}],
 Pd:[['Prisma: desenvolupament','Prisma: desarrollo'],{tp:'P',du:'d'}],Pp:[['Prisma: perpendicularitat','Prisma: perpendicularidad'],{tp:'P',du:'p'}],Qd:[['Piràmide: desenvolupament','Pirámide: desarrollo'],{tp:'Q',du:'d'}],Qp:[['Piràmide: perpendicularitat','Pirámide: perpendicularidad'],{tp:'Q',du:'p'}],
 fig:[['Figura en un pla oblic','Figura en un plano oblicuo'],{tp:'F',pf:'fig'}],dpp:[['Distància d’un punt a un pla','Distancia de un punto a un plano'],{tp:'F',pf:'dpp'}],dpr:[['Distància d’un punt a una recta','Distancia de un punto a una recta'],{tp:'F',pf:'dpr'}]};
var GR=[['R*',['Poliedres','Poliedros'],['reg','cara','trn','tri']],['N*',['Interseccions','Intersecciones'],['irr','irp','ipp','irs','ips','ipr','mac']],['V*',['Prismes i piràmides','Prismas y pirámides'],['Pd','Pp','Qd','Qp']],['F*',['Figures i distàncies','Figuras y distancias'],['fig','dpp','dpr']]];
var EDL=[null,['un prisma','un prisma'],['composició de prismes','composición de prismas'],['amb osques i graons','con muescas y escalones'],['amb coberta inclinada','con cubierta inclinada'],['edificis','edificios']];
/* les cinc eines, en l'ordre de la portada: f = desplegables, lv = dificultats, ln = què vol dir cada dificultat */
var AP={
 Axonometria:{n:['Axonometria','Axonometría'],lv:5,f:[
   {k:'fg',l:['Tipus de figura','Tipo de figura'],o:[['A',ANY],['c',['Amb cercles o arcs','Con círculos o arcos']],['p',['Sense cercles','Sin círculos']]]},
   {k:'t',l:['Terna d’eixos','Terna de ejes'],o:[['A',ANY],['iso',['Isomètrica','Isométrica']],['din','DIN 5'],['cav',['Cavallera','Caballera']],['mil','Militar']]},
   {k:'nv',l:['Vistes donades','Vistas dadas'],o:[['A',ANY],['3',['Projecció horitzontal, vertical i perfil','Proyección horizontal, vertical y perfil']],['2',['Projeccions horitzontal i vertical','Proyecciones horizontal y vertical']]]}],
  h:['La dificultat canvia la figura: de prismes rectes a plans oblics i volums que se superposen. La complexitat, la terna i les vistes que es donen.','La dificultad cambia la figura: de prismas rectos a planos oblicuos y volúmenes que se superponen. La complejidad, la terna y las vistas que se dan.']},
 Diedric:{n:['Dièdric','Diédrico'],lv:4,f:[{k:'ty',l:['Tipus d’exercici','Tipo de ejercicio'],g:1},{k:'pk',l:['Poliedre','Poliedro'],o:POL,sh:function(v){return['R*','reg','cara','trn'].indexOf(v.ty)>=0}}],
  h:['La dificultat canvia el tipus de sòlid. La complexitat, la posició i les dades.','La dificultad cambia el tipo de sólido. La complejidad, la posición y los datos.']},
 Cobertes:{n:['Cobertes','Cubiertas'],lv:4,f:[{k:'pd',l:['Pendents','Pendientes'],o:[[0,['Iguals','Iguales']],[1,['Diferents','Diferentes']]]},{k:'pv',l:['Pla vertical (mitgera o capcer)','Plano vertical (medianera o hastial)'],o:[[0,'No'],[1,['Sí','Sí']]]}],
  ln:[null,['planta ortogonal senzilla','planta ortogonal sencilla'],['planta ortogonal amb ales','planta ortogonal con alas'],['angles oblics','ángulos oblicuos'],['amb patis','con patios']],
  h:['La complexitat hi afegeix ales, osques i vèrtexs.','La complejidad añade alas, muescas y vértices.']},
 Perspectiva:{n:['Perspectiva cònica','Perspectiva cónica'],s:['Perspectiva','Perspectiva'],lv:5,f:[{k:'tp',l:['Tipus de perspectiva','Tipo de perspectiva'],o:[['*',ANY],['F',['Frontal','Frontal']],['A',['Angulada','Oblicua']]]}],ln:EDL,
  h:['La complexitat hi afegeix peces.','La complejidad añade piezas.']},
 Ombres:{n:['Ombres','Sombras'],lv:5,f:[{k:'tp',l:['Sistema','Sistema'],o:[['*',ANY],['A',['Axonomètric','Axonométrico']],['D',['Dièdric','Diédrico']]]}],ln:[null,EDL[1],EDL[2],['amb voladís o porxo','con voladizo o porche'],['amb cobertes inclinades','con cubiertas inclinadas'],EDL[5]],
  h:['La complexitat hi afegeix peces, un pal o una paret que rep l’ombra, i canvia la llum.','La complejidad añade piezas, un palo o una pared que recibe la sombra, y cambia la luz.']}};
var OR=['Axonometria','Diedric','Cobertes','Perspectiva','Ombres'],MAX=15;
var X={ca:{q:['Dificultat ',': '],df:'dificultat',cx:'complexitat',p:'punts',p1:'punt',one:'1 exercici',n:' exercicis',tot:' punts en total',up:'Amunt',dn:'Avall',ch:'Canvia’l',rm:'Elimina l’exercici ',ptl:'Puntuació de l’exercici ',less:'Menys',more:'Més',
  full:'Un examen pot tenir fins a 15 exercicis.',add:'Afegit a l’examen.',wait:'Preparant l’exercici ',of:' de ',mk:'Muntant el PDF…',ok:'S’ha desat ',can:'Descàrrega cancel·lada.',dl:'Aquesta vista no permet desar fitxers. Obre l’aplicació al navegador i torna-ho a provar.',
  eo:'No s’ha pogut obrir l’eina «',eo2:'». Comprova que tots els fitxers de l’aplicació són a la mateixa carpeta i torna-ho a provar.',eg:'No s’ha pogut generar l’exercici ',chd:'Exercici canviat.',
  tt:'Examen de representació lineal',phd:'p. ex. 14/3/2027',phu:'p. ex. 2 hores',nom:'Nom i cognoms:',gr:'Grup:',dat:'Data:',dur:'Durada:',nota:'Qualificació',ex:'Exercici',pu:'Punts',ref:'Referència',total:'Total',ind:'Indicacions',sol:'Solucions',pg:'pàgina ',
  crt:'Criteris de correcció',crn:['Repartiment orientatiu: adapta’l al teu curs. Un error que s’arrossega es descompta una sola vegada, si la resta del procediment és correcta.','Si l’exercici es resol bé per un altre camí, puntua les parts equivalents.'],
  fe:'examen_enunciats.pdf',fs:'examen_solucions.pdf',app:'Eines gràfiques de la representació lineal · ETSA, Universitat Rovira i Virgili',ap2:'Aplicació creada per Albert Samper, Professor Titular d’Universitat · albert.samper@urv.cat'},
 es:{q:['Dificultad ',': '],df:'dificultad',cx:'complejidad',p:'puntos',p1:'punto',one:'1 ejercicio',n:' ejercicios',tot:' puntos en total',up:'Subir',dn:'Bajar',ch:'Cambiarlo',rm:'Eliminar el ejercicio ',ptl:'Puntuación del ejercicio ',less:'Menos',more:'Más',
  full:'Un examen puede tener hasta 15 ejercicios.',add:'Añadido al examen.',wait:'Preparando el ejercicio ',of:' de ',mk:'Montando el PDF…',ok:'Se ha guardado ',can:'Descarga cancelada.',dl:'Esta vista no permite guardar archivos. Abre la aplicación en el navegador y vuelve a intentarlo.',
  eo:'No se ha podido abrir la herramienta «',eo2:'». Comprueba que todos los archivos de la aplicación están en la misma carpeta y vuelve a intentarlo.',eg:'No se ha podido generar el ejercicio ',chd:'Ejercicio cambiado.',
  tt:'Examen de representación lineal',phd:'p. ej. 14/3/2027',phu:'p. ej. 2 horas',nom:'Nombre y apellidos:',gr:'Grupo:',dat:'Fecha:',dur:'Duración:',nota:'Calificación',ex:'Ejercicio',pu:'Puntos',ref:'Referencia',total:'Total',ind:'Indicaciones',sol:'Soluciones',pg:'página ',
  crt:'Criterios de corrección',crn:['Reparto orientativo: adáptalo a tu curso. Un error que se arrastra se descuenta una sola vez, si el resto del procedimiento es correcto.','Si el ejercicio se resuelve bien por otro camino, puntúa las partes equivalentes.'],
  fe:'examen_enunciados.pdf',fs:'examen_soluciones.pdf',app:'Herramientas gráficas de la representación lineal · ETSA, Universitat Rovira i Virgili',ap2:'Aplicación creada por Albert Samper, Profesor Titular de Universidad · albert.samper@urv.cat'}};
var t=function(){return X[lg()]};

/* ---- estat: es recorda en aquest navegador ---- */
var S={a:'Diedric',F:{},lv:2,cx:2,q:1,L:[],d:{po:true}},KEY='gd-examen';
OR.forEach(function(a){S.F[a]={};AP[a].f.forEach(function(f){S.F[a][f.k]=f.g?'R*':f.o[0][0]})});
try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv&&Array.isArray(sv.L)){S.L=sv.L.filter(function(i){return i&&AP[i.a]&&i.v&&i.r&&i.seed}).slice(0,MAX);Object.assign(S.d,sv.d||{})}}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify({L:S.L,d:S.d}))}catch(e){}}
var OUT=new Map(),busy=false;
var seed=function(){return 1+Math.floor(Math.random()*2e9)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* «qualsevol» es resol aquí perquè no es repeteixi el mateix tipus mentre en quedin d'altres */
function pick(k,o,me){var n=o.map(function(c){return S.L.filter(function(i){return i!==me&&i.a===k&&(i.r.ty||i.r.tp)===c}).length}),m=Math.min.apply(0,n),c=o.filter(function(_,i){return n[i]===m});return c[Math.floor(Math.random()*c.length)]}
function solve(it){var r=Object.assign({},it.v);if(it.a==='Diedric'){var g=GR.filter(function(q){return q[0]===r.ty})[0],o=r.ty==='*'?Object.keys(DT):g?g[2]:null;if(o)r.ty=pick(it.a,o,it);if((r.ty==='cara'&&(r.pk==='D'||r.pk==='I'))||['reg','cara','trn'].indexOf(r.ty)<0)r.pk='A'}
 else if(r.tp==='*')r.tp=pick(it.a,['F','A','D'].filter(function(c){return it.a==='Perspectiva'?c!=='D':c!=='F'}),it);it.r=r;it.seed=seed()}
/* valors que entén el generador de cada eina */
function vals(it){var v=Object.assign({},it.r,{lv:it.lv,cx:it.cx,seed:it.seed});if(it.a==='Diedric'){Object.assign(v,{pp:'A',pi:'A',pf:'A',du:'d'},DT[it.r.ty][1]);delete v.ty}return v}
function opt(a,k,v){var f=AP[a].f.filter(function(q){return q.k===k})[0],o=f.o.filter(function(q){return q[0]===v})[0];return o?x(o[1]):''}
function name(it){var r=it.r,o=[];if(it.a==='Diedric'){o=[x(DT[r.ty][0])];if(r.pk!=='A')o.push(opt(it.a,'pk',r.pk).toLowerCase())}
 else if(it.a==='Axonometria'){o=[r.fg==='A'?x(['Figura a partir de les vistes','Figura a partir de las vistas']):x(['Figura ','Figura '])+opt(it.a,'fg',r.fg).toLowerCase()];if(r.t!=='A')o.push(r.t==='din'?'DIN 5':opt(it.a,'t',r.t).toLowerCase())}
 else if(it.a==='Cobertes'){o=[r.pd?x(['Pendents diferents','Pendientes diferentes']):x(['Pendents iguals','Pendientes iguales'])];if(r.pv)o.push(x(['amb pla vertical','con plano vertical']))}
 else o=[opt(it.a,'tp',r.tp)];return o.join(' · ')}
var num=function(s){var n=parseFloat(String(s==null?'':s).replace(',','.'));return n>0?n:0},fnum=function(n){return String(Math.round(n*100)/100).replace('.',',')};
var pts=function(n){return fnum(n)+' '+(n===1?t().p1:t().p)};

/* ---- pantalla ---- */
var icon=function(a){var i=document.querySelector('.card[href^="'+a+'"] .ct img');return i?i.src:''};
function seg(el,n,cur,fn){el.innerHTML='';for(var i=1;i<=n;i++)(function(i){var b=document.createElement('button');b.type='button';b.textContent=i;b.setAttribute('aria-pressed',String(i===cur));b.onclick=function(){fn(i);form();el.children[i-1].focus()};el.appendChild(b)})(i)}
function form(){var A=AP[S.a],F=S.F[S.a];if(S.lv>A.lv)S.lv=A.lv;
 $('xd').innerHTML=OR.map(function(a){return'<button type="button" data-a="'+a+'" aria-pressed="'+(a===S.a)+'"><img src="'+icon(a)+'" alt="">'+x(AP[a].s||AP[a].n)+'</button>'}).join('');$('xd').setAttribute('aria-label',x(['Eina','Herramienta']));
 $('xf').innerHTML=A.f.map(function(f){var ov=function(v,l){return'<option value="'+v+'"'+(String(F[f.k])===String(v)?' selected':'')+'>'+l+'</option>'},o=f.g?ov('*',x(ANY))+GR.map(function(g){return'<optgroup label="'+x(g[1])+'">'+ov(g[0],x(g[1])+': '+x(ANY).toLowerCase())+g[2].map(function(k){return ov(k,x(DT[k][0]))}).join('')+'</optgroup>'}).join(''):f.o.map(function(q){return ov(q[0],x(q[1]))}).join('');
  return'<label'+(A.f.length===1||f.g||(A.f.length===3&&f.k==='fg')?' class="w2"':'')+(f.sh&&!f.sh(F)?' hidden':'')+'>'+x(f.l)+'<select data-k="'+f.k+'" id="xs-'+f.k+'">'+o+'</select></label>'}).join('');
 seg($('xlv'),A.lv,S.lv,function(i){S.lv=i});seg($('xcx'),5,S.cx,function(i){S.cx=i});
 $('xhint').textContent=(A.ln?t().q[0]+S.lv+t().q[1]+x(A.ln[S.lv])+'. ':'')+x(A.h);$('xqn').textContent=S.q;$('xqm').setAttribute('aria-label',t().less);$('xqp').setAttribute('aria-label',t().more)}
var BIN='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10.2 11v5.5M13.8 11v5.5"/></svg>';
function list(){var n=S.L.length,T=t(),sum=S.L.reduce(function(a,i){return a+num(i.p)},0);$('xe').hidden=n>0;$('xo').hidden=!n;
 $('xsum').textContent=n?(n===1?T.one:n+T.n)+(sum?' · '+pts(sum):''):'';
 $('xo').innerHTML=S.L.map(function(it,i){return'<li data-i="'+i+'"><b class="n">'+(i+1)+'</b><div><strong>'+x(AP[it.a].n)+'</strong><span>'+esc(name(it))+'</span><span>'+T.df+' '+it.lv+' · '+T.cx+' '+it.cx+'</span></div><label class="pt"><input inputmode="decimal" maxlength="5" id="xp-'+i+'" value="'+esc(it.p||'')+'" aria-label="'+T.ptl+(i+1)+'">'+T.p+'</label><button type="button" class="bin" data-c="rm" aria-label="'+T.rm+(i+1)+'" title="'+T.rm+(i+1)+'">'+BIN+'</button><div class="tl"><button type="button" data-c="ch">'+T.ch+'</button><button type="button" data-c="up" aria-label="'+T.up+'" title="'+T.up+'"'+(i?'':' disabled')+'>↑</button><button type="button" data-c="dn" aria-label="'+T.dn+'" title="'+T.dn+'"'+(i<n-1?'':' disabled')+'>↓</button></div></li>'}).join('');
 ['xge','xgs'].forEach(function(b){$(b).disabled=!n||busy})}
function say(s,e){var q=$('xs');q.textContent=s||'';q.classList.toggle('e',!!e)}
function ph(){$('xm-ti').placeholder=t().tt;$('xm-da').placeholder=t().phd;$('xm-du').placeholder=t().phu}
function add(a,v,lv,cx,p){if(S.L.length>=MAX)return false;var it={a:a,v:Object.assign({},v),lv:lv,cx:cx,p:p||''};solve(it);S.L.push(it);return true}
$('xd').onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;S.a=b.dataset.a;form();$('xd').querySelector('[aria-pressed=true]').focus()};
$('xf').onchange=function(e){var k=e.target.dataset.k,f=AP[S.a].f.filter(function(q){return q.k===k})[0],v=e.target.value;if(f.o){var o=f.o.filter(function(q){return String(q[0])===v})[0];v=o[0]}S.F[S.a][k]=v;form();$('xs-'+k).focus()};
$('xqm').onclick=function(){S.q=Math.max(1,S.q-1);$('xqn').textContent=S.q};$('xqp').onclick=function(){S.q=Math.min(10,S.q+1);$('xqn').textContent=S.q};
$('xadd').onclick=function(){if(busy)return;var ok=true;for(var i=0;i<S.q&&ok;i++)ok=add(S.a,S.F[S.a],S.lv,S.cx);S.q=1;form();list();keep();say(ok?t().add:t().full,!ok)};
document.querySelectorAll('[data-pre]').forEach(function(b){b.onclick=function(){var d=function(a,o){return Object.assign({},S.F0[a],o)};
 /* batxillerat i PAU: un axonomètric i un dièdric, meitat i meitat; el dièdric surt d'un tipus propi d'aquest nivell */
 var pb=['reg','irp','ipp','ips'];
 (b.dataset.pre==='b'?[['Axonometria',{},2,2,'5'],['Diedric',{ty:pb[Math.floor(Math.random()*pb.length)]},2,2,'5']]:[['Diedric',{ty:'*'},3,3,'3,5'],['Cobertes',{},3,3,'1'],['Perspectiva',{},3,3,'3,5'],['Ombres',{},3,3,'2']]).forEach(function(q){add(q[0],d(q[0],q[1]),q[2],q[3],q[4])});list();keep();say('')}});
S.F0=JSON.parse(JSON.stringify(S.F));
$('xo').onclick=function(e){var b=e.target.closest('[data-c]');if(!b||busy)return;var i=+b.closest('li').dataset.i,c=b.dataset.c,L=S.L,j=i;say('');
 if(c==='rm')L.splice(i,1);else if(c==='ch'){OUT.delete(L[i]);solve(L[i]);say(t().chd)}else{j=c==='up'?i-1:i+1;var q=L[i];L[i]=L[j];L[j]=q}
 list();keep();var li=$('xo').children[Math.min(j,L.length-1)];if(li){var f=li.querySelector('[data-c='+c+']');(f.disabled?li.querySelector('button:not(:disabled)'):f).focus()}else $('xadd').focus()};
$('xo').oninput=function(e){var li=e.target.closest('li');if(!li)return;S.L[+li.dataset.i].p=e.target.value;keep();var n=S.L.length,s=S.L.reduce(function(a,i){return a+num(i.p)},0);$('xsum').textContent=(n===1?t().one:n+t().n)+(s?' · '+pts(s):'')};
['ti','ce','da','du','in'].forEach(function(k){var e=$('xm-'+k);e.value=S.d[k]||'';e.oninput=function(){S.d[k]=e.value;keep()}});
$('xm-cr').checked=S.d.cr!==false;$('xm-cr').onchange=function(){S.d.cr=this.checked;keep()};
$('xm-po').checked=S.d.po!==false;$('xm-po').onchange=function(){S.d.po=this.checked;keep()};

/* ---- les eines, en marcs ocults ---- */
var FR={},MID=0;
function wake(a,l,how){return new Promise(function(ok,no){var f=document.createElement('iframe'),h=0,hi=false,end=function(r,e){clearTimeout(h);removeEventListener('message',on);if(e){f.remove();no(e)}else ok(r)};
 f.setAttribute('sandbox','allow-scripts');f.title=a;f.tabIndex=-1;
 var on=function(e){if(e.source!==f.contentWindow||!e.data)return;if(e.data.gdx==='hi')hi=true;if(e.data.gdx==='ready')end(f)};
 addEventListener('message',on);h=setTimeout(function(){end(0,new Error('temps'))},30000);
 f.onload=function(){setTimeout(function(){if(!hi)end(0,new Error('buit'))},600)};
 how(f).then(function(){$('xfr').appendChild(f)},function(e){end(0,e)})})}
function boot(s,l){return s.replace('<head>',function(){return'<head><script>window.GDBOOT='+JSON.stringify({lang:l,l:''})+'<\/script>'})}
async function tool(a,l){var k=a+l;if(FR[k])return FR[k];var em=$('gd-'+a),f;
 if(em)f=await wake(a,l,async function(f){f.srcdoc=boot(em.textContent.split('<@').join('<'),l)});
 else try{f=await wake(a,l,async function(f){f.src=a+'.html?lang='+l})}
  /* si el visor no deixa obrir el fitxer en un marc, es llegeix i es munta aquí mateix */
  catch(e){f=await wake(a,l,async function(f){var r=await fetch(a+'.html');if(!r.ok)throw new Error('fitxer');var s=await r.text();f.srcdoc=s.replace("new URLSearchParams(location.search).get('lang')","'"+l+"'")})}
 return FR[k]=f}
function ask(f,v){return new Promise(function(ok,no){var id=++MID,h=setTimeout(function(){fin();no(new Error('temps'))},60000),on=function(e){if(e.source!==f.contentWindow||!e.data||e.data.id!==id)return;fin();e.data.gdx==='out'?ok(e.data):no(new Error(e.data.m))},fin=function(){clearTimeout(h);removeEventListener('message',on)};
 addEventListener('message',on);f.contentWindow.postMessage({gdx:'gen',id:id,v:v},'*')})}
async function fill(){var l=lg(),n=S.L.length;for(var i=0;i<n;i++){var it=S.L[i],o=OUT.get(it);if(o&&o.l===l)continue;say(t().wait+(i+1)+t().of+n+'…');var f;
  try{f=await tool(it.a,l)}catch(e){throw new Error(t().eo+x(AP[it.a].n)+t().eo2)}
  for(var k=0;;k++){try{o=await ask(f,vals(it));break}catch(e){if(k>2)throw new Error(t().eg+(i+1)+'.');it.seed=seed();keep()}}
  OUT.set(it,{l:l,e:o.e,s:o.s,X:o.X})}}

/* ---- criteris de correcció ----
   cada part: [pes en %, català, castellà]; els pesos de cada tipus sumen 100 i segueixen els passos de la solució */
var VIS=['Visibilitat i acabat del dibuix.','Visibilidad y acabado del dibujo.'];
var CR={
 reg:[[40,'Canvi de pla: el perfil del poliedre amb l’altura de tots els vèrtexs.','Cambio de plano: el perfil del poliedro con la altura de todos los vértices.'],[25,'Projecció horitzontal completa, a partir de l’element de recolzament.','Proyección horizontal completa, a partir del elemento de apoyo.'],[20,'Projecció vertical, amb les cotes preses de la nova projecció vertical.','Proyección vertical, con las cotas tomadas de la nueva proyección vertical.'],[15].concat(VIS)],
 cara:[[20,'Perpendicular al pla de la cara, a la projecció horitzontal i a la vertical.','Perpendicular al plano de la cara, en la proyección horizontal y en la vertical.'],[35,'Canvi de pla: la cara de cantell i l’altura en veritable magnitud.','Cambio de plano: la cara de canto y la altura en verdadera magnitud.'],[30,'Vèrtexs nous portats a la projecció horitzontal i a la vertical, i arestes.','Vértices nuevos llevados a la proyección horizontal y a la vertical, y aristas.'],[15].concat(VIS)],
 trn:[[30,'Canvi de pla paral·lel a la secció principal: perfil del poliedre en veritable magnitud.','Cambio de plano paralelo a la sección principal: perfil del poliedro en verdadera magnitud.'],[25,'Punts d’intersecció sobre les arestes, ben situats.','Puntos de intersección sobre las aristas, bien situados.'],[30,'Cares noves dibuixades a la projecció horitzontal i a la vertical.','Caras nuevas dibujadas en la proyección horizontal y en la vertical.'],[15,'Visibilitat i nom del sòlid que en resulta.','Visibilidad y nombre del sólido resultante.']],
 tri:[[20,'Base en veritable magnitud i ortocentre H.','Base en verdadera magnitud y ortocentro H.'],[25,'Canvi de pla i arc capaç de 90°: vèrtex V i altura VH.','Cambio de plano y arco capaz de 90°: vértice V y altura VH.'],[20,'Segment VH portat a la projecció horitzontal i a la vertical.','Segmento VH llevado a la proyección horizontal y a la vertical.'],[25,'Cub: aresta mesurada sobre les tres rectes i portada a les dues projeccions.','Cubo: arista medida sobre las tres rectas y llevada a las dos proyecciones.'],[10].concat(VIS)],
 tri9:[[20,'Triangle ABC, secció del triedre pel PH: punts B i C.','Triángulo ABC, sección del triedro por el PH: puntos B y C.'],[30,'Canvi de pla i arc capaç de 90°: vèrtex V i la seva cota.','Cambio de plano y arco capaz de 90°: vértice V y su cota.'],[15,'Projecció vertical de les tres rectes.','Proyección vertical de las tres rectas.'],[25,'Cub: aresta mesurada sobre les tres rectes i portada a les dues projeccions.','Cubo: arista medida sobre las tres rectas y llevada a las dos proyecciones.'],[10].concat(VIS)],
 irr:[[25,'Primer canvi de pla: una de les rectes en veritable magnitud.','Primer cambio de plano: una de las rectas en verdadera magnitud.'],[30,'Segon canvi de pla: aquesta recta es veu com un punt.','Segundo cambio de plano: esta recta se ve como un punto.'],[25,'Posició relativa, ben raonada.','Posición relativa, bien razonada.'],[20,'Distància mínima en veritable magnitud o, si les rectes són secants, el punt comú.','Distancia mínima en verdadera magnitud o, si las rectas son secantes, el punto común.']],
 irp:[[40,'Canvi de pla: el pla de cantell i la recta a la mateixa vista.','Cambio de plano: el plano de canto y la recta en la misma vista.'],[35,'Punt d’intersecció, portat a la projecció horitzontal i a la vertical.','Punto de intersección, llevado a la proyección horizontal y a la vertical.'],[25,'Visibilitat de la recta a les dues vistes.','Visibilidad de la recta en las dos vistas.']],
 ipp:[[40,'Canvi de pla: un dels plans de cantell i l’altre a la mateixa vista.','Cambio de plano: uno de los planos de canto y el otro en la misma vista.'],[35,'Punts comuns i recta d’intersecció, a la projecció horitzontal i a la vertical.','Puntos comunes y recta de intersección, en la proyección horizontal y en la vertical.'],[25,'Visibilitat dels dos triangles.','Visibilidad de los dos triángulos.']],
 irs:[[30,'Canvi de pla paral·lel a la recta.','Cambio de plano paralelo a la recta.'],[30,'Secció del sòlid pel pla vertical que conté la recta.','Sección del sólido por el plano vertical que contiene la recta.'],[25,'Punts d’entrada i de sortida, a la projecció horitzontal i a la vertical.','Puntos de entrada y de salida, en la proyección horizontal y en la vertical.'],[15,'Visibilitat de la recta.','Visibilidad de la recta.']],
 ips:[[25,'Canvi de pla: el pla secant de cantell i el sòlid a la mateixa vista.','Cambio de plano: el plano secante de canto y el sólido en la misma vista.'],[30,'Punts de la secció, portats a la projecció horitzontal i a la vertical.','Puntos de la sección, llevados a la proyección horizontal y a la vertical.'],[30,'Gir del pla i secció en veritable magnitud.','Giro del plano y sección en verdadera magnitud.'],[15].concat(VIS)],
 ipr:[[25,'Canvi de pla: el prisma horitzontal es veu de punta.','Cambio de plano: el prisma horizontal se ve de punta.'],[40,'Punts de la intersecció, a totes les vistes.','Puntos de la intersección, en todas las vistas.'],[20,'Línia d’intersecció, amb els punts units en l’ordre correcte.','Línea de intersección, con los puntos unidos en el orden correcto.'],[15,'Visibilitat i acabat de la macla.','Visibilidad y acabado de la macla.']],
 mac:[[25,'Noves projeccions verticals on les cares queden de cantell.','Nuevas proyecciones verticales donde las caras quedan de canto.'],[35,'Punts de la intersecció, a totes les vistes.','Puntos de la intersección, en todas las vistas.'],[20,'Línia d’intersecció, amb els punts units en l’ordre correcte.','Línea de intersección, con los puntos unidos en el orden correcto.'],[20,'El sòlid que demana l’enunciat, amb la visibilitat.','El sólido que pide el enunciado, con la visibilidad.']],
 Pd:[[20,'Secció recta, perpendicular a les arestes.','Sección recta, perpendicular a las aristas.'],[25,'Secció recta en veritable magnitud, amb el gir si cal.','Sección recta en verdadera magnitud, con el giro si hace falta.'],[20,'Perímetre rectificat sobre una recta.','Perímetro rectificado sobre una recta.'],[25,'Arestes en veritable magnitud i contorn de les cares.','Aristas en verdadera magnitud y contorno de las caras.'],[10,'Bases afegides i acabat.','Bases añadidas y acabado.']],
 Pp:[[25,'Arestes perpendiculars al pla de la base, a la projecció horitzontal i a la vertical.','Aristas perpendiculares al plano de la base, en la proyección horizontal y en la vertical.'],[35,'Canvi de pla: la base de cantell i l’altura en veritable magnitud.','Cambio de plano: la base de canto y la altura en verdadera magnitud.'],[25,'Base superior portada a la projecció horitzontal i a la vertical, i arestes laterals.','Base superior llevada a la proyección horizontal y a la vertical, y aristas laterales.'],[15].concat(VIS)],
 Qd:[[45,'Arestes laterals en veritable magnitud, amb el gir.','Aristas laterales en verdadera magnitud, con el giro.'],[40,'Cares laterals desenvolupades al voltant del vèrtex.','Caras laterales desarrolladas alrededor del vértice.'],[15,'Base afegida i acabat.','Base añadida y acabado.']],
 Qdt:[[35,'Arestes laterals en veritable magnitud, amb el gir.','Aristas laterales en verdadera magnitud, con el giro.'],[30,'Cares laterals desenvolupades al voltant del vèrtex, i la base.','Caras laterales desarrolladas alrededor del vértice, y la base.'],[20,'Transformada de la secció sobre el desenvolupament.','Transformada de la sección sobre el desarrollo.'],[15,'Gir de la secció i veritable magnitud.','Giro de la sección y verdadera magnitud.']],
 Qp:[[25,'Perpendicular al pla de la base pel centre, a la projecció horitzontal i a la vertical.','Perpendicular al plano de la base por el centro, en la proyección horizontal y en la vertical.'],[35,'Canvi de pla: la base de cantell i l’altura en veritable magnitud.','Cambio de plano: la base de canto y la altura en verdadera magnitud.'],[25,'Vèrtex portat a la projecció horitzontal i a la vertical, i arestes laterals.','Vértice llevado a la proyección horizontal y a la vertical, y aristas laterales.'],[15].concat(VIS)],
 fig:[[25,'Canvi de pla: el pla de la figura queda de cantell.','Cambio de plano: el plano de la figura queda de canto.'],[25,'Gir i abatiment: el pla i les dades en veritable magnitud.','Giro y abatimiento: el plano y los datos en verdadera magnitud.'],[20,'Polígon construït en veritable magnitud i mida del costat.','Polígono construido en verdadera magnitud y medida del lado.'],[20,'Vèrtexs tornats al pla i projecció horitzontal del polígon.','Vértices devueltos al plano y proyección horizontal del polígono.'],[10,'Projecció vertical del polígon i acabat.','Proyección vertical del polígono y acabado.']],
 dpp:[[40,'Canvi de pla: el pla de cantell i el punt P a la mateixa vista.','Cambio de plano: el plano de canto y el punto P en la misma vista.'],[30,'Perpendicular des de P i distància en veritable magnitud.','Perpendicular desde P y distancia en verdadera magnitud.'],[30,'Peu I de la perpendicular, a la projecció horitzontal i a la vertical.','Pie I de la perpendicular, en la proyección horizontal y en la vertical.']],
 dpr:[[30,'Primer canvi de pla: la recta en veritable magnitud.','Primer cambio de plano: la recta en verdadera magnitud.'],[35,'Segon canvi de pla: la recta es veu com un punt i la distància, en veritable magnitud.','Segundo cambio de plano: la recta se ve como un punto y la distancia, en verdadera magnitud.'],[35,'Peu I de la perpendicular i segment PI, a la projecció horitzontal i a la vertical.','Pie I de la perpendicular y segmento PI, en la proyección horizontal y en la vertical.']],
 axo:[[20,'Eixos de la terna, coeficients i escala, amb la figura situada al punt P.','Ejes de la terna, coeficientes y escala, con la figura situada en el punto P.'],[30,'Projecció horitzontal dibuixada sobre la base del prisma envolupant.','Proyección horizontal dibujada sobre la base del prisma envolvente.'],[35,'Altures i arestes, també les inclinades: la figura coincideix amb les vistes.','Alturas y aristas, también las inclinadas: la figura coincide con las vistas.'],[15,'Línies visibles i acabat.','Líneas visibles y acabado.']],
 axc:[[15,'Eixos de la terna, coeficients i escala, amb la figura situada al punt P.','Ejes de la terna, coeficientes y escala, con la figura situada en el punto P.'],[30,'Volum general: projecció horitzontal, altures i arestes rectes d’acord amb les vistes.','Volumen general: proyección horizontal, alturas y aristas rectas de acuerdo con las vistas.'],[30,'Abatiment dels cercles, amb el quadrat i les diagonals a la vista.','Abatimiento de los círculos, con el cuadrado y las diagonales a la vista.'],[15,'Traçat de les el·lipses, tangents als costats del quadrat.','Trazado de las elipses, tangentes a los lados del cuadrado.'],[10,'Línies visibles i acabat.','Líneas visibles y acabado.']],
 cob:[[30,'Limateses i aiguafons, amb les bisectrius dels ràfecs.','Limatesas y limahoyas, con las bisectrices de los aleros.'],[30,'Trobades dels vessants i careners.','Encuentros de los faldones y cumbreras.'],[25,'Cotes a partir de l’interval i projecció vertical, amb les arestes ocultes discontínues.','Cotas a partir del intervalo y proyección vertical, con las aristas ocultas discontinuas.'],[15,'Cota màxima i superfície en projecció horitzontal.','Cota máxima y superficie en proyección horizontal.']],
 cod:[[35,'Horitzontals de cada vessant segons el seu interval, limateses i aiguafons.','Horizontales de cada faldón según su intervalo, limatesas y limahoyas.'],[25,'Trobades dels vessants i careners.','Encuentros de los faldones y cumbreras.'],[25,'Cotes a partir de l’interval i projecció vertical, amb les arestes ocultes discontínues.','Cotas a partir del intervalo y proyección vertical, con las aristas ocultas discontinuas.'],[15,'Cota màxima i superfície en projecció horitzontal.','Cota máxima y superficie en proyección horizontal.']],
 per:[[15,'Prisma envolupant, situació del quadre i distància principal.','Prisma envolvente, situación del cuadro y distancia principal.'],[15],[25,'Prisma envolupant en perspectiva, amb les alçades en veritable magnitud.','Prisma envolvente en perspectiva, con las alturas en verdadera magnitud.'],[35,'Planta en perspectiva i alçades de cada part del volum.','Planta en perspectiva y alturas de cada parte del volumen.'],[10,'Arestes vistes i acabat.','Aristas vistas y acabado.']],
 pel:[[10,'Prisma envolupant, situació del quadre i distància principal.','Prisma envolvente, situación del cuadro y distancia principal.'],[15],[20,'Prisma envolupant en perspectiva, amb les alçades en veritable magnitud.','Prisma envolvente en perspectiva, con las alturas en verdadera magnitud.'],[30,'Planta en perspectiva i alçades de cada part del volum.','Planta en perspectiva y alturas de cada parte del volumen.'],[15,'Rectes límit de la coberta i punt de fuga de les línies de màxim pendent.','Rectas límite de la cubierta y punto de fuga de las líneas de máxima pendiente.'],[10,'Arestes vistes i acabat.','Aristas vistas y acabado.']],
 omA:[[20,'Cares en ombra pròpia i separatriu.','Caras en sombra propia y separatriz.'],[40,'Ombra de cada vèrtex, amb el raig de llum i la seva projecció horitzontal.','Sombra de cada vértice, con el rayo de luz y su proyección horizontal.'],[30,'Ombra projectada sobre el terra i sobre les altres superfícies.','Sombra arrojada sobre el suelo y sobre las demás superficies.'],[10,'Acabat: línies auxiliars a la vista i ombres ben diferenciades.','Acabado: líneas auxiliares a la vista y sombras bien diferenciadas.']],
 omD:[[20,'Cares en ombra pròpia i separatriu, a la projecció horitzontal i a la vertical.','Caras en sombra propia y separatriz, en la proyección horizontal y en la vertical.'],[40,'Ombra de cada vèrtex, amb les projeccions l1 i l2 del raig.','Sombra de cada vértice, con las proyecciones l1 y l2 del rayo.'],[30,'Ombra projectada sobre el PH, el PV i les cares dels altres volums.','Sombra arrojada sobre el PH, el PV y las caras de los demás volúmenes.'],[10,'Acabat: línies auxiliars a la vista i ombres ben diferenciades.','Acabado: líneas auxiliares a la vista y sombras bien diferenciadas.']]};
var FUG={F:['Punt principal P i punts de distància D1 i D2.','Punto principal P y puntos de distancia D1 y D2.'],A:['Punts de fuga F1 i F2 de les dues direccions de la projecció horitzontal.','Puntos de fuga F1 y F2 de las dos direcciones de la proyección horizontal.']};
/* alguns casos depenen del que ha sortit al generador: es llegeix a l'enunciat o a la solució */
function crit(it){var q=OUT.get(it),e=q.e.join('\n'),s=q.s.join('\n'),r=it.r,k=it.a==='Axonometria'?(/Abatim/.test(s)?'axc':'axo'):it.a==='Cobertes'?(r.pd?'cod':'cob'):it.a==='Perspectiva'?(/rect[ae]s l.mit/i.test(e)?'pel':'per'):it.a==='Ombres'?'om'+r.tp:r.ty==='tri'&&/tres rect[ae]s a 90/.test(e)?'tri9':r.ty==='Qd'&&/truncad/.test(e)?'Qdt':r.ty;
 return CR[k].map(function(c){return[c[0]].concat(c.length>1?c.slice(1):FUG[r.tp])})}
/* reparteix p punts segons els pesos, en fraccions còmodes de corregir (0,25; 0,1; 0,05), i la suma sempre dona p */
function share(p,W){var st=[.25,.1,.05,.01].filter(function(s){var u=p/s;return Math.abs(u-Math.round(u))<1e-6&&u>11.5})[0]||p/100,u=Math.round(p/st),f=W.map(function(w){return w*u/100}),n=f.map(function(v){return Math.floor(v+1e-9)}),left=u-n.reduce(function(a,b){return a+b},0);
 f.map(function(v,i){return[v-n[i],i]}).sort(function(a,b){return b[0]-a[0]||a[1]-b[1]}).slice(0,left).forEach(function(q){n[q[1]]++});return n.map(function(v){return v*st})}
function sheet(){var T=t(),W=595.28,M=48,R=W-M,P=[],y,o='',end=function(){o+=txt(M,44,T.app,8,0,0,.4)+txt(M,33,T.ap2,8,0,0,.4);P.push({o:o,X:{},c:1});o='';y=772};
 y=772;o+=txt(M,y,T.crt,20,1);y-=20;T.crn.forEach(function(n){wrap(n,9.5,R-M).forEach(function(l){o+=txt(M,y,l,9.5,0,0,.3);y-=13})});y-=16;
 S.L.forEach(function(it,i){var C=crit(it),p=num(it.p),v=p?share(p,C.map(function(c){return c[0]})):null,L=C.map(function(c){return wrap(x([c[1],c[2]]),10,R-M-26-62)}),h=24+L.reduce(function(a,l){return a+l.length*12.5+4.5},0);
  if(y-h<62)end();var a=(i+1)+'. '+x(AP[it.a].n);o+=txt(M,y,a,11.5,1)+txt(M+mw(a,11.5,1)+9,y,name(it),9.5,0,0,.35)+txt(R,y,p?pts(p):'100 %',11.5,1,2);y-=7;o+=rule(M,y,R,.9,.2);y-=14;
  L.forEach(function(l,j){o+=txt(R,y,v?fnum(v[j]):C[j][0]+' %',10,0,2);l.forEach(function(s,k){o+=txt(M+26,y-k*12.5,s,10)});y-=(l.length-1)*12.5+4.5;if(j<L.length-1)o+=rule(M+26,y,R,.4,.8);y-=12.5});y-=11});
 end();return P}
/* ---- PDF ---- */
var PDM={8217:146,8216:145,8220:147,8221:148,8211:150,8212:151,8226:149,8230:133,8364:128};
function ptx(s){var o='';for(var ch of String(s).replace(/ŀ/g,'l·').replace(/Ŀ/g,'L·')){var c=ch.codePointAt(0),b=PDM[c]||(c<256?c:63);if(c<32)b=32;o+=(b===40||b===41||b===92?'\\':'')+String.fromCharCode(b)}return o}
function tw(s,z){return Array.from(s).reduce(function(a,c){return a+(/[il.,:;'’·|!Ij]/.test(c)?.24:/[ ]/.test(c)?.28:/[frt()\-]/.test(c)?.33:/[mwMW@]/.test(c)?.86:/[A-Z]/.test(c)?.68:/[0-9°%+]/.test(c)?.56:.53)},0)*z}
function wrap(s,z,w){var L=[];String(s).split('\n').forEach(function(p){var c='';p.split(/\s+/).forEach(function(q){while(tw(q,z)>w){var n=q.length;while(n>1&&tw(q.slice(0,n),z)>w)n--;if(c){L.push(c);c=''}L.push(q.slice(0,n));q=q.slice(n)}var u=c?c+' '+q:q;if(tw(u,z)>w&&c){L.push(c);c=q}else c=u});L.push(c)});return L}
/* pàgines [{o: contingut, X: imatges}] → un sol document; les imatges repetides es guarden una vegada */
function doc(P,title){var O=[],ad=function(s){O.push(s);return O.length},enc=' /Encoding /WinAnsiEncoding >>',IM=new Map();ad('');ad('');
 var f1=ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica'+enc),f2=ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold'+enc),f3=ad('<< /Type /Font /Subtype /Type1 /BaseFont /Symbol >>'),inf=ad('<< /Title ('+ptx(title)+') >>');
 var kids=P.map(function(p){var xo=Object.keys(p.X||{}).filter(function(k){return p.X[k]&&p.X[k].d&&p.o.indexOf('/'+k+' Do')>=0}).map(function(k){var m=p.X[k],n=IM.get(m.d);if(!n){n=ad('<< /Type /XObject /Subtype /Image /Width '+m.w+' /Height '+m.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+m.d.length+' >>\nstream\n'+m.d+'\nendstream');IM.set(m.d,n)}return'/'+k+' '+n+' 0 R'});
  var c=ad('<< /Length '+p.o.length+' >>\nstream\n'+p.o+'\nendstream');
  return ad('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R /F3 '+f3+' 0 R >>'+(xo.length?' /XObject << '+xo.join(' ')+' >>':'')+' >> /Contents '+c+' 0 R >>')});
 O[0]='<< /Type /Catalog /Pages 2 0 R >>';O[1]='<< /Type /Pages /Kids ['+kids.map(function(k){return k+' 0 R'}).join(' ')+'] /Count '+kids.length+' >>';
 var B=['%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'],n=B[0].length,off=[];O.forEach(function(b,i){off.push(n);var s=(i+1)+' 0 obj\n'+b+'\nendobj\n';B.push(s);n+=s.length});
 B.push('xref\n0 '+(O.length+1)+'\n0000000000 65535 f \n'+off.map(function(q){return String(q).padStart(10,'0')+' 00000 n \n'}).join('')+'trailer\n<< /Size '+(O.length+1)+' /Root 1 0 R /Info '+inf+' 0 R >>\nstartxref\n'+n+'\n%%EOF\n');
 var s=B.join(''),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u}
var ff=function(n){return String(Math.round(n*100)/100)};
/* amplada real, per alinear a la dreta */
var MC=document.createElement('canvas').getContext('2d');function mw(s,z,b){MC.font=(b?'bold ':'')+'100px Arial,Helvetica,sans-serif';return MC.measureText(s).width*z/100||tw(s,z)}
function txt(a,y,s,z,b,al,g){var w=al?mw(s,z,b):0;return(g||0)+' g BT /F'+(b?2:1)+' '+z+' Tf '+ff(a-(al===1?w/2:al===2?w:0))+' '+ff(y)+' Td ('+ptx(s)+') Tj ET\n'}
function rule(a,y,b,w,g){return w+' w [] 0 d '+g+' G '+ff(a)+' '+ff(y)+' m '+ff(b)+' '+ff(y)+' l S\n'}
function cover(sol,logo){var Q=[],T=t(),d=S.d,W=595.28,M=48,R=W-M,y=841.89-M,o='',X={},z,sum=S.L.reduce(function(a,i){return a+num(i.p)},0),has=sum>0;
 if(logo){X.Im1=logo;var lh=112*logo.h/logo.w;o+='q 112 0 0 '+ff(lh)+' '+ff(R-112)+' '+ff(y-14)+' cm /Im1 Do Q\n'}
 y-=54;wrap((d.ti||T.tt).trim()||T.tt,24,R-M).forEach(function(l){o+=txt(M,y,l,24,1);y-=29});if(sol){o+=txt(M,y,T.sol,16,1,0,.35);y-=24}
 if(d.ce&&d.ce.trim()){wrap(d.ce.trim(),12,R-M).forEach(function(l){o+=txt(M,y,l,12,0,0,.25);y-=16})}
 z=[d.da&&d.da.trim()?T.dat+' '+d.da.trim():'',d.du&&d.du.trim()?T.dur+' '+d.du.trim():''].filter(Boolean).join('     ');if(z){o+=txt(M,y,z,12,0,0,.25);y-=16}
 y-=16;if(!sol){o+=txt(M,y,T.nom,11);o+=rule(M+tw(T.nom,11)+8,y-3,R-150,.6,.5);o+=txt(R-138,y,T.gr,11);o+=rule(R-138+tw(T.gr,11)+8,y-3,R,.6,.5);y-=34}
 if(d.in&&d.in.trim()){o+=txt(M,y,T.ind,12,1);y-=17;wrap(d.in.trim(),10.5,R-M).forEach(function(l){o+=txt(M,y,l,10.5);y-=14.5});y-=16}
 /* taula: amb puntuació als enunciats, i amb la referència a les solucions */
 var c1=M+26,cr=sol?R-(has?64:0):0,cap=function(){o+=txt(M,y,T.ex,10,1,0,.35);if(sol)o+=txt(cr,y,T.ref,10,1,2,.35);if(has)o+=txt(R,y,T.pu,10,1,2,.35);y-=8;o+=rule(M,y,R,.9,.2)},peu=function(){o+=txt(M,44,T.app,8,0,0,.4)+txt(M,33,T.ap2,8,0,0,.4);Q.push({o:o,X:X,c:1});o='';X={}};cap();
 S.L.forEach(function(it,i){if(y<(i===S.L.length-1&&has?120:102)){peu();y=772;cap()}y-=19;o+=txt(M,y,(i+1)+'.',11.5,1)+txt(c1,y,x(AP[it.a].n),11.5,1);if(sol)o+=txt(cr,y,String(it.seed),10.5,0,2,.25);if(has)o+=txt(R,y,num(it.p)?fnum(num(it.p)):'–',11.5,0,2);y-=13;o+=txt(c1,y,name(it)+(sol?' · '+T.df+' '+it.lv+' · '+T.cx+' '+it.cx:''),9.5,0,0,.35);y-=8;o+=rule(M,y,R,.4,.75)});
 if(has){y-=18;o+=txt(M,y,T.total,11.5,1)+txt(R,y,fnum(sum),11.5,1,2)}
 if(!sol&&y>150){y-=70;o+='.7 w .4 G '+ff(R-130)+' '+ff(y)+' 130 44 re S\n'+txt(R-122,y+30,T.nota,9,0,0,.35)}
 peu();return Q}
function build(sol){var T=t(),P=[],ti=(S.d.ti||'').trim()||T.tt,lo=null;S.L.forEach(function(it,i){var q=OUT.get(it);lo=lo||q.X.Im1;q[sol?'s':'e'].forEach(function(o){
   /* el títol de cada pàgina porta el número de l'exercici */
   P.push({o:o.replace(/(\/F2 20 Tf [\d.\-]+ [\d.\-]+ Td \()/,function(m){return m+(i+1)+'. '}),X:q.X,p:num(it.p)})})});
 if(sol&&S.d.cr!==false)P=sheet().concat(P);if(S.d.po!==false)P=cover(sol,lo).concat(P);
 /* la portada no porta capçalera */
 var nc=S.d.po!==false?1:0;
 P.forEach(function(p,i){if(i>=nc)p.o+=txt(48,812,(ti.length>52?ti.slice(0,50)+'…':ti)+(sol?' · '+T.sol.toLowerCase():'')+(p.p&&!sol?' · '+pts(p.p):'')+' · '+T.pg+(i+1)+T.of+P.length,8.5,0,0,.35)});
 return doc(P,ti+(sol?' · '+T.sol:''))}
var DL=null;try{if(window.claude&&window.claude.use)window.claude.use('downloads').then(function(d){DL=d}).catch(function(){})}catch(e){}
async function save(u,fn){if(DL){await DL.save({filename:fn,data:u});return}
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
async function get(sol){if(busy||!S.L.length)return;busy=true;list();try{await fill();say(t().mk);var fn=sol?t().fs:t().fe;
  try{await save(build(sol),fn);say(t().ok+fn+'.')}catch(e){say(e&&e.code==='declined'?t().can:t().dl,true)}}catch(e){say(e.message,true)}finally{busy=false;list()}}
$('xge').onclick=function(){get(false)};$('xgs').onclick=function(){get(true)};
document.addEventListener('gdlang',function(){Object.keys(FR).forEach(function(k){FR[k].remove();delete FR[k]});form();list();ph();say('')});
form();list();ph();
window.__exam={S:S,add:add,fill:fill,build:build,list:list,OUT:OUT,CR:CR,share:share};
})();
