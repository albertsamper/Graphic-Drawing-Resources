/* ---------- sistema dièdric directe ----------
   Cada vista és una projecció ortogonal: full = A·p + o, i n és la direcció cap a l'observador.
   No es dibuixa la LT: les vistes es lliguen amb línies de referència i les distàncies es mesuren des d'un pla de referència. */
const VH={id:'1',A:[[1,0,0],[0,1,0]],o:[0,0],n:[0,0,1]},VV={id:'2',A:[[1,0,0],[0,0,1]],o:[0,0],n:[0,-1,0]};
const VP=(V,p)=>[dot(V.A[0],p)+V.o[0],dot(V.A[1],p)+V.o[1],dot(V.n,p)];
const SB=s=>String(s).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);
const vcol=V=>V.id==='1'?C.hz:V.id==='2'?C.vt:C.ink;
const vkey=V=>'w'+V.n.map(x=>x.toFixed(4)).join(',');
const pk=(k,pr=[.3,-1])=>{k=nrm2(k);return k[0]*pr[0]+k[1]*pr[1]>=0?k:[-k[0],-k[1]]};
const prp=k=>[-k[1],k[0]];
/* canvi de pla: la nova projecció vertical es col·loca al costat k (al full) de la vista V. El pla de referència passa pel punt de P més llunyà de l'observador de V */
function chg(V,k,P,g=1.2,id='3'){k=nrm2(k);const w=add(mul(V.A[0],k[0]),mul(V.A[1],k[1])),A0=[0,1].map(i=>add(sub(V.A[i],mul(w,k[i])),mul(V.n,k[i])));
  const c=Math.max(...P.map(p=>{const q=VP(V,p);return q[0]*k[0]+q[1]*k[1]})),r0=Math.min(...P.map(p=>dot(p,V.n))),ok=V.o[0]*k[0]+V.o[1]*k[1],s=c+g-r0;
  return{id,A:A0,o:[V.o[0]-k[0]*ok+k[0]*s,V.o[1]-k[1]*ok+k[1]*s],n:mul(w,-1),par:V,k,lv:c+g,r0}}
/* recta de referència (traç i punt) perpendicular a k, al nivell lv, que cobreix els punts Q del full */
function refL(S,k,lv,Q,lab){const t=prp(k),s=Q.map(q=>q[0]*t[0]+q[1]*t[1]),a=Math.min(...s)-.6,b=Math.max(...s)+.6,P=u=>[k[0]*lv+t[0]*u,k[1]*lv+t[1]*u];ln(S,P(a),P(b),A(C.mute,.95),1.1,'dd');if(lab)tx(S,P(b),lab,C.mute,[6,0])}
/* trasllat de distàncies d'un canvi de pla: referències de V a W, pla de referència a M (la vista on es mesura) i a W, i les distàncies iguals en verd */
function xfer(S,W,M,P,o={}){const V=W.par,k=W.k,al=o.al==null?1:o.al,nv=V.n,m=nrm2([dot(M.A[0],nv),dot(M.A[1],nv)]);
  const fM=P.map(p=>VP(M,sub(p,mul(nv,dot(p,nv)-W.r0)))),fW=P.map(p=>{const q=VP(W,p),d=dot(p,nv)-W.r0;return[q[0]-k[0]*d,q[1]-k[1]*d]});
  if(o.ref!==false)P.forEach(p=>gln(S,VP(V,p),VP(W,p),.75*al));
  if(o.pl!==false){refL(S,m,fM[0][0]*m[0]+fM[0][1]*m[1],fM.concat(P.map(p=>VP(M,p))),o.lm);refL(S,k,W.lv,fW.concat(P.map(p=>VP(W,p))),o.lw)}
  if(o.ms!==false)P.forEach((p,i)=>{if(Math.abs(dot(p,nv)-W.r0)<1e-6)return;ln(S,fM[i],VP(M,p),A(C.gr,.5*al),3);ln(S,fW[i],VP(W,p),A(C.gr,.5*al),3);
    /* nom de l'altura (Hb) o de la distància (Db), el mateix a les dues vistes: així es relaciona la mida traslladada */
    const nm=o.nm&&o.nm[i];if(nm&&Math.abs(dot(p,nv)-W.r0)>.22){const t=(Math.abs(nv[2])>.5?'H':'D')+nm.toLowerCase(),q=VP(W,p),w=prp(k),sg=(i%2?-1:1);tx(S,mul2(add2(fM[i],VP(M,p)),.5),t,C.gr,[7*(Math.abs(m[1])>.5?1:0),Math.abs(m[0])>.5?-10:0],Math.abs(m[1])>.5?'left':'center');tx(S,mul2(add2(fW[i],q),.5),t,C.gr,[w[0]*13*sg,-w[1]*13*sg],'center')}})}
