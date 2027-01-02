/* ---------- interaccions entre sòlids ---------- */
function MACX(A0,B,op){const R2=BOOL(A0,B,op),pts=dedup(pierce(A0,B).concat(pierce(B,A0)).map(q=>q.p)),aux=[];
  [[A0,B],[B,A0]].forEach(([X,Y])=>X.E.forEach(e=>{const iv=segIn(e.a,e.b,Y.pl);if(!iv||iv[1]-iv[0]<1e-6)return;const d=sub(e.b,e.a),vt=Math.hypot(d[0],d[1])<1e-9*len(d)+1e-9,n=vt?[0,1,0]:nrm(cross(d,[0,0,1])),s=secPl(Y,n,dot(n,e.a));if(s.length>=2)aux.push({e,s,vt})}));
  const G=new Map(),k=p=>kp(p.map(x=>Math.round(x*1e3)/1e3));R2.I.forEach(s=>{[[s.a,s.b],[s.b,s.a]].forEach(([p,q])=>{const a=k(p);if(!G.has(a))G.set(a,[]);G.get(a).push(k(q))})});const seen=new Set();let loops=0;
  G.forEach((_,a)=>{if(seen.has(a))return;loops++;const st=[a];while(st.length){const x=st.pop();if(seen.has(x))continue;seen.add(x);(G.get(x)||[]).forEach(y=>st.push(y))}});
  return{A:A0,B,R:R2,J:JOIN([A0,B]),pts,aux,loops,bx:box(A0.V.concat(B.V),1.2)}}
function MACM(v){const c=[0,-3],r=v.rot*R,d=[Math.cos(r),-Math.sin(r)];let A0,B;
  if(v.cb==='pq'){B=PIR(NG(4,1.6,[v.dx,-3],45+v.rot),0,[v.dx,-3,4.6]);A0=PRH(NG(3,1,[0,1.7],90),c,[1,-.15],6.4)}
  else if(v.cb==='cc'){A0=PRI(NG(4,1.85,c,45),0,2.6);B=TRS(REG('C','v',2.3,v.rot,v.dx,3),[0,0,.5])}
  else if(v.cb==='oc'){const s=1.95*Math.SQRT2;B=REG('O','v',3,v.rot,v.dx,3);const z=B.V.map(p=>p[2]);A0=PRI(NG(4,1.95,c,45),(Math.min(...z)+Math.max(...z)-s)/2,s)}
  else{A0=PRI(NG(4,1.5,c,45),0,3.6);B=PRH(NG(3,1.15,[0,1.8],90),[v.dx,-3],d,6.4)}
  return MACX(A0,B,v.op)}
/* canvi de pla per a la intersecció: cada punt és on una aresta travessa una cara; es llegeix directament a la vista on aquesta cara és de cantell.
   Cares verticals: la projecció horitzontal. Cares que contenen la direcció de les vistes: la projecció vertical. Les altres: una nova projecció vertical en la direcció d'una recta horitzontal de la cara
   (les cares que comparteixen aquesta direcció hi surten totes de cantell). Cara de piràmide travessada per una aresta horitzontal: recta de la cara per V a la vista on l'aresta és de punta. */
function MACP(m){if(m.cp)return m.cp;const on=(f,p)=>Math.abs(dot(f.n,p)-dot(f.n,f.p[0]))<1e-6,PI=Math.PI,ak=a=>{let k=Math.round(((a%PI)+PI)%PI*1000);return k>=Math.round(PI*1000)?0:k},
   hasV=(f,q)=>f.p.some(x=>len(sub(x,q))<1e-6),apex=Y=>{const n=Y.F.length;return n<4?null:Y.V.find(q=>Y.F.filter(f=>hasV(f,q)).length===n-1)||null},R=[];
  [[m.A,m.B],[m.B,m.A]].forEach(([X,Y])=>{const ap=apex(Y);pierce(X,Y).forEach(({p,e})=>{if(R.some(r=>len(sub(r.p,p))<1e-5))return;const F=Y.F.filter(f=>on(f,p)),d=sub(e.b,e.a);
    if(F.some(f=>Math.abs(f.n[2])<1e-6)){R.push({p,e,H:1});return}if(F.some(f=>Math.abs(f.n[1])<1e-6)){R.push({p,e,V:1});return}
    const c=F.map(f=>({k:ak(Math.atan2(-f.n[0],f.n[1])),f}));const fa=ap&&F.find(f=>hasV(f,ap));if(fa&&Math.abs(d[2])<1e-6*len(d))c.push({k:ak(Math.atan2(d[1],d[0])),f:fa,g:ap});R.push({p,e,c})})});
  const G=[];let left=R.filter(r=>r.c);while(left.length){const cnt=new Map();left.forEach(r=>new Set(r.c.map(c=>c.k)).forEach(k=>cnt.set(k,(cnt.get(k)||0)+1)));let bk=0,bv=-1;cnt.forEach((n,k)=>{if(n>bv){bv=n;bk=k}});G.push(bk);left=left.filter(r=>!r.c.some(c=>c.k===bk))}
  /* si tots els punts ja es llegeixen a la projecció horitzontal o a la vertical, es fa igualment el canvi de pla que deixa de cantell més cares (el prisma horitzontal, de punta) */
  if(!G.length){const cnt=new Map();m.A.F.concat(m.B.F).forEach(f=>{if(Math.abs(f.n[2])<1e-6||Math.abs(f.n[1])<1e-6)return;const k=ak(Math.atan2(-f.n[0],f.n[1]));cnt.set(k,(cnt.get(k)||0)+1)});let bk=null,bv=0;cnt.forEach((n,k)=>{if(n>bv){bv=n;bk=k}});if(bk!=null)G.push(bk)}
  const P=m.A.V.concat(m.B.V),W=G.map((k,i)=>{const a=k/1000;return chg(VH,pk([Math.cos(a),Math.sin(a)]),P,1.6+i*1.1,String(3+i))});
  R.forEach(r=>{if(!r.c)return;const i=G.findIndex(k=>r.c.some(c=>c.k===k)),c=r.c.filter(c=>c.k===G[i]).sort((x,y)=>(x.g?1:0)-(y.g?1:0))[0];r.w=i;r.f=c.f;if(c.g){r.g=c.g;const t=c.g[2]/(c.g[2]-r.p[2]);r.G=add(c.g,mul(sub(r.p,c.g),t))}});
  return m.cp={R,W}}
