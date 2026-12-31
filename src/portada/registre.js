
/* registre d'ús: el document es crea al navegador, no es desa ni s'envia res automàticament */
(function(){
var $=function(i){return document.getElementById(i)},dg=$('rg'),F=$('rgf'),cv=$('rgs'),mode='c',ST=[],cur=null,last=null,TO='albert.samper@urv.cat',API='{{@conf registre_url}}';
var X={ca:{
 app:'Eines gràfiques de la representació lineal',tc:'Declaració d’ús de l’aplicació a l’aula',ti:'Declaració d’ús individual de l’aplicació',
 pc:'La persona que signa fa constar que el centre indicat fa ús a l’aula de l’aplicació «Eines gràfiques de la representació lineal», creada per Albert Samper, Professor Titular d’Universitat a l’Escola Tècnica Superior d’Arquitectura de la Universitat Rovira i Virgili.',
 pi:'La persona que signa fa constar que fa servir, pel seu compte, l’aplicació «Eines gràfiques de la representació lineal», creada per Albert Samper, Professor Titular d’Universitat a l’Escola Tècnica Superior d’Arquitectura de la Universitat Rovira i Virgili.',
 fr:'L’aplicació és gratuïta i no té cap finalitat comercial: no es pretén treure cap benefici econòmic del coneixement. L’únic que es demana és omplir, signar i enviar aquest document.',
 L:{centre:'Centre',tipus:'Tipus de centre',municipi:'Municipi',nom:'Nom i cognoms',carrec:'Càrrec o matèria',correu:'Correu electrònic',estudis:'Estudis i curs',alumnes:'Alumnes (aprox.)',curs:'Curs acadèmic',eines:'Eines que es fan servir',comentaris:'Comentaris',tutor:'Pare, mare o tutor legal'},
 T:['Institut','Escola','Universitat','Un altre'],E:['Dièdric','Cobertes','Perspectiva cònica','Ombres','Axonometria'],
 si:'Signatura',sg:'Segell del centre (opcional)',dt:'Lloc i data',sm:'Si qui fa servir l’aplicació té menys de 14 anys, signa el pare, la mare o el tutor legal.',
 ph:'Protecció de dades',en:'Envia aquest document signat a ',
 P:[['Responsable','Albert Samper, creador de l’aplicació ('+TO+').'],['Finalitat','Saber qui fa servir l’aplicació i conservar aquest document com a constància. Les dades no es fan servir per a cap fi comercial ni per enviar publicitat.'],['Base legal','El consentiment de qui signa (article 6.1.a del Reglament (UE) 2016/679, RGPD). Es pot retirar en qualsevol moment, sense que això afecti l’ús de l’aplicació.'],['Qui hi té accés','Només el creador de l’aplicació. Les dades no es publiquen ni se cedeixen a ningú, excepte si ho exigeix la llei.'],['Quant de temps es guarden','Mentre l’aplicació estigui disponible, o fins que se’n demani la supressió.'],['Drets','Es pot demanar l’accés a les dades, la rectificació, la supressió, la limitació, l’oposició i la portabilitat escrivint a '+TO+'. També es pot presentar una reclamació a l’autoritat de protecció de dades (AEPD o APDCAT).']],
 co:'Qui signa ha llegit la informació sobre protecció de dades d’aquest document i accepta que les seves dades es tractin amb aquesta finalitat.',
 g1:'Només el creador de l’aplicació. Si el document s’envia des del formulari, les dades i el PDF es desen amb els serveis de Google, que poden tractar dades fora de la Unió Europea amb les garanties que preveu el RGPD. Les dades no es publiquen ni se cedeixen a ningú més, excepte si ho exigeix la llei.',
 g2:'El document es genera en aquest navegador. Quan prems «Signa i envia», s’envia directament al registre privat del creador de l’aplicació, desat a Google Drive. El creador de l’aplicació en rep també una còpia per correu electrònic, amb les dades i el PDF signat. La pàgina no en desa cap còpia.',
 e6:'Falta la signatura.',snd:'S’està enviant…',fail:'No s’ha pogut enviar automàticament. Envia’l tu per correu, tal com expliquem aquí sota. ',
 PX:['On es creen les dades','El document es genera en aquest navegador. La pàgina no desa ni envia res: només s’envia el correu que facis tu.'],
 e1:'Falten dades: revisa els camps marcats.',e2:'Marca almenys una eina.',e3:'Cal acceptar la informació sobre protecció de dades.',e4:'Aquesta vista no permet desar fitxers. Obre l’aplicació al navegador i torna-ho a provar.',e5:'El correu electrònic no és correcte.',
 fn:'registre_us_',bl:'model_registre_us_',saved:'S’ha desat com a ',cop:'Correu copiat. Ja el pots enganxar',cbt:'Copia el correu i envia’ns el document',cl:'Tanca'},
es:{
 app:'Herramientas gráficas de la representación lineal',tc:'Declaración de uso de la aplicación en el aula',ti:'Declaración de uso individual de la aplicación',
 pc:'La persona que firma hace constar que el centro indicado utiliza en el aula la aplicación «Herramientas gráficas de la representación lineal», creada por Albert Samper, Profesor Titular de Universidad en la Escuela Técnica Superior de Arquitectura de la Universitat Rovira i Virgili.',
 pi:'La persona que firma hace constar que utiliza, por su cuenta, la aplicación «Herramientas gráficas de la representación lineal», creada por Albert Samper, Profesor Titular de Universidad en la Escuela Técnica Superior de Arquitectura de la Universitat Rovira i Virgili.',
 fr:'La aplicación es gratuita y no tiene ninguna finalidad comercial: no se pretende obtener ningún beneficio económico del conocimiento. Lo único que se pide es rellenar, firmar y enviar este documento.',
 L:{centre:'Centro',tipus:'Tipo de centro',municipi:'Municipio',nom:'Nombre y apellidos',carrec:'Cargo o materia',correu:'Correo electrónico',estudis:'Estudios y curso',alumnes:'Alumnos (aprox.)',curs:'Curso académico',eines:'Herramientas que se utilizan',comentaris:'Comentarios',tutor:'Padre, madre o tutor legal'},
 T:['Instituto','Escuela','Universidad','Otro'],E:['Diédrico','Cubiertas','Perspectiva cónica','Sombras','Axonometría'],
 si:'Firma',sg:'Sello del centro (opcional)',dt:'Lugar y fecha',sm:'Si quien utiliza la aplicación tiene menos de 14 años, firma el padre, la madre o el tutor legal.',
 ph:'Protección de datos',en:'Envía este documento firmado a ',
 P:[['Responsable','Albert Samper, creador de la aplicación ('+TO+').'],['Finalidad','Saber quién utiliza la aplicación y conservar este documento como constancia. Los datos no se utilizan para ningún fin comercial ni para enviar publicidad.'],['Base legal','El consentimiento de quien firma (artículo 6.1.a del Reglamento (UE) 2016/679, RGPD). Se puede retirar en cualquier momento, sin que ello afecte al uso de la aplicación.'],['Quién tiene acceso','Solo el creador de la aplicación. Los datos no se publican ni se ceden a nadie, salvo si lo exige la ley.'],['Cuánto tiempo se guardan','Mientras la aplicación esté disponible, o hasta que se pida su supresión.'],['Derechos','Se puede pedir el acceso a los datos, la rectificación, la supresión, la limitación, la oposición y la portabilidad escribiendo a '+TO+'. También se puede presentar una reclamación ante la autoridad de protección de datos (AEPD o APDCAT).']],
 co:'Quien firma ha leído la información sobre protección de datos de este documento y acepta que sus datos se traten con esta finalidad.',
 g1:'Solo el creador de la aplicación. Si el documento se envía desde el formulario, los datos y el PDF se guardan con los servicios de Google, que pueden tratar datos fuera de la Unión Europea con las garantías que prevé el RGPD. Los datos no se publican ni se ceden a nadie más, salvo si lo exige la ley.',
 g2:'El documento se genera en este navegador. Al pulsar «Firmar y enviar», se envía directamente al registro privado del creador de la aplicación, guardado en Google Drive. El creador de la aplicación recibe también una copia por correo electrónico, con los datos y el PDF firmado. La página no guarda ninguna copia.',
 e6:'Falta la firma.',snd:'Enviando…',fail:'No se ha podido enviar automáticamente. Envíalo tú por correo, como explicamos aquí abajo. ',
 PX:['Dónde se crean los datos','El documento se genera en este navegador. La página no guarda ni envía nada: solo se envía el correo que mandes tú.'],
 e1:'Faltan datos: revisa los campos marcados.',e2:'Marca al menos una herramienta.',e3:'Hay que aceptar la información sobre protección de datos.',e4:'Esta vista no permite guardar archivos. Abre la aplicación en el navegador y vuelve a intentarlo.',e5:'El correo electrónico no es correcto.',
 fn:'registro_uso_',bl:'modelo_registro_uso_',saved:'Se ha guardado como ',cop:'Correo copiado. Ya puedes pegarlo',cbt:'Copia el correo y envíanos el documento',cl:'Cerrar'}};
var lg=function(){return document.documentElement.lang==='es'?'es':'ca'},t=function(){return X[lg()]};
var DLS=null;try{if(window.claude&&window.claude.use)window.claude.use('downloads').then(function(d){DLS=d}).catch(function(){})}catch(e){}

/* ---- PDF ---- */
var PDM={8217:146,8216:145,8220:147,8221:148,8211:150,8212:151,8226:149,8230:133,8364:128};
function pt(s){var o='';for(var ch of String(s).replace(/ŀ/g,'l·').replace(/Ŀ/g,'L·')){var c=ch.codePointAt(0),b=PDM[c]||(c<256?c:63);if(c<32)b=32;o+=(b===40||b===41||b===92?'\\':'')+String.fromCharCode(b)}return o}
function tw(s,z){return Array.from(s).reduce(function(a,c){return a+(/[il.,:;'’·|!Ij]/.test(c)?.24:/[ ]/.test(c)?.28:/[frt()\-]/.test(c)?.33:/[mwMW@]/.test(c)?.86:/[A-Z]/.test(c)?.68:/[0-9°%+]/.test(c)?.56:.53)},0)*z}
function wrap(s,z,w){var L=[],c='';String(s).split(/\s+/).forEach(function(q){while(tw(q,z)>w){var n=q.length;while(n>1&&tw(q.slice(0,n),z)>w)n--;if(c){L.push(c);c=''}L.push(q.slice(0,n));q=q.slice(n)}var u=c?c+' '+q:q;if(tw(u,z)>w&&c){L.push(c);c=q}else c=u});if(c)L.push(c);return L}
function pdf(o,title){var O=[],ad=function(s){O.push(s);return O.length},enc=' /Encoding /WinAnsiEncoding >>';ad('');ad('');
 var f1=ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica'+enc),f2=ad('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold'+enc),inf=ad('<< /Title ('+pt(title)+') >>'),c=ad('<< /Length '+o.length+' >>\nstream\n'+o+'\nendstream'),
  pg=ad('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 '+f1+' 0 R /F2 '+f2+' 0 R >> >> /Contents '+c+' 0 R >>');
 O[0]='<< /Type /Catalog /Pages 2 0 R >>';O[1]='<< /Type /Pages /Kids ['+pg+' 0 R] /Count 1 >>';
 var s='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n',off=[];O.forEach(function(b,i){off.push(s.length);s+=(i+1)+' 0 obj\n'+b+'\nendobj\n'});var x=s.length;
 s+='xref\n0 '+(O.length+1)+'\n0000000000 65535 f \n'+off.map(function(n){return String(n).padStart(10,'0')+' 00000 n \n'}).join('')+'trailer\n<< /Size '+(O.length+1)+' /Root 1 0 R /Info '+inf+' 0 R >>\nstartxref\n'+x+'\n%%EOF\n';
 var u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u}
/* D: dades (null, model en blanc) */
function build(m,D,S){var k=t(),W=595.28,M=52,CW=W-2*M,y=841.89-54,o='',f=function(n){return String(Math.round(n*100)/100)};
 var T=function(x,yy,s,z,b,g){o+=(g||0)+' g BT /F'+(b?2:1)+' '+z+' Tf '+f(x)+' '+f(yy)+' Td ('+pt(s)+') Tj ET\n'},Ln=function(a,b,c,d,w,g){o+=w+' w '+g+' G '+f(a)+' '+f(b)+' m '+f(c)+' '+f(d)+' l S\n'},
  P=function(s,z,lh,g){wrap(s,z,CW).forEach(function(l){T(M,y,l,z,0,g);y-=lh})};
 T(M,y,k.app,9.5,1,.35);y-=30;T(M,y,m==='c'?k.tc:k.ti,19,1);y-=26;P(m==='c'?k.pc:k.pi,10.5,14.5);y-=6;P(k.fr,10.5,14.5);y-=6;P(k.co,10.5,14.5);y-=12;
 var K=m==='c'?['centre','tipus','municipi','nom','carrec','correu','estudis','alumnes','curs','eines','comentaris']:['nom','municipi','correu','estudis','centre','curs','eines','comentaris','tutor'];
 K.forEach(function(q){if(D&&!D[q]&&(q==='comentaris'||q==='tutor'||(q==='centre'&&m==='i')))return;
  T(M,y,k.L[q],9.5,1,.2);var x=M+148;
  if(!D&&q==='eines'){var xx=x;[4,0,1,2,3].forEach(function(i){var e=k.E[i];o+='.8 w 0 G '+f(xx)+' '+f(y-1)+' 9 9 re S\n';T(xx+12,y,e,9);xx+=tw(e,9)+21})}
  else if(!D&&q==='tipus'){var x2=x;k.T.forEach(function(e){o+='.8 w 0 G '+f(x2)+' '+f(y-1)+' 9 9 re S\n';T(x2+13,y,e,10);x2+=tw(e,10)+34})}
  else if(D)wrap(D[q],10.5,CW-148).forEach(function(l,i){if(i)y-=13;T(x,y,l,10.5)});
  Ln(x,y-5,W-M,y-5,.4,.7);y-=D?20:23});
 y-=2;var bh=88,bw=m==='c'?(CW-20)/2:CW*.6;T(M,y,k.si,9.5,1,.2);if(m==='c')T(M+bw+20,y,k.sg,9.5,1,.2);y-=8;
 o+='.6 w .6 G '+f(M)+' '+f(y-bh)+' '+f(bw)+' '+bh+' re S\n';if(m==='c')o+=f(M+bw+20)+' '+f(y-bh)+' '+f(bw)+' '+bh+' re S\n';
 if(S&&S.L.length){var pts=S.L.reduce(function(a,b){return a.concat(b)},[]),mn=[0,1].map(function(i){return Math.min.apply(null,pts.map(function(p){return p[i]}))}),mx=[0,1].map(function(i){return Math.max.apply(null,pts.map(function(p){return p[i]}))}),sc=Math.min((bw-24)/Math.max(1,mx[0]-mn[0]),(bh-20)/Math.max(1,mx[1]-mn[1]),.8),ox=M+(bw-(mx[0]-mn[0])*sc)/2,oy=y-(bh-(mx[1]-mn[1])*sc)/2;
  o+='1 J 1 j 1.4 w .05 .1 .3 RG\n';S.L.forEach(function(l){l.forEach(function(p,i){o+=f(ox+(p[0]-mn[0])*sc)+' '+f(oy-(p[1]-mn[1])*sc)+(i?' l ':' m ')});if(l.length===1)o+=f(ox+(l[0][0]-mn[0])*sc+.5)+' '+f(oy-(l[0][1]-mn[1])*sc)+' l ';o+='S\n'});o+='0 J 0 j\n'}
 y-=bh+14;T(M,y,k.dt+':',9.5,1,.2);if(D)T(M+tw(k.dt+':',10)+12,y,D.municipi+', '+D.data,10.5);else Ln(M+tw(k.dt+':',10)+12,y-2,M+CW*.6,y-2,.5,.6);y-=14;
 if(!D&&m==='i'){P(k.sm,8.5,11,.3)}
 y-=6;Ln(M,y,W-M,y,.5,.75);y-=13;T(M,y,k.ph,8.5,1,.2);y-=11;
 k.P.forEach(function(p){var h=p[0]+': ',ls=wrap(h+p[1],8,CW);ls.forEach(function(l){T(M,y,l,8,0,.25);y-=9.8})});
 T(M,34,k.en+TO,9.5,1);return{u:pdf(o,m==='c'?k.tc:k.ti),y:y}}

/* ---- formulari ---- */
function priv(){$('rgp').innerHTML=t().P.concat([t().PX]).map(function(p){return'<dt>'+p[0]+'</dt><dd>'+p[1]+'</dd>'}).join('');document.querySelectorAll('#rg [data-x]').forEach(function(b){b.setAttribute('aria-label',t().cl)})}
function setM(m){mode=m;document.querySelectorAll('.seg [data-m]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.m===m))});
 F.querySelectorAll('[data-o]').forEach(function(e){var on=e.dataset.o===m&&(e.id!=='rgt'||F.elements.menor.checked);e.hidden=!on;var i=e.querySelector('input,select');if(i){i.disabled=!on;if(i.name==='tutor')i.required=on}})}
function fit(){var r=cv.getBoundingClientRect(),d=Math.min(3,window.devicePixelRatio||1);if(!r.width)return;cv.width=r.width*d;cv.height=r.height*d;var g=cv.getContext('2d');g.scale(d,d);g.lineWidth=2.2;g.lineCap=g.lineJoin='round';g.strokeStyle='#0d1a4d';ST.forEach(function(l){g.beginPath();l.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});if(l.length===1)g.lineTo(l[0][0]+.5,l[0][1]);g.stroke()})}
var at=function(e){var r=cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10]};
cv.addEventListener('pointerdown',function(e){e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(q){}cur=[at(e)];ST.push(cur);fit()});
cv.addEventListener('pointermove',function(e){if(!cur)return;cur.push(at(e));fit()});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){cur=null})});
$('rgc').onclick=function(){ST=[];fit()};
function open(m){prova();priv();if(m)setM(m);if(!F.elements.curs.value){var d=new Date(),a=d.getFullYear()-(d.getMonth()<7?1:0);F.elements.curs.value=a+'-'+(a+1)}
 $('rgd').hidden=$('rgk').hidden=true;F.hidden=false;$('rge').hidden=true;if(dg.showModal){if(!dg.open)dg.showModal()}else dg.setAttribute('open','');dg.scrollTop=0;$('rgh').focus();fit()}
document.querySelectorAll('[data-reg]').forEach(function(b){b.addEventListener('click',function(){open(b.dataset.reg)})});
document.querySelectorAll('.seg [data-m]').forEach(function(b){b.onclick=function(){setM(b.dataset.m)}});
document.querySelectorAll('#rg [data-x]').forEach(function(b){b.onclick=function(){dg.close?dg.close():dg.removeAttribute('open')}});
F.elements.menor.onchange=function(){setM(mode)};window.addEventListener('resize',function(){if(dg.open)fit()});document.addEventListener('gdlang',priv);
function err(s){var e=$('rge');e.textContent=s;e.hidden=!s}
async function save(u,fn){if(DLS){await DLS.save({filename:fn,data:u});return}
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000)}
var slug=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'_').slice(0,40).replace(/^_|_$/g,'').toLowerCase()};
function read(){var g=function(n){var e=F.elements[n];return e&&!e.disabled?String(e.value).trim():''},k=t();
 return{centre:mode==='c'?g('centre'):g('centre2'),tipus:mode==='c'?k.T[+g('tipus')]:'',municipi:g('municipi'),nom:g('nom'),carrec:g('carrec'),correu:g('correu'),estudis:g('estudis'),alumnes:g('alumnes'),curs:g('curs'),tutor:g('tutor'),comentaris:g('comentaris'),eines:Array.from(F.querySelectorAll('[name=eines]:checked')).map(function(c){return k.E[+c.value]}).join(', '),data:new Date().toLocaleDateString(lg()==='es'?'es-ES':'ca-ES',{day:'numeric',month:'long',year:'numeric'})}}