/* sòlid en una vista qualsevol, amb la visibilitat */
function solV(S,B,V,o={}){const al=o.a==null?1:o.a,pj=p=>VP(V,p);if(o.fill!==false)B.F.forEach(f=>{if(dot(f.n,V.n)>1e-6)pg(S,f.p.map(pj),A(FC(f.n),al),null)});const R=visE(B,vkey(V),V.n);
  if(o.hid!==false)R.forEach(([p,q,h])=>{if(h)ln(S,pj(p),pj(q),A(C.ink,.55*al),1.05,1)});R.forEach(([p,q,h])=>{if(!h)ln(S,pj(p),pj(q),A(C.ink,al),o.w||1.8)})}
function lineV(S,a,b,F,V,c,w=1.9){const oc=mkOcc(F,V.n);runs(oc,a,b,40).forEach(([t0,t1,h])=>ln(S,VP(V,lerp(a,b,t0)),VP(V,lerp(a,b,t1)),h?A(c,.65):c,h?1.1:w,h?1:0))}
const nT=T=>nrm(cross(sub(T[1],T[0]),sub(T[2],T[0])));
const triF=T=>[{p:T,n:nT(T)}];
/* triangle en una vista: ompliment suau i costats (amb visibilitat si es dona F) */
function triV(S,T,V,o={}){const c=o.c||vcol(V);pg(S,T.map(p=>VP(V,p)),A(c,o.fa==null?.1:o.fa),null);T.forEach((p,i)=>{const q=T[(i+1)%T.length];if(o.F)lineV(S,p,q,o.F,V,c,o.w||1.9);else ln(S,VP(V,p),VP(V,q),c,o.w||1.9)});
  if(o.lab)T.forEach((p,i)=>pt(S,VP(V,p),o.pc||C.ink,o.lab[i]?o.lab[i]+SB(V.id):'',3))}
/* punt amb la projecció horitzontal, la vertical i la referència */
function lab12(S,p,n,c=C.ink,r=3.2,ref=1){if(ref)gln(S,VP(VH,p),VP(VV,p),.7);pt(S,VP(VH,p),c,n?n+'₁':'',r);pt(S,VP(VV,p),c,n?n+'₂':'',r)}
const segV=(S,V,a,b,c,w=1.9,d)=>ln(S,VP(V,a),VP(V,b),c,w,d);
const midV=(V,a,b)=>VP(V,lerp(a,b,.5));
/* recta horitzontal (ax = 2) o frontal (ax = 1) del pla del triangle, pel vèrtex del mig */
function hfT(T,ax){const s=T.map(p=>p[ax]),o=[0,1,2].sort((i,j)=>s[i]-s[j]),a=T[o[0]],b=T[o[2]],v=T[o[1]];if(Math.abs(b[ax]-a[ax])<1e-9)return null;const t=(v[ax]-a[ax])/(b[ax]-a[ax]);return{P:v,Q:lerp(a,b,t),i:o[1],e:[o[0],o[2]]}}
/* construcció de la recta: a la vista on és paral·lela a la referència es dibuixa primer, i l'altre extrem es porta a l'altra vista */
function hfC(S,h,ax,nm,al=1,c){if(!h)return;const Va=ax===2?VV:VH,Vb=ax===2?VH:VV,cc=c||A(C.gr,al),a=lerp(h.P,h.Q,-.2),b=lerp(h.P,h.Q,1.25);
  [Va,Vb].forEach(V=>{ln(S,VP(V,a),VP(V,b),cc,1.8);tx(S,VP(V,b),nm+SB(V.id),cc,[4,-9])});gln(S,VP(Va,h.Q),VP(Vb,h.Q),al);gpt(S,VP(Va,h.Q),al,'',2.4);gpt(S,VP(Vb,h.Q),al,'',2.4)}
