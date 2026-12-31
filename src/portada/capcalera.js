
/* Capçalera: la mateixa casa passa per les cinc disciplines.
   0 axonometria: projeccions a tres cares, capsa, base i altures · 1 dièdric: projeccions i abatiment del PH · 2 cobertes: de la planta a la coberta · 3 cònica: V, quadre i punts de fuga · 4 ombres */
(function(){
var cv=document.getElementById('hc');if(!cv)return;var g=cv.getContext('2d');
var W=600,H=420,OR='#ff9d42',GR='#5be0a5',NV='#0b1c44';
var TX={ca:{n:['Axonometria','Dièdric','Cobertes','Perspectiva','Ombres'],p:'Atura l’animació',s:'Reprodueix l’animació',d:'Animació: una casa representada en axonometria, en dièdric, amb la seva coberta, en perspectiva cònica i amb ombres'},
 es:{n:['Axonometría','Diédrico','Cubiertas','Perspectiva','Sombras'],p:'Detener la animación',s:'Reproducir la animación',d:'Animación: una casa representada en axonometría, en diédrico, con su cubierta, en perspectiva cónica y con sombras'}};
function T(){return TX[document.documentElement.lang==='es'?'es':'ca']}
/* ---- vectors ---- */
function add(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}function sub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}function mul(a,k){return[a[0]*k,a[1]*k,a[2]*k]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}function crs(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}function len(a){return Math.sqrt(dot(a,a))}function nrm(a){return mul(a,1/(len(a)||1))}
function lp(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}
function cl(x){return x<0?0:x>1?1:x}function ss(t,a,b){var k=cl((t-a)/(b-a));return k*k*(3-2*k)}
/* visible entre a i d, amb entrada (a-b) i sortida (c-d) */
function io(t,a,b,c,d){return Math.min(ss(t,a,b),1-ss(t,c,d))}
/* ---- la casa: planta en L, coberta a quatre vessants de pendent igual ---- */
var E=3,Z=4.65,cs=[[0,0],[4,0],[4,4],[8,4],[8,8],[0,8]],A=[2,2],B=[2,6],C=[6,6];
var RF=[[[0,8],B,C,[8,8]],[[8,8],C,[8,4]],[[8,4],C,B,[4,4]],[[4,4],B,A,[4,0]],[[4,0],A,[0,0]],[[0,0],A,B,[0,8]]];
function h3(p,z){return[p[0],p[1],z]}
function rz(p){return p===A||p===B||p===C?Z:E}
/* cares en ordre de pintor (des del davant): primer la part y≥4 i després l'ala; k indica quines arestes es dibuixen */
var ALL=[];cs.forEach(function(a,i){var b=cs[(i+1)%6];ALL.push([h3(a,0),h3(b,0),h3(b,E),h3(a,E)])});RF.forEach(function(f){ALL.push(f.map(function(p){return h3(p,rz(p))}).reverse())});
var M=[2,4,Z],P4=[4,4,E],L4=[0,4,E];
var DR=[{p:ALL[4],k:'1111'},{p:[[0,8,0],[0,4,0],L4,[0,8,E]],k:'1011'},{p:ALL[2],k:'1111'},{p:ALL[3],k:'1111'},
 {p:ALL[6],k:'1111'},{p:ALL[7],k:'111'},{p:ALL[8],k:'1111'},{p:[P4,M,[2,6,Z]],k:'011'},{p:[L4,[0,8,E],[2,6,Z],M],k:'1110'},
 {p:[[0,4,0],[0,0,0],[0,0,E],L4],k:'1110'},{p:ALL[1],k:'1111'},{p:ALL[0],k:'1111'},
 {p:[[4,0,E],[2,2,Z],M,P4],k:'1101'},{p:[[0,0,E],L4,M,[2,2,Z]],k:'1011'},{p:ALL[10],k:'111'}];
/* orientació cap enfora */
(function(){function fix(p,k){var n=crs(sub(p[1],p[0]),sub(p[2],p[0])),c=mul(p.reduce(add,[0,0,0]),1/p.length),q=add(c,mul(nrm(n),.05));if(!ins(q))return[p,k];p=p.slice().reverse();if(k){k=k.split('');var m=k.length,r=[];for(var i=0;i<m;i++)r.push(k[(2*m-2-i)%m]);k=r.join('')}return[p,k]}
 function ins(q){var x=q[0],y=q[1],z=q[2];if(!(x>0&&x<8&&y>0&&y<8&&!(x>4&&y<4))||z<0)return false;var d=Math.min(x,8-y,x<4?Math.min(y,Math.max(4-x,y>4?Math.min(8-x,99):0)):Math.min(8-x,y-4));if(x<4&&y>4)d=Math.min(x,8-y,Math.max(4-x,y-4));return z<E+d*(Z-E)/2}
 ALL=ALL.map(function(p){return fix(p)[0]});DR.forEach(function(f){var r=fix(f.p,f.k);f.p=r[0];f.k=r[1]})})();
var HIP=[[[0,0],A],[[4,0],A],[[8,4],C],[[8,8],C],[[0,8],B]],VAL=[[4,4],B],RDG=[[A,B],[B,C]];
var V15=cs.map(function(p){return h3(p,0)}).concat(cs.map(function(p){return h3(p,E)}),[h3(A,Z),h3(B,Z),h3(C,Z)]);
/* ---- càmera: gir, inclinació, 1/distància (0 = projecció paral·lela), escala, punt mirat i desplaçament a la pantalla ---- */
var cam,R,U,Lk,z0=0,hz=1;
function setCam(c){cam=c;var a=c[0],p=c[1],f=[Math.sin(a),Math.cos(a),0];R=[Math.cos(a),-Math.sin(a),0];Lk=[f[0]*Math.cos(p),f[1]*Math.cos(p),-Math.sin(p)];U=[f[0]*Math.sin(p),f[1]*Math.sin(p),Math.cos(p)]}
function pj(p){var q=sub(p,[cam[4],cam[5],cam[6]]),w=1+dot(q,Lk)*cam[2];if(w<.12)w=.12;return[W/2+cam[7]+cam[3]*dot(q,R)/w,H/2+cam[8]-cam[3]*dot(q,U)/w]}
function hp(p){return[p[0],p[1],z0+p[2]*hz]}
/* ---- traç ---- */
function al(k){g.globalAlpha=cl(k)}
function path(P){g.beginPath();P.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath()}
function poly(P,f,s,w){path(P);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||1.2;g.stroke()}}
function ln(a,b,s,w,d,k){if(k!=null){if(k<=0)return;b=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}g.beginPath();g.setLineDash(d||[]);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.strokeStyle=s;g.lineWidth=w;g.stroke();g.setLineDash([])}
function l3(a,b,s,w,d,k){ln(pj(a),pj(b),s,w,d,k)}
/* línia amb vora fosca, perquè es llegeixi sobre el blau i sobre el blanc */
function lh(a,b,s,w,k){l3(a,b,NV,w+2.6,null,k);l3(a,b,s,w,null,k)}
function dt(p,c,r){g.beginPath();g.arc(p[0],p[1],r||3.6,0,7);g.fillStyle=c;g.fill();g.lineWidth=1.4;g.strokeStyle=NV;g.stroke()}
function mix(a,b,k){return'rgb('+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*k)}).join()+')'}
/* ---- la casa amb la llum S (cap al sol) i intensitat m d'ombres ---- */
var S0=nrm([-.35,-.75,.95]);
function nor(P){return nrm(crs(sub(P[1],P[0]),sub(P[2],P[0])))}
function facing(P,n,eye){var e=eye?sub(eye,P[0]):add(mul(Lk,-1),mul(sub([cam[4],cam[5],cam[6]],P[0]),cam[2]));return dot(n,e)>1e-4}
function shadowOn(F,n,S,f2){/* ombra de totes les cares sobre el pla de F */
 g.beginPath();ALL.forEach(function(G){var P=G.map(hp),o=[],m=P.length;for(var i=0;i<m;i++){var a=P[i],b=P[(i+1)%m],da=dot(n,sub(a,F))-1e-3,db=dot(n,sub(b,F))-1e-3;if(da>=0)o.push(a);if(da>=0!==db>=0)o.push(lp(a,b,da/(da-db)))}
  if(o.length<3)return;var q=o.map(function(p){return pj(sub(p,mul(S,dot(n,sub(p,F))/dot(n,S))))}),ar=0;q.forEach(function(p,i){var r=q[(i+1)%q.length];ar+=p[0]*r[1]-r[0]*p[1]});if(ar<0)q.reverse();q.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath()});g.fillStyle=f2;g.fill()}
