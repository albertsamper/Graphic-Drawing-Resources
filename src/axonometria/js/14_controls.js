/* ---------- controls ---------- */
const sl=(k,l,min,max,st,v,u)=>({t:'s',k,l,min,max,st,v,u}),sg=(k,l,o,v)=>({t:'g',k,l,o,v}),ck=(k,l,v)=>({t:'c',k,l,v});
const STP=(...L)=>sg('st','Pas a pas',L.map((l,i)=>[i,(i+1)+'. '+l]),0);
const f2=m=>f2r(Math.round(m*1e4)/1e4),f2r=n=>fmt(n+(n<0?-1e-9:1e-9),Math.abs(n*10-Math.round(n*10))<1e-6?(Math.abs(n-Math.round(n))<1e-6?0:1):2);
const fu=(u,v)=>u==='cm'?f2(v)+' cm':u==='°'?Math.round(v)+'°':u==='%'?Math.round(v)+'%':u==='k'?fmt(v,2):String(Math.round(v));
const NS=()=>1+Math.floor(Math.random()*2e9);
const LEG=[['ink','Línies visibles (contínues) i no visibles (discontínues)'],['hz','Projecció horitzontal'],['vt','Projecció vertical'],['f3','Perfil'],['gr','Eixos X, Y, Z i construcció auxiliar'],['acc','El que es dibuixa en aquest pas']];
const BL=[{n:'Projecció',i:'<path d="M4 5v18M4 5l6-2v18l-6 2"/><path d="M10 9l14-3M10 15l14-3M10 19l14-3" stroke-dasharray="2.5 2"/>'},
  {n:'La figura i el cub',i:'<path d="M14 3l10 5.5v11L14 25 4 19.5v-11z"/><path d="M4 8.5L14 14l10-5.5M14 14v11"/><path d="M8 17l6 3.3 6-3.3" stroke-dasharray="2 2"/>'},
  {n:'Dibuixar la figura',i:'<path d="M14 15V3M14 15L4 21M14 15l10 6"/><path d="M9 18l5 3 5-3v-5l-5-3-5 3z"/>'},
  {n:'Cercles',i:'<path d="M14 5l11 6.3L14 17.600 3 11.300z"/><ellipse cx="14" cy="11.300" rx="7.700" ry="4.400"/><path d="M3 11.300v8L14 26l11-6.700v-8"/>'},
  {n:'Generador',i:'<rect x="4" y="4" width="20" height="20" rx="4"/><circle cx="10" cy="10" r="1.7" fill="currentColor"/><circle cx="14" cy="14" r="1.7" fill="currentColor"/><circle cx="18" cy="18" r="1.7" fill="currentColor"/>'}];
const KK=(v,a)=>v.st>a?1:v.st===a?(v.k==null?1:v.k/100):0;
const frm3=(S,P)=>P.forEach((p,i)=>{if(i)ln(S,P[i-1],p,A(C.ink,0),1)});
/* lliçó: mk(v) fa el model; d3 el dibuixa a l'espai i d2, al full */
function fit3(S,cm){flipS(S);const cy=Math.cos(cm[0]),sy=Math.sin(cm[0]),cp=Math.cos(cm[1]),sn=Math.sin(cm[1]),W=[...S.P,...S.U,...S.O].flatMap(o=>o.p).concat(S.L.flatMap(o=>[o.a,o.b]),S.D.map(o=>o.p),S.T.map(o=>o.p)),Q=W.map(p=>[p[0]*cy-p[1]*sy,p[2]*cp-(p[0]*sy+p[1]*cy)*sn,p[0]*sy+p[1]*cy]),b=bb2(Q),x=(b[0]+b[1])/2,y=(b[2]+b[3])/2,z=Q.reduce((s,q)=>s+q[2],0)/Q.length;
  /* el centre es la inversa de la projeccio de (x, y) a la fondaria mitjana */
  const g=z,zz=(y+g*sn)/cp;const r=(Math.max((b[1]-b[0])/2,(b[3]-b[2])/2)*1.07+.25)*(NRW()?1.1:1);return[[x*cy+g*sy,-x*sy+g*cy,zz-(NRW()?r*.09:0)],r]}