/* punt on la recta ab talla el pla del triangle T */
function ptPl(T,a,b){const n=nT(T),d=sub(b,a),dn=dot(n,d);if(Math.abs(dn)<1e-12)return null;return add(a,mul(d,dot(n,sub(T[0],a))/dn))}
/* pla auxiliar projectant que conté la recta ab (es veu com la recta a la vista V): talla dos costats de T en 1 i 2; la recta 1-2 a l'altra vista M dona el punt */
function projPl(S,T,a,b,V,M,al=1,nm=['1','2']){const nb=nrm(cross(sub(b,a),V.n)),db=dot(nb,a),X=[];
  for(let i=0;i<T.length;i++){const p=T[i],q=T[(i+1)%T.length],u=dot(nb,p)-db,w=dot(nb,q)-db;if(Math.abs(u-w)<1e-12)continue;const t=u/(u-w);X.push({t,p:lerp(p,q,t),e:[p,q],in:t>-1e-9&&t<1+1e-9})}
  X.sort((x,y)=>(y.in-x.in)||(Math.abs(x.t-.5)-Math.abs(y.t-.5)));const P2=X.slice(0,2);const I=ptPl(T,a,b);if(P2.length<2||!I)return{I};
  P2.forEach((x,i)=>{if(!x.in){const e=x.t<0?x.e[0]:x.e[1];[V,M].forEach(Z=>gln(S,VP(Z,e),VP(Z,x.p),al*.8,1))}gpt(S,VP(V,x.p),al,nm[i]+SB(V.id),2.4);gln(S,VP(V,x.p),VP(M,x.p),al*.8);gpt(S,VP(M,x.p),al,nm[i]+SB(M.id),2.4)});
  const p1=P2[0].p,p2=P2[1].p,d=sub(p2,p1),dd=dot(d,d),tI=dd>1e-12?dot(sub(I,p1),d)/dd:0,t0=Math.min(0,tI)-.15,t1=Math.max(1,tI)+.15;
  ln(S,VP(M,add(p1,mul(d,t0))),VP(M,add(p1,mul(d,t1))),A(C.gr,.95*al),1.5);tx(S,VP(M,add(p1,mul(d,t1))),'i'+SB(M.id),A(C.gr,al),[4,-8]);
  ln(S,VP(V,a),VP(V,b),A(C.gr,.35*al),5);return{I,P:[p1,p2]}}
/* gir de p al voltant de l'eix (o, k) d'angle a: l'arc es veu en la vista on l'eix és de punta */
function arcR(S,V,p,o,k,a,al=1){let q=VP(V,p);const n=Math.max(6,Math.ceil(Math.abs(a)/.08));for(let i=1;i<=n;i++){const r=VP(V,rotAx(p,o,k,a*i/n));ln(S,q,r,A(C.gr,.9*al),1.2,'dot');q=r}}
/* angle de gir al voltant de k que porta el vector n (perpendicular a k) sobre la direcció tg o la contrària: el més petit */
function rotTo(n,k,tg){let best=null;[tg,mul(tg,-1)].forEach(t=>{const a=Math.atan2(dot(cross(n,t),k),dot(n,t));if(best==null||Math.abs(a)<Math.abs(best)-1e-9)best=a});return best}
/* nou pla de projecció a l'espai, darrere dels punts tal com es veuen des de W */
function auxPl3(S,W,P,o={}){const n=W.n,e1=W.A[0],e2=W.A[1],d0=Math.min(...P.map(p=>dot(p,n)))-(o.g||1.2),u=P.map(p=>dot(p,e1)),w=P.map(p=>dot(p,e2)),m=.8,u0=Math.min(...u)-m,u1=Math.max(...u)+m,w0=Math.min(...w)-m,w1=Math.max(...w)+m,X=(a,b)=>add(add(mul(e1,a),mul(e2,b)),mul(n,d0));
  const K=[X(u0,w0),X(u1,w0),X(u1,w1),X(u0,w1)],kt=K.reduce((a,b)=>b[2]>a[2]+1e-9?b:a);pg(S,K,A(C.acc,.08),A(C.acc,.5),1,1);{const z=K.slice().sort((a,b)=>b[2]-a[2]);if(o.tc)tx(S,lerp(z[0],z[1],.5),'nou pla de projecció',C.acc,[0,-12],'center');else tx(S,kt,o.t||'nou pla de projecció',C.acc,[6,14])}
  const F=p=>add(p,mul(n,d0-dot(p,n))),cc=o.c||C.ink;
  /* contingut projectat sobre el nou pla: G polígons [punts,color], E segments [a,b,color,gruix], X punts, L línies de projecció */
  (o.G||[]).forEach(g=>pg(S,g[0].map(F),A(g[1]||cc,.16),A(g[1]||cc,.8),1.4,1));
  (o.E||[]).forEach(s=>ln(S,F(s[0]),F(s[1]),s[2]||A(cc,.62),s[3]||1.2));
  (o.X||[]).forEach(p=>pt(S,F(p),o.xc||cc,'',2.2));
  if(o.nm)P.forEach((p,i)=>{if(o.nm[i])pt(S,F(p),C.acc,o.nm[i]+SB(W.id),2.8)});
  if(o.pr!==false)P.forEach(p=>gln(S,p,F(p),.6));else(o.L||[]).forEach(p=>gln(S,p,F(p),.4));return F}