/* ph: pas on comença cada fase [canvi de pla, punts, línia d'intersecció, resultat] */
function MAC3(S,m,v,ph){const s=v.st,[sC,sP,sL,sR]=ph;if(s>=sR)sol3(S,m.R,{pr:!!v.pr});else{sol3(S,m.A,{pr:!!v.pr,a:.9});sol3(S,m.B,{pr:!!v.pr,a:.9})}
  /* els punts es llegeixen als nous plans: cada un es porta des de la seva projecció fins a l'espai */
  if(s>=sC&&s<sL){const cp=MACP(m),Fs=cp.W.map(W=>auxPl3(S,W,m.A.V.concat(m.B.V),{pr:false,t:'vista '+W.id,E:bE(m.A).concat(bE(m.B))}));if(s>=sP)cp.R.forEach(r=>{const q=r.w!=null?Fs[r.w](r.p):r.V?fV(r.p):fH(r.p);pt(S,q,C.acc,'',3);gln(S,q,r.p,.9)})}
  if(s>=sP)m.pts.forEach(p=>pt(S,p,C.acc,'',2.8));if(s>=sL)m.R.I.forEach(q=>{ln(S,q.a,q.b,C.acc,2.8);if(v.pr)[fH,fV].forEach(f=>ln(S,f(q.a),f(q.b),C.acc,2,0,1))})}
function MAC2(S,m,v,num,ph){const s=v.st,[sC,sP,sL,sR]=ph,cp=MACP(m),Vs=m.A.V.concat(m.B.V);if(s>=sR)sol2(S,m.R);else sol2(S,m.J,{a:.85});
  if(s>=sC)cp.W.forEach(W=>{const al=s===sC?1:.55,Q=Vs.map(p=>VP(W,p));refL(S,W.k,W.lv,Q,'PH');solV(S,m.J,W,{a:al,w:1.5});if(s===sC)Vs.forEach(p=>gln(S,pH(p),VP(W,p),.22));
    const t=prp(W.k),sc2=Q.map(q=>q[0]*t[0]+q[1]*t[1]),j=sc2.indexOf(Math.min(...sc2));tx(S,Q[j],'vista '+W.id,C.mute,[8,16])});
  if(s>=sP){const fin=s>=sL,c=C.acc,ca=fin?.35:.75;cp.R.forEach((r,i)=>{const t=num&&s===sP?String(i+1):'',p=r.p;
    if(r.w!=null){const W=cp.W[r.w],p3=VP(W,p);if(r.G&&!fin){const g3=VP(W,r.G);ln(S,VP(W,r.g),g3,A(C.gr,.9),1.3,1);ln(S,pH(r.g),pH(r.G),A(C.gr,.9),1.3,1);gln(S,g3,pH(r.G),.6);gpt(S,pH(r.G),1,'',2);gpt(S,g3,1,'',2)}
      pt(S,p3,c,t,2.8);gln(S,p3,pH(p),ca)}
    gln(S,pH(p),pV(p),ca);pt(S,pH(p),c,t,2.8);pt(S,pV(p),c,t,2.8)})}
  if(s>=sL){const F=s>=sR?m.R.F:m.J.F;m.R.I.forEach(q=>{line2(S,q.a,q.b,F,'H',C.acc,2.6);line2(S,q.a,q.b,F,'V',C.acc,2.6)})}}