const L2=q=>{const M=v=>memo(q.id+'|'+JSON.stringify({...v,st:0,k:0}),()=>q.mk(v));
  return{...q,M,a(v,S){q.d3(S,M(v),v);const cm=q.cm?q.cm(v):q.cam;if(q.cm&&q.cam!==cm){q.cam=cm;cam.yaw=cm[0];cam.pitch=cm[1]}return fit3(S,cm)},b(v,S){S.srt=1;q.d2(S,M(v),v);return bnd(S,q.pad||.7)},o:v=>q.out?q.out(v,M(v)):[]}};
const bb2=P=>[Math.min(...P.map(p=>p[0])),Math.max(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[1]))];
/* invisible: fixa el marc del dibuix encara que canviï el pas */
const frm2=(S,b)=>{ln(S,[b[0],b[2]],[b[1],b[2]],A(C.ink,0),1);ln(S,[b[0],b[3]],[b[1],b[3]],A(C.ink,0),1)};
/* situació al full. hz: l'axonometria al costat de les vistes; si no, a la cantonada lliure sota el perfil, amb la terna sota la projecció horitzontal */
/* al mòbil el full va en vertical: vistes a dalt, terna al costat de la projecció horitzontal i axonometria a sota */
const NRW=()=>matchMedia('(max-width:600px)').matches;
function LAY(m,T,E=1,v3=1,hz=0,X=[]){const b=bb2(crn(m).map(AXM(T,m,E)).concat(X)),D=T.sd==='D'&&v3,tp=m.b+VG+m.h,L=D?-VG-m.b:0;let o;
  if(!hz&&NRW()){const cx=D?-4.6:m.a+4.5,x0=Math.min(L,D?cx-2:0),x1=Math.max(m.a+(v3&&!D?VG+m.b:.6),D?0:cx+2);o=[(x0+x1)/2-(b[0]+b[1])/2,-1.7-b[3]];
    return{f:AXM(T,m,E,o),o,c:[cx,Math.min(m.b-2.1,m.b/2-.1)],L,B:b,fr:[Math.min(x0,b[0]+o[0]-.4),Math.max(x1,b[1]+o[0]+.4),b[2]+o[1]-.5,tp+.5]}}
  if(hz||!v3)o=[m.a+(v3?VG+m.b:.4)+1.9-b[0],Math.max(tp/2-(b[2]+b[3])/2,-b[2]-.4)];else if(D)o=[-1.9-b[1],m.b+VG-1-b[3]];else o=[m.a+2-b[0],m.b+VG-1-b[3]];
  const f=AXM(T,m,E,o),B=[b[0]+o[0]-1.1,b[1]+o[0]+1.1,b[2]+o[1]-.9,b[3]+o[1]+1];
  return{f,o,c:[m.a/2,-4.05],L,B,fr:[Math.min(L,B[0],hz?0:-1.5)-.3,Math.max(B[1],m.a+(v3&&!D?VG+m.b:.6)),Math.min(hz?-.6:-5.5,B[2]),Math.max(B[3],tp+.5)]}}