/* arestes d'un sòlid i costats d'un polígon, per projectar-los */
const bE=B=>B.E.map(e=>[e.a,e.b]),tE=T=>T.map((p,i)=>[p,T[(i+1)%T.length]]);
/* pla donat per una direcció horitzontal (angle th en projecció horitzontal) i el pendent ph */
const PB=(th,ph)=>{const t=th*R,f=ph*R;return{u:[Math.cos(t),-Math.sin(t),0],w:[Math.sin(t)*Math.cos(f),Math.cos(t)*Math.cos(f),Math.sin(f)]}};
const PT=(O,b,L)=>L.map(q=>add(O,add(mul(b.u,q[0]),mul(b.w,q[1]))));
/* variants d'una figura del pla per al generador: 1 simètrica d'esquerra a dreta, 2 de dalt a baix, 3 totes dues */
const TGV=(L,k)=>L.map(([a,b])=>[k&1?-a:a,k&2?-b:b]);
/* dues vistes del full no se superposen si una recta les separa almenys g */
const sepV=(P,Q,g=.35)=>{const H=[P,Q].map(hull2),pr=(Z,n)=>{const s=Z.map(p=>p[0]*n[0]+p[1]*n[1]);return[Math.min(...s),Math.max(...s)]};return H.some(Z=>Z.some((p,i)=>{const q=Z[(i+1)%Z.length],n=nrm2([q[1]-p[1],p[0]-q[0]]),a=pr(H[0],n),b=pr(H[1],n);return Math.max(b[0]-a[1],a[0]-b[1])>g}))};
/* mida d'un segment pq del full, separada per no tapar-lo: millor cap al costat u, però al lloc on tapa menys noms (e: píxels per metre, aproximats) */
function txS(S,p,q,t,c,u){const d=nrm2(sub2(q,p)),n0=prp(d),sg=n0[0]*u[0]+n0[1]*u[1]<0?-1:1,w=t.length*3.6+4,k=w*Math.abs(n0[0])+9*Math.abs(n0[1])+6,m=mul2(add2(p,q),.5),
    X=S.D.map(o=>o.p),xs=X.map(a=>a[0]),ys=X.map(a=>a[1]),e=430/Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),1),px=a=>[(a[0]-m[0])*e,-(a[1]-m[1])*e],
    B=S.D.flatMap(o=>{const a=px(o.p),b=[[a[0]-5,a[0]+5,a[1]-5,a[1]+5]];if(o.t)b.push([a[0]+5,a[0]+12+8*o.t.length,a[1]-19,a[1]-1]);return b}).concat(S.T.map(o=>{const a=px(o.p),f=o.o||[0,0],l=8*o.t.length,x=a[0]+f[0]-(o.al==='right'?l:o.al==='center'?l/2:0),y=a[1]+f[1];return[x,x+l,y-9,y+9]}));
  let r=null;[1,-1].forEach(s=>[0,16,-16,32,-32].forEach(h=>{const o=[n0[0]*k*s*sg+d[0]*h,-(n0[1]*k*s*sg+d[1]*h)],z=B.reduce((a,b)=>a+Math.max(0,Math.min(b[1],o[0]+w)-Math.max(b[0],o[0]-w))*Math.max(0,Math.min(b[3],o[1]+9)-Math.max(b[2],o[1]-9)),0)+Math.abs(h)*.5+(s<0?12:0);if(!r||z<r.z)r={z,o}}));tx(S,m,t,c,r.o,'center')}
