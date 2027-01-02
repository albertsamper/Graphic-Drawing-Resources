/* ---------- intersecció entre dos sòlids: macla, buidat i sòlid comú ----------
   A en blau i B en verd. Els vèrtexs de la línia es busquen en dues passades (arestes de B, arestes d'A), es numeren seguint la línia i s'uneixen */
const ISC=['rgb(84,134,214)','rgb(62,160,134)'],ISN=['rgb(28,74,150)','rgb(16,98,78)'];
const isT=(s,f)=>{TNT=ISC[s];f();TNT=null};
const ISSM=v=>memo('iss|'+[v.cb,v.cb==='pp'?v.n1+'-'+v.n2:'',v.dx,v.rot].join('|'),()=>{let m;
  if(v.cb==='pp'){const A0=PRI(NG(+v.n1,1.55,[0,-3.2],{3:100,4:70,5:90,6:80}[v.n1]),0,4),a=v.rot*R,d=[Math.cos(a),-Math.sin(a)],w=[Math.sin(a),Math.cos(a)];m=MACX(A0,PRH(NG(+v.n2,1,[0,1.9],90),[w[0]*v.dx,-3.2+w[1]*v.dx],d,6.6),'u')}
  else m=MACM({...v,op:'u'});
  m.A.F.forEach(f=>f.s=0);m.B.F.forEach(f=>f.s=1);m.R=BOOL(m.A,m.B,'u');m.Rd=BOOL(m.A,m.B,'d');m.Rb=BOOL(m.B,m.A,'d');m.Rc=BOOL(m.A,m.B,'c');
  /* ordre dels punts: el de la línia d'intersecció */
  const eq=(p,q)=>len(sub(p,q))<1e-4,L=[],Q=MACP(m).R;m.R.I.forEach(s=>{if(!eq(s.a,s.b)&&!L.some(t=>(eq(t.a,s.a)&&eq(t.b,s.b))||(eq(t.a,s.b)&&eq(t.b,s.a))))L.push({a:s.a,b:s.b})});
  const lp=[];while(L.length){const s=L.shift(),o=[s];let c=s.b;for(;;){const i=L.findIndex(t=>eq(t.a,c)||eq(t.b,c));if(i<0)break;const t=L.splice(i,1)[0],q=eq(t.a,c)?t:{a:t.b,b:t.a};o.push(q);c=q.b;if(eq(c,o[0].a))break}lp.push(o)}
  const mx=o=>o.reduce((s,t)=>s+t.a[0],0)/o.length;lp.sort((a,b)=>mx(a)-mx(b));let n=0;
  m.lp=lp.map(o=>{const N=[];o.forEach(t=>{const r=Q.find(r=>eq(r.p,t.a));if(r){if(!r.n)r.n=++n;N.push(r.n)}});return N.length?N.concat(N[0]).join('-'):''}).filter(x=>x);Q.forEach(r=>{if(!r.n)r.n=++n});m.sg=lp.flat();
  const on=(f,p)=>Math.abs(dot(f.n,p)-dot(f.n,f.p[0]))<1e-5;
  Q.forEach(r=>{r.o=m.A.E.includes(r.e)?0:1;const Y=r.o?m.A:m.B;r.fc=r.w!=null?r.f:Y.F.find(f=>on(f,r.p)&&Math.abs(f.n[r.H?2:1])<1e-6)||Y.F.find(f=>on(f,r.p))});
  m.sg.forEach(s=>{const c=lerp(s.a,s.b,.5);s.f=[m.A,m.B].map(X=>X.F.find(f=>on(f,s.a)&&on(f,s.b)&&on(f,c)))});
  m.q=[0,1].map(o=>Q.filter(r=>r.o===o).sort((a,b)=>a.n-b.n));m.nV=Q.length;return m});