function house(a,S,m){if(a<=0||hz<.02)return;al(a);g.lineJoin='round';
 DR.forEach(function(f){var P=f.p.map(hp),n=nor(P);if(!facing(P,n))return;var q=P.map(pj),t0=.5+.5*dot(n,S0),b0=mix([132,160,214],[255,255,255],cl(t0*1.15-.12)),d=dot(n,S);
  poly(q,b0,b0,.8);
  if(m>0){al(a*m);var lit=mix([188,206,240],[255,255,255],cl(d*1.25));poly(q,d>0?lit:'#5673b3',d>0?lit:'#5673b3',.8);if(d>0){g.save();path(q);g.clip();shadowOn(P[0],n,S,'#4663a5');g.restore()}al(a)}
  q.forEach(function(p,i){if(f.k[i]==='1')ln(p,q[(i+1)%q.length],NV,1.7)})});al(1)}
/* ---- dades de cada escena ---- */
var YP=9.5,X0=-2,X1=10.5,Y0=-.8,ZT=7.4,Z1=1.8;
var a3=-.7,f3=[Math.sin(a3),Math.cos(a3),0],r3=[Math.cos(a3),-Math.sin(a3),0],D=10.5,HV=7.2,qp=Math.min.apply(0,V15.map(function(p){return dot(p,f3)}))-.02,
 Q0=add(add(mul(r3,4.9),mul(f3,qp)),[0,0,HV]),VV=sub(Q0,mul(f3,D));