/* =============== BLOC 1 · PROJECCIÓ =============== */
const PRB=()=>memo('prb',()=>PCB([VPR([[0,0],[1.5,0],[3,1],[3,2.5],[0,2.5]],0,1),BX(1.5,1.5,1,3,2.5,2.5),YPR([[1.5,1],[0,1],[1.5,2]],1.5,2.5)]));
/* punt vist des de V: hi ha cap cara entre el punt i V? */
function occV(F,V){return p=>{const d=sub(V,p);for(const f of F){const dn=dot(f.n,d);if(Math.abs(dn)<1e-9)continue;const s=dot(f.n,sub(f.p[0],p))/dn;if(s<=1e-5||s>=1)continue;const q=add(p,mul(d,s)),[e1,e2]=bas(f.n);if(pip(f.p.map(a=>[dot(a,e1),dot(a,e2)]),dot(q,e1),dot(q,e2)))return true}return false}}
const QY=4.6,QX=[-2.6,7],QZ=[-2.9,5];
const ISO3=k=>{const c=[1.5,1,1.25],g=45*k*R,t=Math.atan(1/Math.SQRT2)*k;return p=>rotAx(rotAx(p,c,[0,0,1],g),c,[1,0,0],t)};
/* distància de V a la cara de davant: de 4,2 cm (la projecció encara cap al quadre) fins a l'infinit */
const dstV=v=>4.2/(1-v.dv/100);
function prjS(v){const B0=PRB(),s=v.st;let B=B0,d=[0,-1,0],V=null,ex=null;
  if(s===3){const g=ISO3((v.k==null?100:v.k)/100);B=memo('prb3'+v.k,()=>PCB(B0.parts.map(p=>SOL(p.V.map(g)))));ex=[[-1,0,0],[0,-1,0],[0,0,1]].map(u=>sub(g(add([1.5,1,1.25],u)),[1.5,1,1.25]))}
  if(s===4){const t=(v.k==null?100:v.k)/100*.8;d=nrm([-t*Math.SQRT1_2,-1,t*Math.SQRT1_2])}
  if(s===0)V=[1.5,-5,2.2];if(s===1&&v.dv<100)V=[1.5,-dstV(v),2.2];/* a 100 % V és impropi: projecció cilíndrica */
  const f=V?p=>{const k=(QY-V[1])/(p[1]-V[1]);return add(V,mul(sub(p,V),k))}:p=>add(p,mul(d,(QY-p[1])/d[1])),oc=V?occV(B.F,V):mkOcc(B.F,d),
    vis=q=>V?dot(q.n,sub(V,q.p[0]))>1e-6:dot(q.n,d)>1e-6;return{B,d,V,f,oc,vis,ex}}