/* punts que ja s'han trobat i punt actual (només mentre es busca) */
function ISK(m,v){const g=v.st===2?m.q[1]:v.st===3?m.q[0]:[],k=Math.ceil(KK(v,v.st)*g.length-1e-9),now=g.slice(0,k),old=v.st===3?m.q[1]:v.st>3?m.q[1].concat(m.q[0]):[];return{now,old,cur:k>0?now[k-1]:null,all:old.concat(now)}}
/* amb molts punts només es numeren els que s'estan treballant */
const isN=(m,v,K)=>{if(m.nV<=12)return()=>true;if(v.st<4)return r=>v.k<100&&r===K.cur;const n=m.sg.length,g=KK(v,4)*n;if(g>=n)return()=>false;const s=m.sg[Math.floor(g)],eq=(p,q)=>len(sub(p,q))<1e-4;return r=>eq(r.p,s.a)||eq(r.p,s.b)};
const isR=(m,r)=>r.w!=null?'vista '+MACP(m).W[r.w].id:r.H?'projecció horitzontal':'projecció vertical';
/* sòlids a l'espai, amb la visibilitat de tot el conjunt */
function ISD(S,L){const cd=camD(),F=L.flatMap(q=>q.F.map(f=>({n:f.n,s:f.s,a:q.a,p:q.t?f.p.map(p=>add(p,q.t)):f.p}))),oc=mkOcc(F.filter(f=>f.a>.5),cd);
  F.forEach(f=>isT(f.s,()=>{const c=tone(f.n);pg(S,f.p,f.a<1?A(c,f.a):c,null)}));
  L.forEach(q=>q.E.forEach(e=>{const a=q.t?add(e.a,q.t):e.a,b=q.t?add(e.b,q.t):e.b;runs(oc,a,b,24).forEach(([t0,t1,h])=>{const p=lerp(a,b,t0),r=lerp(a,b,t1);ln(S,p,r,A(C.ink,q.a<=.5?.35:h?.3:1),h?1:1.7,h?1:0)})}));return oc}
const isL=(m,pj)=>[[m.A,m.B,0],[m.B,m.A,1]].map(([X,Y,s])=>{const c=cen(Y.V),q=X.V.reduce((a,b)=>{const d=p=>{const x=pj(p),y=pj(c);return Math.hypot(x[0]-y[0],x[1]-y[1])};return d(b)>d(a)+1e-6?b:a}),x=pj(q),y=pj(c),u=nrm2([x[0]-y[0],x[1]-y[1]]);return{p:x,u,t:'AB'[s],c:ISN[s]}});
function ISS3(S,m,v){const s=v.st,pr=!!v.pr,P=m.A.V.concat(m.B.V),zx=L=>Math.max(...L.map(p=>p[2])),zn=L=>Math.min(...L.map(p=>p[2])),x=s===5?v.x/100:0;let E=m.J.E,oc=null;
  if(s<5)ISD(S,[{F:m.R.F,E:m.J.E,a:s>=2?.78:.96}]);
  else if(v.op==='c'){const t=[0,0,x*(zx(P)-zn(m.Rc.F.flatMap(f=>f.p))+.6)];oc=ISD(S,[{...m.Rc,a:1,t},{...m.A,a:.16},{...m.B,a:.16}]);E=m.Rc.E}
  else{const t=[0,0,x*(zx(m.A.V)-zn(m.B.V)+.6)];if(v.op==='u'){oc=ISD(S,x?[{...m.Rd,a:1},{...m.Rb,a:1,t}]:[{...m.R,a:1}]);E=m.R.E}else{oc=ISD(S,x?[{...m.Rd,a:1},{...m.B,a:.5,t}]:[{...m.Rd,a:1}]);E=m.Rd.E}}
  if(pr)[fH,fV].forEach(f=>E.forEach(e=>ln(S,f(e.a),f(e.b),A(C.ink,.4),1,0,1)));
  if(!s){const t=[[m.A,0],[m.B,1]];t.forEach(([X,i])=>{const h=zx(X.V),T=X.V.filter(p=>p[2]>h-1e-6),q=i?T.reduce((a,b)=>b[0]<a[0]?b:a):cen(T);tx(S,q,'AB'[i],ISN[i],[i?-14:0,i?-8:-10],'center')})}
  if(v.cb==='pq'&&s>=1&&s<5)tx(S,m.B.V.reduce((p,q)=>q[2]>p[2]?q:p),'V',ISN[1],[0,-10],'center');
  if(s>=1&&s<4){const cp=MACP(m),Fs=cp.W.map(W=>auxPl3(S,W,P,{pr:false,t:'vista '+W.id,E:bE(m.A).concat(bE(m.B))}));
    if(s>=2){const K=ISK(m,v);K.now.forEach(r=>{const q=r.w!=null?Fs[r.w](r.p):r.V?fV(r.p):fH(r.p);pt(S,q,C.acc,'',r===K.cur?4:2.6);gln(S,q,r.p,r===K.cur?1:.45)});
      if(K.cur&&v.k<100){const r=K.cur;pg(S,r.fc.p,A(C.acc,.28),C.acc,1.8,2);ln(S,r.e.a,r.e.b,ISN[r.o],4)}const nm=isN(m,v,K);K.all.forEach(r=>pt(S,r.p,C.acc,nm(r)?String(r.n):'',r===K.cur?4.6:3))}}
  if(s===4){const n=m.sg.length,g=KK(v,4)*n,i=Math.min(n-1,Math.floor(g));m.sg.forEach((q,j)=>{if(j>=g)return;const b=lerp(q.a,q.b,Math.min(1,g-j));ln(S,q.a,b,C.acc,3.2);if(pr)[fH,fV].forEach(f=>ln(S,f(q.a),f(b),C.acc,2,0,1))});if(g<n)m.sg[i].f.forEach((f,j)=>f&&pg(S,f.p,A(ISC[j],.4),ISN[j],1.6,2));const nm=isN(m,v,null);ISK(m,v).all.forEach(r=>pt(S,r.p,C.acc,nm(r)?String(r.n):'',3))}
  if(s===5){const t=v.op==='c'?[0,0,x*(zx(P)-zn(m.Rc.F.flatMap(f=>f.p))+.6)]:[0,0,0];m.sg.forEach(q=>{const a=add(q.a,t),b=add(q.b,t);runs(oc,a,b,24).forEach(([t0,t1,h])=>ln(S,lerp(a,b,t0),lerp(a,b,t1),h?A(C.acc,.55):C.acc,h?1.3:2.8,h?1:0));if(pr)[fH,fV].forEach(f=>ln(S,f(q.a),f(q.b),C.acc,2,0,1))})}}