function onQ(p){var d=sub(p,VV),t=D/dot(d,f3);return add(VV,mul(d,t))}
function fug(u){return add(VV,mul(u,D/dot(u,f3)))}
var F1=fug([-1,0,0]),F2=fug([0,1,0]);
/* fotogrames clau de la càmera: temps, [gir, inclinació, 1/dist, escala, punt, desplaçament]; dos amb el mateix temps = salt sense canvi visible */
var S1=[-.8,.42,0,27,4.25,4.35,3,0,6],SH=[0,0,0,22.5,4.25,YP,-1.45,0,0],PT=[0,Math.PI/2,0,22.5,4.25,YP-1.45,0,0,0],PZ=[0,Math.PI/2,0,40,4,4,0,0,0],RA=[-.72,.62,0,37,4,4,1.6,0,4],
 VQ=[-1.42,.36,0,22.5,Q0[0],Q0[1],3.2,-22,14],VE=[a3,0,1/D,26.5,Q0[0],Q0[1],HV,38,-102],SO=[-.62,.6,0,29,4,4,1.2,-6,30];
var KF=[[0,S1],[3.7,[-.86,.38,0,27,4.25,4.35,3,0,6]],[5.5,SH],[7.4,SH],[7.4,PT],[8.4,PZ],[10.6,PZ],[12.4,RA],[13.8,[-.86,.56,0,37,4,4,1.6,0,4]],[15.2,VQ],[17.4,VQ],[19.6,VE],[21.6,VE],[23,SO],[27.8,[-.52,.58,0,29,4,4,1.2,-6,30]],[29,S1]];
/* l'axonometria va al davant i dura AX segons; la resta de fotogrames clau es compten a partir d'aquí */
var AX=10.4,ST=[0,AX,7.4+AX,13.8+AX,21.6+AX],TT=29+AX,SHOT=[4,3.6+AX,13.4+AX,20.9+AX,25.6+AX],IS=[-Math.PI/4,.6155,0,24.5,3.6,4.4,1.7,0,0];
function camAt(t){for(var i=KF.length-1;i>0;i--)if(t>=KF[i-1][0]&&(t<KF[i][0]||i===KF.length-1)){var a=KF[i-1],b=KF[i],k=b[0]>a[0]?ss(t,a[0],b[0]):1;return a[1].map(function(x,j){return x+(b[1][j]-x)*k})}return KF[0][1]}
/* ---- un instant ---- */
/* coberta: arestes i fletxes de pendent (q: només el que es va esvaint sobre la casa) */
function roof(t,q){var k,ba=1-ss(t,13.8,14.6);
  al(ba);var top=function(p){return[p[0],p[1],rz(p)*hz]};
  if(!q){cs.forEach(function(p,i){var q=cs[(i+1)%6];l3(h3(p,0),h3(q,0),'#fff',2.4)})}
  if(hz>.02&&!q)house(ss(t,10.6,11.4)*ba,S0,0);
  k=ss(t,8.5,9.5);var k3=ss(t,9.4,10);al(ba);
  var vis=function(){return true};if(hz>.5)vis=function(e){return!(e[0][0]===0&&e[0][1]===8||e[0][0]===0&&e[0][1]===0)};
  HIP.forEach(function(e){if(vis(e))lh(top(e[0]),top(e[1]),OR,3,k)});lh(top(VAL[0]),top(VAL[1]),GR,3,k);RDG.forEach(function(e){lh(top(e[0]),top(e[1]),'#7fd0ff',3,k3)});
  /* fletxes de pendent */
  k=ss(t,9.9,10.5)*ba*(1-ss(t,10.7,11.3));if(k>0){al(k);[[[4.6,7],[4.6,7.75]],[[7.1,6],[7.75,6]],[[5.6,5],[5.6,4.25]],[[3,3],[3.75,3]],[[2,1],[2,.25]],[[1,4.4],[.25,4.4]]].forEach(function(a){var p=pj(h3(a[0],0)),q=pj(h3(a[1],0)),d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(d[0],d[1])||1;d=[d[0]/l*7,d[1]/l*7];ln(p,q,'#cfe0ff',1.8);ln(q,[q[0]-d[0]-d[1]*.6,q[1]-d[1]+d[0]*.6],'#cfe0ff',1.8);ln(q,[q[0]-d[0]+d[1]*.6,q[1]-d[1]-d[0]*.6],'#cfe0ff',1.8)})}
  al(1)}