function prjD(S,g,f,u,al=1){const B=g.B;B.F.forEach(q=>{if(g.vis(q))pg(S,q.p.map(f),mix(mix(C.panel,C.hz,.08),C.acc,.16*al),null,1,1)});B.E.forEach(e=>runs(g.oc,e.a,e.b).forEach(([a,b,h])=>{if(!h)ln(S,f(lerp(e.a,e.b,a)),f(lerp(e.a,e.b,b)),A(C.acc,al),2.1,0,u)}))}
const LS=[],VINF='V a l’infinit',AINF='A l’infinit';
LS.push(L2({id:'prj',bk:0,t:'La projecció cilíndrica',l1:'Objecte, projectants i quadre',l2:'El que queda dibuixat al quadre',cam:[-.95,.32],pad:.5,
  cap:'La projecció d’un punt sobre un pla, el quadre, és la intersecció d’aquest pla amb la projectant, la recta que uneix el punt amb el centre de projecció. Si el centre és un punt V a distància finita, les projectants hi concorren i la projecció és cònica. Si és a l’infinit, les projectants són paral·leles i la projecció és cilíndrica, que és la que fem servir en axonometria.',
  steps:v=>['Quins elements hi ha: un objecte, el quadre i les projectants. De cada vèrtex surt una projectant, i la intersecció amb el quadre és la seva projecció. Unint les projeccions s’obté el dibuix.',
    'Tipus de projecció: depèn d’on és V, el punt d’on surten les projectants. Mentre V és a una distància finita, per lluny que sigui, les projectants concorren en V i la projecció és cònica. Només quan V és a l’infinit (control al 100 %) les projectants són paral·leles i la projecció és cilíndrica. Mou el control: com més lluny és V, menys s’obren les projectants i més s’acosta el dibuix a la mida real.',
    'Cilíndrica ortogonal, amb l’objecte paral·lel al quadre: les projectants són paral·leles entre elles i perpendiculars al quadre. Només es veu una cara, en veritable magnitud. És el que passa a la projecció horitzontal, a la vertical i al perfil.',
    'Axonometria ortogonal: les projectants continuen sent perpendiculars al quadre, però ara l’objecte està girat i es veuen tres cares alhora. Mou el control i mira com cada direcció s’escurça a mesura que s’inclina respecte del quadre. Aquesta reducció és el coeficient de l’eix.',
    'Axonometria obliqua: l’objecte torna a ser paral·lel al quadre, però les projectants hi arriben inclinades. La cara de davant es manté en veritable magnitud i la fondària apareix en diagonal. És la perspectiva cavallera.'],
  leg:[['ink','Objecte'],['gr','Projectants'],['hz','Quadre'],['acc','Projecció']],
  c:[STP('Elements','Tipus de projecció','Cilíndrica ortogonal','Axonometria ortogonal','Axonometria obliqua'),{...sl('dv','Distància de V',0,100,1,0,'%'),sh:v=>v.st===1},{...sl('k','Gir de l’objecte o inclinació de les projectants',0,100,2,100,'%'),sh:v=>v.st>2}],
  au:[['dv',[1],100],['k',[3,4]]],
  mk:()=>({}),
  d3(S,m,v){const g=prjS(v),q=[[QX[0],QY,QZ[0]],[QX[1],QY,QZ[0]],[QX[1],QY,QZ[1]],[QX[0],QY,QZ[1]]];pg(S,q,A(C.hz,.08),A(C.hz,.6),1.2,1);tx(S,q[3],'Quadre',C.hz,[6,14]);prjD(S,g,g.f,1);
    const V=g.V;g.B.V.forEach(p=>{const a=V?V:v.st===1?[p[0],-7,p[2]]:add(p,mul(g.d,2.2));if(V&&v.st===1&&V[1]<-7){const t=(-7-V[1])/(p[1]-V[1]);gln(S,add(V,mul(sub(p,V),t)),g.f(p),.8)}else gln(S,a,g.f(p),.8)});
    if(V&&V[1]>-7.01){pt(S,V,C.vt,'V',5)}else if(v.st===1){const m=[1.5,1,1.25],e=y=>V?lerp(m,V,(y-1)/(V[1]-1)):[1.5,y,1.25],a=e(-7),z=e(-8.6);ln(S,a,z,C.vt,2.4);[1,-1].forEach(s=>ln(S,z,add(z,[s*.22,.5,0]),C.vt,2.4));tx(S,z,V?'V':VINF,C.vt,V?[0,-13]:[-14,17],'center')}else if(!V){const c=[1.5,-3.6,1.6],e=add(c,mul(g.d,-1.6));ln(S,c,e,C.gr,2.6);pt(S,e,C.gr,'',3)}
    s3D(S,g.B);frm3(S,[[QX[0],v.st===1?-8.6:-5,QZ[0]],[QX[1],QY,QZ[1]]])},
  d2(S,m,v){const g=prjS(v),f=p=>{const q=g.f(p);return[q[0],q[2]]};pg(S,[[QX[0],QZ[0]],[QX[1],QZ[0]],[QX[1],QZ[1]],[QX[0],QZ[1]]],A(C.hz,.05),A(C.hz,.6),1.2,1);if(v.st===1)tx(S,[(QX[0]+QX[1])/2,QZ[1]],g.V?'Projecció cònica':'Projecció cilíndrica',g.V?C.vt:C.gr,[0,-14],'center');
    if(g.ex){const o=[1.5,1,1.25],c=[5.6,3.9],L=.7;g.ex.forEach((u,i)=>{const b=[c[0]+u[0]*L,c[1]+u[2]*L];if(Math.hypot(u[0],u[2])>.08){ln(S,c,b,C.gr,2);tx(S,b,'XYZ'[i],C.gr,[u[0]*9,-u[2]*9],'center')}})}
    if(v.st===4){const c=[5.6,3.9],L=.7,u=[-g.d[0]/-g.d[1],g.d[2]/g.d[1]];[[[-1,0],'X'],[u,'Y'],[[0,1],'Z']].forEach(([w,n])=>{if(Math.hypot(...w)>.08){const b=[c[0]+w[0]*L,c[1]+w[1]*L];ln(S,c,b,C.gr,2);tx(S,b,n,C.gr,[w[0]*9,-w[1]*9],'center')}})}
    prjD(S,g,f)},
  out(v){const g=prjS(v);if(v.st===3)return g.ex.map((u,i)=>['Coeficient '+'XYZ'[i],fmt(Math.hypot(u[0],u[2]),2)]);if(v.st===4){const k=Math.hypot(g.d[0],g.d[2])/Math.abs(g.d[1]);return[['Coeficient X','1,00'],['Coeficient Y',fmt(k,2)],['Coeficient Z','1,00']]}if(v.st===1)return[['Tipus',g.V?'Cònica':'Cilíndrica ortogonal'],['Posició de V',g.V?'A '+f2(Math.round(dstV(v)*10)/10)+' cm':AINF],['Projectants',g.V?'Concurrents en V':'Paral·leles']];return[['Tipus',v.st===0?'Projecció':'Cilíndrica ortogonal']]}}));