function ISS2(S,m,v){const s=v.st,cp=MACP(m),P=m.A.V.concat(m.B.V),xy=f=>p=>f(p).slice(0,2),H=xy(pH),V=xy(pV),RR=s===5?{u:m.R,d:m.Rd,c:m.Rc}[v.op]:null;
  if(s<5)[m.A,m.B].forEach((X,i)=>isT(i,()=>sol2(S,X,{a:s>=2?.55:.7})));
  else{[['H',DH,pH],['V',DV,pV]].forEach(([k,d,pj])=>{RR.F.forEach(f=>{if(dot(f.n,d)>1e-6)isT(f.s,()=>pg(S,f.p.map(pj),FC(f.n),null))});(v.op==='u'?[]:v.op==='d'?[m.B]:[m.A,m.B]).forEach(X=>X.E.forEach(e=>ln(S,pj(e.a),pj(e.b),A(C.ink,.22),1)))});sol2(S,RR,{fill:false})}
  if(!s)[H,V].forEach((f,j)=>isL(m,f).forEach(q=>tx(S,q.p,q.t+'₁₂'[j],q.c,[q.u[0]*13,4-q.u[1]*13],'center')));
  if(s>=1)cp.W.forEach(W=>{const al=s===1?.8:s<4?.6:.35,Q=P.map(p=>VP(W,p));refL(S,W.k,W.lv,Q,'PH');[m.A,m.B].forEach((X,i)=>isT(i,()=>solV(S,X,W,{a:al,w:1.5})));if(s===1)P.forEach(p=>gln(S,pH(p),VP(W,p),.28));
    const t=prp(W.k),c=Q.map(q=>q[0]*t[0]+q[1]*t[1]),j=c.indexOf(Math.min(...c));tx(S,Q[j],'vista '+W.id,C.mute,[8,18]);if(s===1)isL(m,xy(p=>VP(W,p))).forEach(q=>tx(S,q.p,q.t+'₃₄'[+W.id-3||0],q.c,[q.u[0]*14,4-q.u[1]*14],'center'))});
  if(v.cb==='pq'&&s>=1&&s<5){const a=m.B.V.reduce((p,q)=>q[2]>p[2]?q:p);[[H,'V₁',[10,-8]],[V,'V₂',[0,-10]]].concat(cp.W.map(W=>[xy(p=>VP(W,p)),'V₃',[12,8]])).forEach(([f,t,o])=>{pt(S,f(a),ISN[1],'',2.4);tx(S,f(a),t,ISN[1],o)})}
  if(s>=2&&s<5){const K=ISK(m,v),nm=isN(m,v,K);
    if(K.cur&&v.k<100&&s<4){const r=K.cur,W=r.w!=null?cp.W[r.w]:null,vw=[[H,!!r.H],[V,!!r.V]].concat(W?[[xy(p=>VP(W,p)),true]]:[]);
      vw.forEach(([f,rd])=>{ln(S,f(r.e.a),f(r.e.b),ISN[r.o],3.4);const Q=r.fc.p.map(f);if(rd&&!r.g){let a=0,b=0,dm=-1;Q.forEach((p,i)=>Q.forEach((q,j)=>{const d=d2(p,q);if(d>dm){dm=d;a=i;b=j}}));ln(S,Q[a],Q[b],C.acc,3.4)}else pg(S,Q,A(C.acc,.16),A(C.acc,.7),1.4,2)})}
    if(s<4)K.now.forEach(r=>{const on=r===K.cur,al=on?1:.35,p=r.p;if(r.w!=null){const W=cp.W[r.w],q=VP(W,p);if(r.G){const g=VP(W,r.G);ln(S,VP(W,r.g),g,A(C.gr,on?1:.35),1.3,1);ln(S,pH(r.g),pH(r.G),A(C.gr,on?1:.35),1.3,1);gln(S,g,pH(r.G),al*.7)}gln(S,q,pH(p),al)}gln(S,pH(p),pV(p),al)});
    const vs=[[H,'₁',K.all],[V,'₂',K.all]].concat(cp.W.map((W,i)=>[xy(p=>VP(W,p)),'₃₄'[i]||'₃',s<4?K.all.filter(r=>r.w===i):[]]));
    vs.forEach(([f,x,L])=>{if(!L.length)return;const G=[];L.forEach(r=>{const q=f(r.p),g=G.find(g=>d2(g.q,q)<.07);if(g)g.r.push(r);else G.push({q,r:[r]})});const c=mul2(m.R.I.map(t=>f(t.a)).reduce((a,b)=>add2(a,b),[0,0]),1/m.R.I.length);
      G.forEach(g=>{const on=g.r.includes(K.cur)&&v.k<100,u=nrm2(sub2(g.q,c));pt(S,g.q,C.acc,'',on?4.4:2.8);const gn=g.r.filter(nm);if(gn.length)tx(S,g.q,gn.map(r=>r.n+x).join('≡'),C.acc,[u[0]*13,4-u[1]*13],u[0]<-.5?'right':u[0]>.5?'left':'center')})})}
  if(s>=4){const n=m.sg.length,g=s>4?n:KK(v,4)*n,F=s>4?RR.F:m.J.F;m.sg.forEach((q,j)=>{if(j>=g)return;const b=lerp(q.a,q.b,Math.min(1,g-j));if(s>4)['H','V'].forEach(k=>line2(S,q.a,b,F,k,C.acc,2.8));else[pH,pV].forEach(f=>ln(S,f(q.a),f(b),C.acc,2.6))})}}