/* gir que deixa horitzontal el pla del triangle al voltant de la recta horitzontal h */
const flatA=(T,h)=>rotTo(nT(T),nrm(sub(h.Q,h.P)),[0,0,1]);
/* el mateix gir pel costat contrari: la figura abatuda queda a l'altra banda de l'eix i no se superposa a la projecció horitzontal */
const flatO=(T,h)=>{const a=flatA(T,h);return a>0?a-Math.PI:a+Math.PI};
const ra=(p,h,a)=>rotAx(p,h.P,nrm(sub(h.Q,h.P)),a);
/* angle (en graus) amb un arc al full */
function angM(S,c,a0,a1,r,lab,col){let d=a1-a0;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;arc2(S,c,r,a0,a0+d,col||C.acc,1.4,0);const m=a0+d/2;tx(S,[c[0]+(r+.35)*Math.cos(m),c[1]+(r+.35)*Math.sin(m)],lab,col||C.acc,[0,0],'center')}
const a2=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]);
/* marca d'angle recte al full */
function rtM(S,c,u,w,s=.22,col){u=nrm2(u);w=nrm2(w);const p=add2(c,mul2(u,s)),q=add2(p,mul2(w,s)),r=add2(c,mul2(w,s));ln(S,p,q,col||C.acc,1.2);ln(S,q,r,col||C.acc,1.2)}

/* recta del pla de cantell a la vista W: extrems de T */
function cantE(W,T){const P=T.map(p=>VP(W,p)),t=prp(W.k),s=P.map(p=>p[0]*t[0]+p[1]*t[1]),a=P[s.indexOf(Math.min(...s))],b=P[s.indexOf(Math.max(...s))];return{a,b,e:nrm2(sub2(b,a))}}
/* prisma oblic: base (polígon al PH) traslladada segons el vector d */
const OBP=(Bs,d)=>SOL(Bs.map(q=>[q[0],q[1],0]).concat(Bs.map(q=>[q[0]+d[0],q[1]+d[1],d[2]])));
/* noms de vèrtexs: A, B, C… (a la projecció vertical A′…); els que coincideixen en projecció s'escriuen A ≡ E */
const VNM='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function vlab2(S,V,pj,sb,c=C.ink){const P=V.map(pj),G=[];P.forEach((p,i)=>{const g=G.find(g=>Math.hypot(g.p[0]-p[0],g.p[1]-p[1])<.06);if(g)g.n.push(VNM[i]);else G.push({p,n:[VNM[i]]})});const n=P.length,cx=[P.reduce((a,p)=>a+p[0],0)/n,P.reduce((a,p)=>a+p[1],0)/n];
 const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),ex=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),.5),r0=ex*.065,Q=S._vq||(S._vq=[]);
 const free=(q,w)=>Q.every(o=>Math.abs(o.q[0]-q[0])>(o.w+w)*ex*.024||Math.abs(o.q[1]-q[1])>ex*.06);
 G.sort((a,b)=>Math.hypot(b.p[0]-cx[0],b.p[1]-cx[1])-Math.hypot(a.p[0]-cx[0],a.p[1]-cx[1])).forEach(g=>{let d=[g.p[0]-cx[0],g.p[1]-cx[1]];const L=Math.hypot(d[0],d[1]);d=L>ex*.05?[d[0]/L,d[1]/L]:[.8,.6];
  const t=g.n.map(x=>x+sb).join('≡'),w=t.length;let q=null;
  for(const k of [1,1.7,2.4])for(const a of [0,.5,-.5,1,-1]){if(q)break;const ca=Math.cos(a),sa=Math.sin(a),e=[d[0]*ca-d[1]*sa,d[0]*sa+d[1]*ca],c2=[g.p[0]+e[0]*r0*k,g.p[1]+e[1]*r0*k];if(free(c2,w))q=c2}
  if(!q)q=[g.p[0]+d[0]*r0,g.p[1]+d[1]*r0];Q.push({q,w});pt(S,g.p,c,'',2.2);tx(S,q,t,c,[0,4],'center')})}function vlab3(S,V,c=C.ink){V.forEach((p,i)=>pt(S,p,c,VNM[i],2.2))}
/* eix de gir per a l'abatiment: recta paral·lela a h pel punt més baix (extrem del pla de cantell a la vista 3) */
function axE(P,h){let i0=0;P.forEach((p,i)=>{if(p[2]<P[i0][2]-1e-9)i0=i});return{P:P[i0],Q:add(P[i0],sub(h.Q,h.P)),i:i0}}
/* pla (triangle T) que travessa un sòlid convex B, a l'espai: la part de dins i la de darrere del sòlid es pinten a sota, la de davant a sobre */
const hull2=P=>{const s=P.map((p,i)=>[p[0],p[1],i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
  s.forEach(p=>{while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=1e-12)lo.pop();lo.push(p)});s.slice().reverse().forEach(p=>{while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=1e-12)up.pop();up.push(p)});return lo.slice(0,-1).concat(up.slice(0,-1))};