LS.push(L2({id:'inv',bk:0,t:'Què es conserva',l1:'Figura i projeccions dièdriques',l2:'Axonometria',cam:[-.75,.42],
  cap:'La projecció horitzontal, la vertical i el perfil són projeccions cilíndriques, i l’axonometria també. Per això conserven les mateixes propietats de la figura, i són aquestes propietats les que permeten passar del dièdric a l’axonometria amb regla, escaire i compàs.',
  steps:['Paral·lelisme: dues rectes paral·leles a l’espai també ho són a la projecció horitzontal, a la projecció vertical, al perfil i a l’axonometria. Segueix cada color als dos dibuixos: totes les arestes d’un mateix color són paral·leles, i a l’axonometria es tracen amb la mateixa direcció, movent l’escaire sobre el regle.',
    'Proporció: els punts que divideixen un segment es projecten amb la mateixa proporció. El punt mitjà M continua sent el punt mitjà a les projeccions dièdriques i a l’axonometria. També es conserva la proporció entre segments paral·lels: a la projecció horitzontal, a la vertical i a l’axonometria, l’aresta superior del volum alt és la meitat de llarga que la inferior.',
    'Cares paral·leles al quadre: qualsevol cara paral·lela al quadre es veu en veritable magnitud. A la cavallera és el pla XZ, i les cares destacades surten iguals que a la projecció vertical. A la militar és el pla XY, i el que surt igual és la projecció horitzontal. La cara obliqua de la base no és paral·lela al quadre, i per això es deforma.',
    'Què no es conserva: ni els angles ni les longituds de les rectes que no segueixen els eixos. L’aresta blava és paral·lela a X i fa 3 cm a la projecció horitzontal, a la vertical i a l’axonometria. La de la rampa, en taronja, només és en veritable magnitud a la projecció vertical, i l’obliqua de la base, en vermell, només ho és a la projecció horitzontal. Totes dues fan 1,80 cm, però a l’axonometria una en fa 2,18 i l’altra, 1,32. Per això no es mesuren: se situen els dos extrems i s’uneixen.'],
  leg:[['ink','Arestes de la figura'],['acc','Elements destacats'],['hz','Projecció horitzontal'],['vt','Projecció vertical'],['f3','Perfil'],['gr','Eixos']],
  c:[STP('Paral·lelisme','Proporció','Cares paral·leles al quadre','Què no es conserva')],
  mk:()=>memo('inb',()=>({...PRB(),gp:[1.7,2.3,1.1,.9]})),
  d3(S,B,v){['P','A','E'].forEach(k=>{wall3(S,B,k,{fa:.1});INV(S,B,v,FW[k](B),k)});axsW(S,B);s3D(S,B);INV(S,B,v,p=>p);INVp(S,B,v)},
  d2(S,B,v){const T=v.st===2?TER.cav(45,.5):TER.iso(),f=AXM(T,B),b=bb2(B.V.map(f));axSol(S,B,T,f);INV(S,B,v,f,'x');trn(S,T,[b[1]+(NRW()?3:2.8),b[2]+1.1],1.1,{an:1})},
  out:v=>v.st===3?[['Aresta paral·lela a X: real i al dibuix','3 → 3 cm'],['Aresta de la rampa',f2(Math.sqrt(3.25))+' → '+f2(Math.sqrt(4.75))+' cm'],['Aresta obliqua de la base',f2(Math.sqrt(3.25))+' → '+f2(Math.sqrt(1.75))+' cm']]:[]}));