const isG=(v,s)=>s===4||(s===2||s===3)&&ISSM(v).q[3-s].length>0;/* hi ha alguna cosa per construir en aquest pas */
const L_ISS=L2({id:'iss',bk:2,t:'Intersecció entre sòlids: macla, buidat i sòlid comú',l1:'Model a l’espai',l2:'Dièdric directe',cam:[-.6,.38],
 cap:'Quan dos sòlids es penetren, les seves superfícies s’intersequen en una o més línies poligonals tancades. Els vèrtexs d’aquestes línies són els punts on les arestes d’un sòlid travessen les cares de l’altre. Es busquen en dues passades: primer les arestes de B i després les d’A. Amb la línia dibuixada es poden obtenir tres sòlids: la macla, el buidat i el sòlid comú.',
 steps:v=>ISTX(v),leg:[['hz','Sòlid A'],['gr','Sòlid B; línies de referència'],['acc','Punts i línia d’intersecció'],['ink','Arestes vistes (contínues) i ocultes (discontínues)']],
 c:[STP('Enunciat','Canvi de pla','Arestes de B','Arestes d’A','Línia d’intersecció','Resultat'),{...sl('k','Construcció, punt a punt',0,100,1,100,'%'),sh:v=>isG(v,v.st)},{...sg('op','Operació',[['u','Macla'],['d','Buidat (A − B)'],['c','Sòlid comú']],'u'),sh:v=>v.st===5},{...sl('x','Separa les peces',0,100,2,0,'%'),sh:v=>v.st===5},
  sg('cb','Sòlids',[['pp','Dos prismes'],['pq','Prisma i piràmide'],['cc','Dos cubs'],['oc','Cub i octaedre']],'pp'),{...sg('n1','Prisma vertical A',[[3,'Triangular'],[4,'Quadrat'],[5,'Pentagonal'],[6,'Hexagonal']],4),sh:v=>v.cb==='pp'},{...sg('n2','Prisma horitzontal B',[[3,'Triangular'],[4,'Quadrat']],3),sh:v=>v.cb==='pp'},
  sl('dx','Desplaçament de B',-1.5,1.5,.25,0,'m'),sl('rot','Gir de B en projecció horitzontal',0,45,5,20,'°'),PRP],
 anim:'k',du:7000,pl:v=>v.st===5||isG(v,v.st),au:v=>[['k',[2,3,4].filter(s=>isG(v,s))],['x',[5],0]],
 mk:ISSM,d3:ISS3,d2:ISS2,
 out:(v,m)=>{const o=[['Vèrtexs de la línia d’intersecció',String(m.nV)]],K=ISK(m,v);if(v.st<4)o.push(['De les arestes de B',String(m.q[1].length)],['De les arestes d’A',String(m.q[0].length)]);if((v.st===2||v.st===3)&&K.cur)o.push(['El punt '+K.cur.n+' es llegeix a la',isR(m,K.cur)]);
   if(v.st>=4)o.push(['Tipus',m.lp.length>1?'Penetració ('+m.lp.length+' línies)':'Mossegada (1 línia)']);if(v.st>=4&&m.nV<=12)o.push(['Ordre dels punts',m.lp.join(' · ')]);return o}});