function triO(S,T,B,o={}){const d=camD(),oc=mkOcc(B.F,d),[e1,e2]=bas(d),H=hull2(B.V.map(p=>[dot(p,e1),dot(p,e2)])),c=o.c||C.f2||C.acc,al=o.a||.35;
  const sil=H.map((p,i)=>{const q=H[(i+1)%H.length],n=nrm(add(mul(e1,q[1]-p[1]),mul(e2,p[0]-q[0])));return{n,d:dot(n,add(mul(e1,p[0]),mul(e2,p[1])))}});
  const ins=clipC(T,B.pl);if(ins.length)pg(S,ins,A(c,al*.7),null,1,1);
  minusC(T,B.pl).forEach(P=>{const a=clipC(P,sil);if(a.length)pg(S,a,A(c,al),null,1,oc(cen(a))?1:2);minusC(P,sil).forEach(q=>pg(S,q,A(c,al),null,1,2))});
  T.forEach((p,i)=>line3(S,p,T[(i+1)%T.length],B.F,C.ink,1.8));if(o.lab)T.forEach((p,i)=>pt(S,p,C.ink,o.lab[i],3.4))}
/* recta horitzontal (ax = 2) o frontal (ax = 1) d'un pla a l'espai, amb les seves projeccions sobre el PH i el PV */
function hf3(S,h,nm,pr=1,c=C.gr){if(!h)return;const a=lerp(h.P,h.Q,-.2),b=lerp(h.P,h.Q,1.25);ln(S,a,b,c,2.2);tx(S,b,nm,c,[6,0]);if(!pr)return;[[fH,'₁',C.hz],[fV,'₂',C.vt]].forEach(([f,s,k])=>{const p=f(a),q=f(b);if(len(sub(p,q))<1e-6)return;ln(S,p,q,A(c,.95),1.6,0);tx(S,q,nm+s,k,[6,-4]);gln(S,b,q,.5);gln(S,a,p,.5)})}
/* punts 1 i 2 on el pla projectant que conté la recta ab (vista V) talla el triangle T */
function cut2(T,a,b,V){const nb=nrm(cross(sub(b,a),V.n)),db=dot(nb,a),X=[];T.forEach((p,i)=>{const q=T[(i+1)%T.length],u=dot(nb,p)-db,w=dot(nb,q)-db;if(Math.abs(u-w)<1e-12)return;const t=u/(u-w);X.push({t,p:lerp(p,q,t),in:t>-1e-9&&t<1+1e-9})});X.sort((x,y)=>(y.in-x.in)||(Math.abs(x.t-.5)-Math.abs(y.t-.5)));return X.slice(0,2).map(x=>x.p)}
/* pla auxiliar projectant a l'espai, amb la recta d'intersecció 1-2 i les projeccions de la construcció */
function aux3(S,T,a,b,V,bx,o={}){const al=o.al||1,vh=V.id==='1';if(vh)vq3(S,a,b,bx);else{const e=sub(b,a),p=sub(a,mul(e,.15)),q=add(b,mul(e,.15));pg(S,[[p[0],0,p[2]],[q[0],0,q[2]],[q[0],-bx.A,q[2]],[p[0],-bx.A,p[2]]],A(C.gr,.13),A(C.gr,.4),1,2)}
  const P=cut2(T,a,b,V);if(P.length<2)return P;const f=vh?fH:fV,g=vh?fV:fH;P.forEach((p,i)=>{pt(S,p,A(C.gr,al),(o.nm||['1','2'])[i],3.2);if(o.pr!==0){gpt(S,f(p),al,'',2.2);gln(S,p,f(p),.7*al)}});
  if(o.i){const d=sub(P[1],P[0]),p=sub(P[0],mul(d,.1)),q=add(P[1],mul(d,.1));ln(S,p,q,A(C.gr,al),2.2);tx(S,q,o.i,A(C.gr,al),[6,-4]);if(o.pr!==0){P.forEach(x=>gln(S,x,g(x),.7*al));ln(S,g(p),g(q),A(C.gr,.9*al),1.6)}}return P}