/* axonometria: la casa dins dels tres plans, i després capsa, base, altures i arestes */
function axo(u){var k,i,K=u<5?ss(u,0,1.6):1-ss(u,9,10.4);setCam(S1.map(function(x,j){return x+(IS[j]-x)*K}));g.lineCap='round';z0=0;hz=1;
 var a=-2.1,b=10.1,z=-2.1,m=9.1,n=5.7,wl=io(u,1.3,2.1,4.4,5.1),ha=u<6?1-ss(u,4.4,5.1):ss(u,7.9,8.6);
 /* els tres plans */
 if(wl>0){[[[a,-1,z],[m,-1,z],[m,b,z],[a,b,z]],[[a,b,z],[m,b,z],[m,b,n],[a,b,n]],[[a,-1,z],[a,b,z],[a,b,n],[a,-1,n]]].forEach(function(p,i){al(wl);poly(p.map(pj),['rgba(255,255,255,.16)','rgba(255,255,255,.10)','rgba(255,255,255,.05)'][i],'rgba(255,255,255,.5)',1.3)});al(1);
  var pr=[[0,0],[8,0],[8,E],[6,Z],[2,Z],[0,E]];
  /* projectants */
  k=ss(u,1.9,2.7);if(k>0){al(.75*wl);cs.forEach(function(p){l3([p[0],p[1],0],[p[0],p[1],z],'#fff',1.1,[3,4],k)});[[8,8,0],[8,8,E],[6,6,Z],[2,6,Z],[0,8,E]].forEach(function(p){l3(p,[p[0],b,p[2]],'#fff',1.1,[3,4],k)});[[0,0,0],[0,0,E],[2,2,Z],[2,6,Z],[0,8,E]].forEach(function(p){l3(p,[a,p[1],p[2]],'#fff',1.1,[3,4],k)});al(1)}
  /* planta, alçat i perfil */
  k=ss(u,2.5,3.5);if(k>0){[cs.map(function(p){return[p[0],p[1],z]}),pr.map(function(p){return[p[0],b,p[1]]}),pr.map(function(p){return[a,p[0],p[1]]})].forEach(function(o){al(k*.28*wl);poly(o.map(pj),OR);al(wl);o.forEach(function(p,i){l3(p,o[(i+1)%6],OR,2.3,null,k)})});
   HIP.concat([VAL],RDG).forEach(function(e){l3([e[0][0],e[0][1],z],[e[1][0],e[1][1],z],OR,1.6,null,k)});[[0,E,8,E],[4,0,4,E],[4,E,2,Z]].forEach(function(e){l3([e[0],b,e[1]],[e[2],b,e[3]],OR,1.6,null,k)});[[0,E,8,E],[4,0,4,E],[4,E,6,Z]].forEach(function(e){l3([a,e[0],e[1]],[a,e[2],e[3]],OR,1.6,null,k)});al(1)}}
 /* eixos, capsa, base i altures */
 var co=1-ss(u,8.9,9.6),kb=ss(u,5.1,5.9),kp=ss(u,5.9,6.7),kh=ss(u,6.7,7.7);
 if(u>4.9&&co>0){al(co);
  [[0,0,0],[8,0,0],[8,8,0],[0,8,0]].forEach(function(p,i,o){var q=o[(i+1)%4];l3(p,q,GR,1.5,null,kb);l3([p[0],p[1],Z],[q[0],q[1],Z],GR,1.5,null,kb);l3(p,[p[0],p[1],Z],GR,1.5,null,kb)});
  if(kp>0){al(co*kp*.3*(1-ha));poly(cs.map(function(p){return pj(h3(p,0))}),OR);al(co);cs.forEach(function(p,i){l3(h3(p,0),h3(cs[(i+1)%6],0),OR,2.8,null,kp)});al(co*(1-ha));HIP.concat([VAL],RDG).forEach(function(e){l3(h3(e[0],0),h3(e[1],0),OR,1.5,null,kp)})}
  if(kh>0){al(co*(1-ha));cs.forEach(function(p){l3(h3(p,0),h3(p,E),'#fff',1.7,null,kh);if(kh>=1)dt(pj(h3(p,E)),OR,3)});[A,B,C].forEach(function(p){l3(h3(p,0),h3(p,Z),'#fff',1.4,[3,4],kh);if(kh>=1)dt(pj(h3(p,Z)),OR,3)})}
  al(1)}
 house(ha,S0,0);
 /* cares de davant de la capsa, per sobre de la casa */
 if(u>4.9&&co>0&&kb>=1){al(co*.9);[[[8,0,0],[8,0,Z]],[[0,0,Z],[8,0,Z]],[[8,0,Z],[8,8,Z]]].forEach(function(e){l3(e[0],e[1],GR,1.5)});al(1)}}