function ISTX(v){const m=ISSM(v),W=MACP(m).W,wh=g=>{const u=[];g.forEach(r=>{const t=r.w!=null?'vista '+W[r.w].id:r.H?'projecció horitzontal':'projecció vertical';if(!u.includes(t))u.push(t)});return u.sort().join(', ')};
  const pas=(o,t0,t1,t2)=>{const g=m.q[o];if(!g.length)return t2;return t0+' ('+wh(g)+'). '+t1+(g.some(r=>r.g)?' Si l’aresta talla una cara inclinada de la piràmide, traça a la vista 3 la recta que va del vèrtex V fins a la base passant pel punt, i porta-la a la projecció horitzontal: on interseca l’aresta hi ha el punt.':'')};
  return[{pp:'El prisma vertical A i el prisma horitzontal B es penetren.',pq:'El prisma horitzontal A i la piràmide B es penetren.',cc:'El cub A recolza sobre una cara i el cub B té una diagonal vertical. Tots dos es penetren.',oc:'El cub A i l’octaedre B es penetren. L’octaedre té un eix vertical.'}[v.cb]+' Cal dibuixar la línia on s’intersequen les seves cares.',
   MACTX({...v,op:'u'},0)[1],
   pas(1,'Arestes de B: segueix cada aresta de B fins a la cara d’A que travessa. El punt es llegeix on aquesta cara es veu de cantell','Porta’l amb la línia de referència a les altres vistes, sempre sobre la mateixa aresta.','Arestes de B: en aquesta posició, cap aresta de B travessa les cares d’A.'),
   pas(0,'Arestes d’A: ara fes el mateix amb les arestes d’A que travessen B. El punt es llegeix on la cara de B es veu de cantell','Porta’l amb la línia de referència a les altres vistes, sempre sobre la mateixa aresta.','Arestes d’A: en aquesta posició, cap aresta d’A travessa les cares de B.'),
   'Línia d’intersecció: uneix dos punts quan són a la mateixa cara d’A i a la mateixa cara de B. Els punts estan numerats en l’ordre en què s’uneixen. '+(m.lp.length>2?'Surten '+m.lp.length+' línies tancades, una per a cada lloc on un sòlid surt de l’altre: és una penetració.':m.lp.length>1?'Surten dues línies tancades, perquè un sòlid travessa l’altre del tot: és una penetració.':'Surt una sola línia tancada, perquè cap dels dos sòlids travessa l’altre del tot: és una mossegada.'),
   'Resultat: un tram de la línia es veu si es veuen les dues cares que s’hi tallen. '+{u:'La macla és la unió dels dos sòlids: esborra les arestes que queden dins de l’altre.',d:'El buidat és el sòlid A sense la part que ocupa B: queden les cares d’A i, a dins, la petjada de B.',c:'El sòlid comú és la part que comparteixen: només queden els trossos d’aresta que són dins de l’altre sòlid.'}[v.op]+' Mou el control «Separa les peces» per veure-ho al model.']}