/* eixos a l'espai: a la cantonada on es troben els tres plans de projecció, fora de la figura */
function axsW(S,B){const[r,k,z,g]=GPS(B),o=[B.a+r,B.b+k,-z];[[[-1,0,0],B.a+r+g,'X'],[[0,-1,0],B.b+k+g,'Y'],[[0,0,1],B.h+z+g,'Z']].forEach(([d,l,n])=>{const b=add(o,mul(d,l+.55));ln(S,o,b,C.gr,2.2,0,1);tx(S,add(b,mul(d,.25)),n,C.gr,[0,0],'center')})}
/* elements destacats de cada pas. q: sense valor, a la figura; 'P', 'A' o 'E', sobre aquella projecció dièdrica; 'x', a l'axonometria */
const IVX=[[[0,0,0],[1.5,0,0]],[[0,0,1],[1.5,0,1]],[[0,1.5,1],[3,1.5,1]],[[1.5,1.5,2.5],[3,1.5,2.5]],[[1.5,2.5,2.5],[3,2.5,2.5]]],
  IVY=[[[0,0,0],[0,2.5,0]],[[0,0,1],[0,2.5,1]],[[1.5,1.5,2.5],[1.5,2.5,2.5]],[[3,1.5,2.5],[3,2.5,2.5]]],IVI=[[[0,1.5,1],[1.5,1.5,2]],[[0,2.5,1],[1.5,2.5,2]]],IVO=[[[1.5,0,0],[3,1,0]],[[1.5,0,1],[3,1,1]]],
  IVM=[[[0,1.5,1],[3,1.5,1],4],[[1.5,1.5,2.5],[3,1.5,2.5],2],[[0,1.5,1],[1.5,1.5,2],2],[[1.5,0,1],[3,1,1],2],[[0,0,0],[0,2.5,0],2]],
  IVF=[[[0,0,0],[1.5,0,0],[1.5,0,1],[0,0,1]],[[0,1.5,1],[3,1.5,1],[3,1.5,2.5],[1.5,1.5,2.5],[1.5,1.5,2]]],
  /* aresta paral·lela a X, aresta de la rampa i aresta obliqua de la base, amb la vista on cada una és en veritable magnitud */
  IVL=[[[0,1.5,1],[3,1.5,1],'PA','hz'],[[0,1.5,1],[1.5,1.5,2],'A','acc'],[[1.5,0,1],[3,1,1],'P','vt']];function INV(S,B,v,f,q){const s=v.st,W=q&&q!=='x',u=W?1:undefined,L=(a,b,c=C.acc,w=W?2.6:3)=>{if(!W||len(sub(f(a),f(b)))>1e-6)ln(S,f(a),f(b),c,w,0,u)};
  /* punt sobre un pla de projecció: un disc en aquell pla, perquè la figura el tapi quan toca */
  const dsc=(p,r,c)=>{if(!W)return;const x=f(p),i=q==='P'?[0,1]:q==='A'?[0,2]:[1,2];pg(S,Array.from({length:14},(_,k)=>{const z=x.slice();z[i[0]]+=r*Math.cos(k*TAU/14);z[i[1]]+=r*Math.sin(k*TAU/14);return z}),c,c,.5,1)};
  if(s===0){IVX.forEach(e=>L(...e));IVY.forEach(e=>L(...e,C.hz));IVI.forEach(e=>L(...e,C.vt));IVO.forEach(e=>L(...e,C.f3))}
  if(s===1)IVM.forEach(([a,b,n],j)=>{L(a,b);for(let i=0;i<=n;i++){const p=lerp(a,b,i/n),m=i*2===n;if(W)dsc(p,m?.085:.055,m?C.vt:C.acc);else pt(S,f(p),m?C.vt:C.acc,m?'M':'',m?5:3.6)}});
  if(s===2&&(!W||q==='A'))IVF.forEach(P=>{pg(S,P.map(f),A(C.acc,W?.3:.22),null,1,W?1:2);P.forEach((p,i)=>L(p,P[(i+1)%P.length]))});
  if(s===3)IVL.forEach(([a,b,vm,c],i)=>{if(W&&!vm.includes(q))return;L(a,b,C[c],W?3:3.4);if(q&&(q==='x'||vm.includes(q)))tx(S,f(lerp(a,b,i?.5:q==='x'?.72:.3)),f2(len(q==='x'?[...sub2(f(b),f(a)),0]:sub(b,a))),C[c],q==='x'?[[4,13],[-15,-8],[25,9]][i]:[[0,-11],[-14,-8],[12,10]][i],'center')})}/* projectants dels elements destacats cap als plans de projecció */