function draw(t){if(t<AX)axo(t);else frame(t-AX)}
function frame(t){var w=T(),k,i;setCam(camAt(t));g.lineCap='round';
 z0=t<7?Z1*ss(t,0,.9):0;if(t>28)z0=0;hz=t<7.4?1:t<13?ss(t,10.6,12.2):1;
 /* 1 · DIÈDRIC */
 if(t<8.4){var fo=t>=7.4?0:ss(t,3.9,5.5)*Math.PI/2,on=ss(t,.1,.9),of=1-ss(t,6.7,7.3),G=function(x,y,e){var s=YP-y;return[x,YP-s*Math.cos(fo),-s*Math.sin(fo)+(e||0)]};
  var pv=function(x,z){return[x,YP,z]};
  if(of>0){al(on*of);poly([pv(X0,0),pv(X1,0),pv(X1,ZT),pv(X0,ZT)].map(pj),'rgba(255,255,255,.08)','rgba(255,255,255,.45)');poly([G(X0,YP),G(X1,YP),G(X1,Y0),G(X0,Y0)].map(pj),'rgba(255,255,255,.12)','rgba(255,255,255,.45)');
   l3(pv(X0-.7,0),pv(X1+.7,0),'#fff',2.2);}
  /* planta */
  k=ss(t,1.5,2.4);var pa=1-ss(t,7.6,8.4);if(k>0){al(k*.28*of);poly(cs.map(function(p){return pj(G(p[0],p[1]))}),OR);al(1);cs.forEach(function(p,i){var q=cs[(i+1)%6];l3(G(p[0],p[1]),G(q[0],q[1]),OR,2.4,null,k)});
   al(pa);HIP.concat([VAL],RDG).forEach(function(e){l3(G(e[0][0],e[0][1]),G(e[1][0],e[1][1]),OR,1.9,null,ss(t,2,2.7))});al(1)}
  /* alçat */
  k=ss(t,2.6,3.4);if(k>0&&of>0){var z=Z1,O=[[0,0],[8,0],[8,E],[6,Z],[2,Z],[0,E]].map(function(p){return pv(p[0],p[1]+z)});al(k*.28*of);poly(O.map(pj),OR);al(of);O.forEach(function(p,i){l3(p,O[(i+1)%6],OR,2.4,null,k)});[[0,E,8,E],[4,0,4,E],[4,E,2,Z]].forEach(function(e){l3(pv(e[0],e[1]+z),pv(e[2],e[3]+z),OR,1.9,null,k)})}
  /* línies de referència del dièdric acabat */
  k=ss(t,5.3,6.1)*of;if(k>0){al(k*.75);[[0,0,0],[4,0,0],[8,4,0],[2,2,Z],[6,6,Z]].forEach(function(p){l3(pv(p[0],p[2]+Z1),G(p[0],p[1]),'#fff',1.2,[2,5])});al(1)}
  /* projectants i casa */
  var ha=1-ss(t,3.8,4.6);k=ss(t,.9,1.7);if(ha>0){al(.8*ha);cs.forEach(function(p){l3([p[0],p[1],z0],[p[0],p[1],0],'#fff',1.2,[3,4],k)});var k2=ss(t,2.1,2.9);[[8,8,0],[8,8,E],[6,6,Z],[2,6,Z],[0,8,E]].forEach(function(p){var q=hp(p);l3(q,[q[0],YP,q[2]],'#fff',1.2,[3,4],k2)});al(1);house(ha,S0,0)}}
 /* 2 · COBERTES */
 if(t>=7.4&&t<13.8)roof(t);
 /* 3 · PERSPECTIVA CÒNICA */
 if(t>=13.8&&t<22.6){var go=ss(t,17.4,19.4),in3=ss(t,14.8,15.6),ot=1-ss(t,21.4,22.2),ra=ss(t,15.4,16.4),ia=ss(t,16.2,17);
  var qa=in3*(1-ss(t,18.6,19.6)),ry=1-ss(t,17.4,18.4);
  if(ra*ry>0){al(.55*ry);V15.forEach(function(p){l3(onQ(p),p,'#ffc28a',1,null,cl(ra*2-1))});al(1)}
  /* rectes cap als punts de fuga */
  k=ss(t,19.2,20.4);if(k>0&&ot>0){al(ot);l3(sub(F1,mul(r3,2)),add(F2,mul(r3,2)),'#fff',1.6,null,k);[[[4,0,0],F1],[[4,0,E],F1],[[4,0,0],F2],[[4,0,E],F2],[[8,4,0],F2],[[8,4,E],F2],[[8,4,0],F1],[[6,6,Z],F1],[[2,2,Z],F2]].forEach(function(e){al(.85*ot);l3(e[0],e[1],OR,1.3,null,k)});
   al(k*ot);dt(pj(F1),OR,4.5);dt(pj(F2),OR,4.5);al(1)}
  house(1,S0,0);if(t<14.6)roof(t,1);
  if(qa>0){var q=function(s,z){return[Q0[0]+r3[0]*s,Q0[1]+r3[1]*s,z]};al(qa);poly([q(-6.4,0),q(6.4,0),q(6.4,8.6),q(-6.4,8.6)].map(pj),'rgba(120,165,255,.30)','#fff',1.6);l3(q(-6.4,HV),q(6.4,HV),'rgba(255,255,255,.7)',1.2);
   if(ia>0){al(ia*qa);DR.forEach(function(f){var n=nor(f.p);if(!facing(f.p,n,VV))return;var P=f.p.map(function(p){return pj(onQ(p))});poly(P,'#dbe7ff','#dbe7ff',.6);P.forEach(function(p,i){if(f.k[i]==='1')ln(p,P[(i+1)%P.length],'#e66a00',2)})})}al(1)}
  if(ry>0&&in3>0){al(.75*ry*in3);V15.forEach(function(p){l3(VV,onQ(p),'#ffc28a',1,null,cl(ra*2))});al(ry*in3);l3(VV,[VV[0],VV[1],0],'#cfe0ff',1.2,[2,4]);dt(pj(VV),OR,5);al(1)}}
 /* 4 · OMBRES */
 if(t>=22.6||t<.0){var s4=io(t,22.6,23.6,27.9,28.7),u=ss(t,23.4,27.6),az=(-207+u*72)*Math.PI/180,eh=(36+9*u)*Math.PI/180,S=[Math.cos(az)*Math.cos(eh),Math.sin(az)*Math.cos(eh)*.9,Math.sin(eh)];S=nrm(S);
  z0=Z1*0;al(s4);poly([[-7,-5,0],[15,-5,0],[15,14,0],[-7,14,0]].map(pj),'rgba(255,255,255,.07)','rgba(255,255,255,.28)');
  g.save();al(s4*.62);shadowOn([0,0,0],[0,0,1],S,'#06123a');g.restore();
  var tp=[2,2,Z],tq=[6,6,Z];al(s4*.95);[tp,tq].forEach(function(p){var gd=sub(p,mul(S,Z/S[2]));l3(p,gd,OR,1.3,[4,4]);dt(pj(gd),OR,3)});al(1);
  house(1,S,s4);
  al(s4);[tp,tq].forEach(function(p){var a=pj(add(p,mul(S,3.9))),b=pj(p);ln(a,b,OR,2);var d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(d[0],d[1])||1;d=[d[0]/l*9,d[1]/l*9];var c=[a[0]+(b[0]-a[0])*.6,a[1]+(b[1]-a[1])*.6];ln(c,[c[0]-d[0]-d[1]*.5,c[1]-d[1]+d[0]*.5],OR,2);ln(c,[c[0]-d[0]+d[1]*.5,c[1]-d[1]-d[0]*.5],OR,2)});
  var c=pj(add([4,4,Z],mul(S,4.9)));g.beginPath();g.arc(c[0],c[1],11,0,7);g.fillStyle='#ffd27a';g.fill();for(i=0;i<8;i++){var b=i*Math.PI/4+t*.25;ln([c[0]+15*Math.cos(b),c[1]+15*Math.sin(b)],[c[0]+20*Math.cos(b),c[1]+20*Math.sin(b)],'#ffd27a',2.2)}al(1)}}