/* enviament directe: API és l'adreça del servei propi que desa el PDF i les dades al registre; si és buida, l'enviament és manual */
function setA(){document.querySelector('#rgd .d2').style.counterReset=API?'d 0':'';document.querySelectorAll('#rg [data-dir],#registre [data-dir]').forEach(function(e){e.hidden=!API});document.querySelectorAll('#rg [data-man],#registre [data-man]').forEach(function(e){e.hidden=!!API});
 ['ca','es'].forEach(function(l){var x=X[l];if(!x.m0)x.m0=[x.P[3][1],x.PX[1]];x.P[3][1]=API?x.g1:x.m0[0];x.PX[1]=API?x.g2:x.m0[1]});priv()}
/* si la pàgina no pot arribar al servei (visor de Claude, sense connexió, un lloc que ho bloqueja), només s'ofereix el PDF */
if(window.claude||/(^|\.)claude(usercontent)?\.(ai|com)$/.test(location.hostname))API='';
var prv=false;function prova(){if(!API||prv)return;prv=true;var c=new AbortController(),h=setTimeout(function(){c.abort()},15000);fetch(API,{signal:c.signal}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw 0}).catch(function(){prv=false;if(!busy){API='';setA()}}).then(function(){clearTimeout(h)})}
setA();
var busy=false,PG={},bk64=function(u){var s='';for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
async function send(D){var c=new AbortController(),h=setTimeout(function(){c.abort()},60000);
 try{var r=await fetch(API,{method:'POST',signal:c.signal,body:JSON.stringify({id:last.id,web:'',mode:mode,lang:lg(),tipus:mode==='c'?+F.elements.tipus.value:null,eines:Array.from(F.querySelectorAll('[name=eines]:checked')).map(function(c){return+c.value}),camps:{centre:D.centre,municipi:D.municipi,nom:D.nom,carrec:D.carrec,correu:D.correu,estudis:D.estudis,alumnes:D.alumnes,curs:D.curs,comentaris:D.comentaris,tutor:D.tutor},pdf:bk64(last.u)})});var j=await r.json();return !!(j&&j.ok)}catch(e){return false}finally{clearTimeout(h)}}
function show(n){['rgd','rgk'].forEach(function(i){$(i).hidden=i!==n});F.hidden=!!n;dg.scrollTop=0;if(n)$(n+'h').focus()}
async function go(direct){if(busy)return;var k=t(),bad=null;
 Array.from(F.elements).forEach(function(e){if(!e.name||e.name==='ok'||e.name==='eines')return;var v=e.willValidate&&(!e.checkValidity()||(e.required&&!String(e.value).trim()));if(v){e.setAttribute('aria-invalid','true');bad=bad||e}else e.removeAttribute('aria-invalid')});
 if(bad){err(bad.name==='correu'&&bad.value?k.e5:k.e1);bad.focus();return}
 if(!F.querySelector('[name=eines]:checked')){err(k.e2);F.elements.eines[0].focus();return}
 if(direct&&!ST.length){err(k.e6);cv.scrollIntoView({block:'center'});return}
 if(!F.elements.ok.checked){err(k.e3);F.elements.ok.focus();return}
 err('');var D=read(),who=mode==='c'?D.centre:D.nom,u=build(mode,D,{L:ST}).u,sig=bk64(u);
 /* el mateix document conserva l'identificador: si es reintenta, el servei no l'envia dues vegades */
 if(!PG[sig]){var rn=new Uint8Array(12);crypto.getRandomValues(rn);PG[sig]=Array.from(rn).map(function(b){return b.toString(16).padStart(2,'0')}).join('')}
 last={u:u,fn:k.fn+slug(who)+'.pdf',who:who,id:PG[sig]};var note='';
 if(direct){busy=true;var b=F.querySelector('[type=submit]'),sp=b.querySelector('[data-dir]');b.disabled=true;sp.textContent=k.snd;var ok=await send(D);busy=false;b.disabled=false;sp.textContent=lg()==='es'?'Firmar y enviar':'Signa i envia';
  if(ok){ST=[];F.elements.ok.checked=false;show('rgk');return}note=k.fail}
 try{await save(last.u,last.fn)}catch(e){if(!(e&&e.code==='declined')){err(note+k.e4);return}}
 $('rgn').textContent=note+k.saved+last.fn+'.';
 show('rgd')}
F.addEventListener('submit',function(ev){ev.preventDefault();go(!!API)});
$('rgks').onclick=function(){if(last)save(last.u,last.fn).catch(function(){})};
$('rgs2').onclick=function(){if(last)save(last.u,last.fn).catch(function(){})};
$('rgcp').onclick=async function(){var b=this,k=t(),ok=false,a=document.createElement('textarea');a.value=TO;a.readOnly=true;a.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;font-size:16px';b.parentNode.appendChild(a);
 a.focus({preventScroll:true});a.setSelectionRange(0,TO.length);try{ok=document.execCommand('copy')}catch(e){}a.remove();b.focus({preventScroll:true});
 if(!ok&&navigator.clipboard)ok=await Promise.race([navigator.clipboard.writeText(TO).then(function(){return true},function(){return false}),new Promise(function(r){setTimeout(function(){r(false)},1200)})]);
 b.textContent=ok?k.cop:TO;clearTimeout(b._h);b._h=setTimeout(function(){b.textContent=t().cbt},3000)};
$('rgbk').onclick=function(){$('rgd').hidden=true;F.hidden=false;fit()};
setM('c');priv();if(location.hash==='#registre')open('c');
window.__reg={build:build,read:read,ST:ST,open:open,setM:setM};
})();