function INVp(S,B,v){const s=v.st,G=(p,K,al)=>K.forEach(k=>gln(S,p,FW[k](B)(p),al));
  if(s===0)B.V.forEach(p=>G(p,['P','A','E'],.45));if(s===1)IVM.forEach(([a,b])=>G(lerp(a,b,.5),['P','A','E'],.9));if(s===2)IVF.flat().forEach(p=>G(p,['A'],.8));if(s===3)IVL.slice(1).forEach(([a,b,k])=>[a,b].forEach(p=>G(p,[k],.9)))}

const AXD=[[-1,0,0],[0,-1,0],[0,0,1]];
const CMT0=[-1.42,.26],CMV=[-.98,.26];
const TTX={iso:'Isomètrica: els tres eixos formen angles de 120° i es redueixen igual. El coeficient real és 0,816, però a la pràctica no s’aplica: es mesura directament sobre els eixos i el dibuix surt 1,22 vegades més gran.',
  din:'Dimètrica normalitzada DIN 5: X i Z es mesuren sense reducció, i Y, a la meitat. X forma 7° amb l’horitzontal i Y, 42° (els valors exactes són 7° 10′ i 41° 25′). Es construeix sense transportador, amb un triangle de costats 1a, 1a i 1,5a.',
  tri:'Trimètrica: els tres angles són diferents, i cada eix té el seu coeficient. Els coeficients depenen dels angles i no es poden triar: es calculen.',
  cav:'Cavallera: el pla XZ és paral·lel al quadre i es veu en veritable magnitud. L’eix Y es dibuixa en diagonal, amb l’angle i la reducció que es vulgui; els més habituals són 45° i 1/2.',
  mil:'Militar: el pla XY és paral·lel al quadre, així que la projecció horitzontal es dibuixa tal com és, només girada. X i Y formen 90° i les altures es porten en vertical, normalment sense reducció.'};