/* ---- temps, botons i text ---- */
var t=0,last=0,play=true,vis=true,sc=-1,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,bs=[].slice.call(document.querySelectorAll('#hb [data-s]')),bp=document.getElementById('hp');
function scn(){for(var i=4;i>0;i--)if(t>=ST[i])return i;return 0}
function paint(){var d=Math.min(window.devicePixelRatio||1,2.5),w=Math.max(1,Math.round(cv.clientWidth*d)),h=Math.round(w*H/W);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 g.setTransform(w/W,0,0,w/W,0,0);g.clearRect(0,0,W,H);draw(t);var s=scn();if(s!==sc){sc=s;txt()}
 bs.forEach(function(b,i){var e=ST[i+1]||TT;b.style.setProperty('--k',i===s?(rm&&!play?1:cl((t-ST[i])/(e-ST[i]))):0)})}
function txt(){var w=T(),s=Math.max(0,sc);bs.forEach(function(b,i){b.firstElementChild.textContent=w.n[i];b.setAttribute('aria-pressed',i===s)});cv.setAttribute('aria-label',w.d);bp.setAttribute('aria-label',play?w.p:w.s);bp.title=play?w.p:w.s;bp.classList.toggle('off',!play)}
function loop(n){if(!play){last=0;return}requestAnimationFrame(loop);if(!vis||document.documentElement.classList.contains('inapp')){last=0;return}if(last)t=(t+Math.min(.1,(n-last)/1000))%TT;last=n;paint()}
function run(p){var was=play;play=p;txt();if(p&&!was){last=0;requestAnimationFrame(loop)}}
bs.forEach(function(b,i){b.onclick=function(){t=play?ST[i]+(i?.01:0):SHOT[i];last=0;paint()}});
bp.onclick=function(){run(!play);paint()};
document.addEventListener('gdlang',function(){txt();paint()});addEventListener('resize',function(){paint()});
if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){paint()});
if(rm){play=false;t=SHOT[0]}paint();txt();if(play)requestAnimationFrame(loop);
window.__hero=function(x){play=false;t=x;paint();txt()};
})();