const terT=v=>v.t==='cav'?TER.cav(v.an,v.kk):v.t==='mil'?TER.mil(v.gi):v.t==='tri'?TER.tri(v.al,v.be):TER[v.t]();
LS.push(L2({id:'ter',bk:0,t:'Ternes d’eixos',l1:'El cub, el quadre i les projectants',l2:'Terna i dibuix',cam:[-1.42,.26],cm:v=>v.t==='cav'?CMV:CMT0,
  cap:'La terna és el conjunt dels tres eixos dibuixats, amb els angles que formen i el coeficient de cada un. Segons la direcció de les projectants, és ortogonal (isomètrica, dimètrica o trimètrica) o obliqua (cavallera o militar). A les PAU la terna ve donada, amb el coeficient de cada eix entre parèntesis. Aquí totes són superiors: la figura es mira des de dalt.',
  steps:v=>[TTX[v.t],'El cub unitari en aquesta terna: '+{iso:'les tres cares es veuen iguals, com tres rombes.',din:'la cara XZ gairebé no es deforma, i les altres dues queden molt més estretes.',tri:'cada cara es deforma d’una manera diferent.',cav:'la cara XZ és un quadrat perfecte, i les altres dues són romboides.',mil:'la cara XY (les dues bases) és un quadrat perfecte girat, i les altres dues són romboides.'}[v.t],
    'La mateixa figura en aquesta terna. Canvia de terna i compara quina cara es veu millor en cada cas.'],
  leg:[['gr','Eixos i projectants'],['hz','Quadre'],['ink','Figura'],['acc','Projecció sobre el quadre']],
  c:[sg('t','Terna',[['iso','Isomètrica'],['din','DIN 5'],['tri','Trimètrica'],['cav','Cavallera'],['mil','Militar']],'iso'),STP('La terna','El cub','La figura'),
    {...sl('an','Angle de Y',15,75,15,45,'°'),sh:v=>v.t==='cav'},{...sg('kk','Coeficient de Y',[[.5,'1/2'],[2/3,'2/3'],[.75,'3/4'],[1,'1']],.5),sh:v=>v.t==='cav'},{...sl('gi','Gir de la projecció horitzontal',15,75,15,45,'°'),sh:v=>v.t==='mil'},
    {...sl('al','Angle de X',8,40,1,18,'°'),sh:v=>v.t==='tri'},{...sl('be','Angle de Y',8,45,1,38,'°'),sh:v=>v.t==='tri'}],
  mk:v=>({T:terT(v),Q:memo('cub3',()=>PCB([BX(0,0,0,3,3,3)])),G:memo('fig3',()=>PCB([BX(0,0,0,3,3,1),BX(0,1.5,1,3,3,2),YPR([[1,2],[3,2],[3,3]],1.5,3)]))}),
  d3(S,m,v){const T=m.T,B=v.st===2?m.G:m.Q,d=T.d,ob=v.t==='cav'?[0,-1,0]:v.t==='mil'?[0,0,1]:d,c=[1.5,1.5,1.5],D=v.t==='cav'?5:v.t==='mil'?4.4:6.4,p0=sub(c,mul(ob,D)),q=p=>add(p,mul(d,-dot(sub(p,p0),ob)/dot(d,ob)));
    const pc=q(c),up=Math.abs(ob[2])>.98?[0,1,0]:[0,0,1],e1=nrm(cross(up,ob)),e2=cross(ob,e1),W=v.t==='mil'||v.t==='cav'?3.6:3.2,P=[[-W,-W],[W,-W],[W,W],[-W,W]].map(([s,t])=>add(pc,add(mul(e1,s),mul(e2,t))));
    pg(S,P,A(C.hz,.08),A(C.hz,.6),1.2,1);tx(S,P[3],'Quadre',C.hz,[6,12]);B.F.forEach(f=>{if(dot(f.n,d)>1e-6)pg(S,f.p.map(q),mix(mix(C.panel,C.hz,.08),C.acc,.15),null,1,1)});visE(B,'t'+T.ky,d).forEach(([a,b,h])=>{if(!h)ln(S,q(a),q(b),C.acc,2,0,1)});
    B.V.forEach(p=>gln(S,p,q(p),.7));const O=[3,3,0];AXD.forEach((u,i)=>{const e=add(O,mul(u,4));ln(S,O,e,C.gr,2.2);tx(S,e,'XYZ'[i],C.gr,[6,-6]);if(v.st===0)ln(S,q(O),q(e),C.gr,2.2,0,1)});if(v.st>0)s3D(S,B);else s3D(S,B,{a:.55})},
  d2(S,m,v){const T=m.T,B=v.st===2?m.G:m.Q,f=AXM(T,m.Q),s=v.st;frm2(S,[-4.5,s?9.6:4.500,-4.2,4.6]);
    if(s===0){trn(S,T,[0,0],2.6,{an:2,d5:2});return}
    axSol(S,B,T,f,{hid:s===1});const O=f([3,3,0]);if(s===1){[T.ex,T.ey,T.ez].forEach((e,i)=>{const a=add2(O,mul2(e,3)),b=add2(O,mul2(nrm2(e),3*Math.hypot(...e)+.9));ln(S,O,a,A(C.gr,.8),1.4,1);ln(S,a,b,C.gr,2.2);tx(S,b,'XYZ'[i],C.gr,[0,-9],'center')})}
    trn(S,T,[6.9,1],1.35,{an:1,d5:1})},
  out:(v,m)=>{const T=m.T,g=t=>fmt(t,Math.abs(t-Math.round(t))<.05?0:1)+'°',L=[['Tipus',T.o?'Ortogonal':'Obliqua'],['Angles XY, YZ, XZ',T.o||v.t==='mil'?[180-T.gx-T.gy,90+T.gy,90+T.gx].map(g).join(' · '):[180-T.gy,90+T.gy,90].map(g).join(' · ')],['Coeficients X, Y, Z',T.k.map(kTx).join(' · ')]];if(T.o&&v.t!=='tri'){const kr=kOrt(T.gx,T.gy);L.push(['Coeficients reals',kr.map(k=>fmt(k,3)).join(' · ')])}return L}}));

