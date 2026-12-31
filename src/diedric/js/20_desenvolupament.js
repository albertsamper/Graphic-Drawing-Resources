/* ---------- desenvolupament ---------- */
/* polígon P2 (en VM) enganxat a la vora A0-B0 del desenvolupament, a l'altra banda del punt ref */
function att(P2,A0,B0,ref){const p0=P2[0],p1=P2[1],ap=Math.atan2(B0[1]-A0[1],B0[0]-A0[0]),ab=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]);
  const tf=(q,mir)=>{const dd=[q[0]-p0[0],(q[1]-p0[1])*(mir?-1:1)],a=ap-(mir?-ab:ab);return[A0[0]+dd[0]*Math.cos(a)-dd[1]*Math.sin(a),A0[1]+dd[0]*Math.sin(a)+dd[1]*Math.cos(a)]};
  const side=q=>Math.sign((B0[0]-A0[0])*(q[1]-A0[1])-(B0[1]-A0[1])*(q[0]-A0[0]));let R2=P2.map(q=>tf(q,0));const c=R2.reduce((s,q)=>add2(s,mul2(q,1/R2.length)),[0,0]);if(side(c)===side(ref))R2=P2.map(q=>tf(q,1));return R2}
/* gir d'una secció plana que es veu de cantell a la vista E, al voltant d'un eix de punta (direcció k) que passa per un extrem, fins que la normal del pla és tg.
   Dels quatre girs possibles (dos extrems, dos sentits) es tria el més petit que no encavalca la secció girada amb el sòlid a la vista T */
function girSec(Sx,nn,k,tg,T,P){const e=nrm(cross(k,nn)),s=Sx.map(p=>dot(p,e)),piv=[Sx[s.indexOf(Math.min(...s))],Sx[s.indexOf(Math.max(...s))]],a0=rotTo(nn,k,tg);
  const bb=Q=>{const q=Q.map(p=>VP(T,p));return[0,1].map(i=>[Math.min(...q.map(p=>p[i])),Math.max(...q.map(p=>p[i]))])},b0=bb(P);let best=null;
  piv.forEach(o=>[a0,a0>0?a0-Math.PI:a0+Math.PI].forEach(a=>{const G=Sx.map(p=>rotAx(p,o,k,a)),b=bb(G),w=[0,1].map(i=>Math.max(0,Math.min(b[i][1],b0[i][1])-Math.max(b[i][0],b0[i][0]))),c=w[0]*w[1]*4+Math.abs(a);if(!best||c<best.c-1e-9)best={c,o,a,k,R:G,T}}));return best}
/* el gir a l'espai: eix, arcs i secció girada; F projecta sobre el nou pla si n'hi ha */
function gir3(S,g,Sx,al,F,kk=1){const G=kk<1?Sx.map(p=>rotAx(p,g.o,g.k,g.a*kk)):g.R;frm3(S,g.R);const ts=Sx.map(p=>dot(sub(p,g.o),g.k)),e0=add(g.o,mul(g.k,Math.min(...ts)-.8)),e1=add(g.o,mul(g.k,Math.max(...ts)+.8));ln(S,e0,e1,C.gr,2,1);tx(S,e1,'e (eix de gir)',C.gr,[6,0]);
  arc3(S,Sx,g.o,g.k,g.a*kk,al);if(F)arc3(S,Sx,g.o,g.k,g.a*kk,al*.9,F);pg(S,G,A(C.acc,.28),C.acc,2.2,2);if(F)G.forEach((p,i)=>ln(S,F(p),F(G[(i+1)%G.length]),C.acc,1.8));
  /* acabat el gir, la secció es projecta en veritable magnitud */
  if(kk===1){const f=g.T.id==='2'?fV:fH;pg(S,G.map(f),A(C.acc,.35),C.acc,2.4,1);G.forEach(p=>gln(S,p,f(p),al*.8));tx(S,f(cen(G)),'VM',C.acc,[0,0],'center')}}
/* el gir al full: a la vista E l'eix és de punta i es veuen els arcs; els punts girats es porten a la vista T, on la secció és en VM */
function gir2(S,g,Sx,E,on,kk=1){const Rk=kk<1?Sx.map(p=>rotAx(p,g.o,g.k,g.a*kk)):g.R,n=Sx.length,T=g.T,al=on?1:.4,e=VP(E,g.o);Sx.forEach(p=>arcR(S,E,p,g.o,g.k,g.a*kk,al));const Q=Rk.map(p=>VP(E,p));let a=0,b=0,dm=-1;Q.forEach((p,i)=>Q.forEach((q,j)=>{const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>dm){dm=d;a=i;b=j}}));
  ln(S,Q[a],Q[b],A(C.acc,on?1:.6),on?2.6:1.5);Q.forEach(p=>pt(S,p,C.acc,'',on?2.8:2));pt(S,e,C.gr,'',4);tx(S,e,on?'e (eix de gir)':'e',C.gr,[-10,18],'right');
  Rk.forEach((r,i)=>{gln(S,VP(E,r),VP(T,r),.7*al);gln(S,VP(T,Sx[i]),VP(T,r),.8*al,1)});
  const P=Rk.map(p=>VP(T,p));pg(S,P,A(C.acc,.25),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%n],C.acc,2.6);pt(S,p,C.acc,'('+(i+1)+')',2.8)});if(kk===1)tx(S,cen(P.map(p=>[p[0],p[1],0])),'VM',C.acc,[0,0],'center')}
function DQM(v){const n=+v.n,c=[0,-2.6],r=1.7,Bs=NG(n,r,c,90).map(q=>[q[0],q[1],0]),V=v.so==='o'?[1.1,-1.8,v.h]:[0,-2.6,v.h],B=SOL(Bs.concat([V]));
  const pl=PLC(0,v.zc,v.ang),Sx=Bs.map(b=>{const d=sub(V,b),dn=dot(pl.n,d),u=(pl.d-dot(pl.n,b))/dn;return u>=0&&u<=1?lerp(b,V,u):null}),cut=!!v.tr&&Sx.every(Boolean);
  const L=Bs.map(b=>len(sub(V,b))),bl=Bs.map((b,i)=>len(sub(Bs[(i+1)%n],b))),G=Bs.map(b=>{const a0=Math.atan2(b[1]-V[1],b[0]-V[0]),tg=Math.cos(a0)>=0?0:(a0>0?Math.PI:-Math.PI),rr=Math.hypot(b[0]-V[0],b[1]-V[1]);if(v.gi==='p'){const dx=b[0]-V[0],a0=Math.atan2(b[2]-V[2],dx),tg=dx>=-1e-9?0:-Math.PI,rr=Math.hypot(dx,V[2]);return{a0,tg,rr,bp:[V[0]+rr*Math.cos(tg),b[1],V[2]]}}return{a0,tg,rr,bp:[V[0]+rr*Math.cos(tg),V[1],0]}}),gp=v.gi==='p';
  const gr=cut?girSec(Sx,pl.n,[0,1,0],[0,0,1],VH,gp?B.V:B.V.concat(G.map(g=>g.bp))):null,bx=box(B.V.concat(gr?gr.R:[],gp?G.map(g=>g.bp):[]),1.2),X0=Math.max(...G.map(g=>g.bp[0]),bx.x1)+2.2,D=[],Sd=[];let alat=0;const ang=[0];
  for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],cc=bl[i];ang.push(ang[i]+Math.acos(Math.max(-1,Math.min(1,(a*a+b*b-cc*cc)/(2*a*b)))));alat+=Math.sqrt(Math.max(0,(a+b+cc)*(-a+b+cc)*(a-b+cc)*(a+b-cc)))/4}
  const lm=Math.max(...L),O=[X0+lm,v.h],g0=-Math.PI/2-ang[n]/2;for(let i=0;i<=n;i++){const g=g0+ang[i],li=L[i%n];D.push([O[0]+li*Math.cos(g),O[1]+li*Math.sin(g)]);if(cut){const si=len(sub(Sx[i%n],V));Sd.push([O[0]+si*Math.cos(g),O[1]+si*Math.sin(g)])}}
  const base=att(Bs.map(q=>[q[0],q[1]]),D[0],D[1],O);
  const tap=cut?att(gr.R.map(q=>[q[0],q[1]]),Sd[0],Sd[1],D[0]):null;return{B,Bc:cut?cutSol(B,pl):B,Bs,V,pl,Sx,cut,gr,tap,gp,L,bl,G,D,Sd,O,base,alat,bx}}
function DQ3(S,m,v){const s=v.st,un=s===2||s>=4,kk=s>=1&&v.k!=null?v.k/100:1;sol3(S,s>=3&&m.cut?m.Bc:m.B,{pr:!!v.pr,a:un?.35:1});if(un)FAN3(S,m,kk,s>=4&&m.cut);if(v.tr&&!un){const x0=m.bx.x0+.3,x1=m.bx.x1-.3,z=x=>m.pl.d/m.pl.n[2]-m.pl.n[0]/m.pl.n[2]*x;pg(S,[[x0,-.2,z(x0)],[x1,-.2,z(x1)],[x1,-m.bx.A+.3,z(x1)],[x0,-m.bx.A+.3,z(x0)]],A(C.acc,.12),A(C.acc,.45),1,2);if(m.cut)pg(S,m.Sx,A(C.acc,.4),C.acc,2.2,2);if(m.cut&&s===3)gir3(S,m.gr,m.Sx,.95,null,kk)}
  if(s===1){const k=m.gp?[0,-1,0]:[0,0,1],e=m.gp?[0,-1.6,0]:[0,0,.9],e0=m.gp?sub(m.V,e):[m.V[0],m.V[1],0];ln(S,e0,add(m.V,e),C.gr,1.8,1);tx(S,add(m.V,e),'e (eix de gir)',C.gr,[6,0]);frm3(S,m.G.map(g=>g.bp));
    m.G.forEach((g,i)=>{const a=(g.tg-g.a0)*kk,b=rotAx(m.Bs[i],m.V,k,a),f=m.gp?fH:fV;arc3(S,[m.Bs[i]],m.V,k,a,.9);ln(S,m.V,b,kk===1?C.acc:C.gr,kk===1?2.2:1.6);pt(S,b,kk===1?C.acc:C.gr,'('+VNM[i]+')',2.8);if(v.pr&&kk===1)ln(S,f(m.V),f(b),C.acc,1.8,0,1)});if(v.pr&&kk===1){const g=m.G.reduce((a,g)=>g.bp[0]>a.bp[0]?g:a),f=m.gp?fH:fV;tx(S,f(lerp(m.V,g.bp,.5)),'VM',C.acc,[8,0])}}}
/* les cares laterals i la base s'obren sobre el pla de la cara de davant; si és truncada, amb la transformada i la tapa */
function FAN3(S,m,t,tr){const n=m.Bs.length,ce=cen(m.B.V),F=m.Bs.map((b,i)=>fac3([m.V,b,m.Bs[(i+1)%n]],ce)),X=m.Bs.map(b=>[m.V,b]),c=Math.floor((n-1)/2),go=t=>{const T=chn3(F,X,c,t),bs=fac3(m.Bs,ce),o={T,b:m.Bs.map(hng3(bs,F[0],[m.Bs[0],m.Bs[1]],T[0],t))};if(tr){const tp=fac3(m.Sx,cen(m.Bc.V));o.s=m.Sx.map(hng3(tp,F[0],[m.Sx[0],m.Sx[1]],T[0],t))}return o};
  const U=go(t),E=t<1?go(1):U;frm3(S,E.b.concat(F.flatMap((f,i)=>f.p.map(E.T[i])),E.s||[]));const fc=A(C.f1||C.acc,.4);pg(S,U.b,fc,C.ink,1.7,2);
  F.forEach((f,i)=>{const j=(i+1)%n,T=U.T[i],q=(tr?[m.Sx[i],m.Bs[i],m.Bs[j],m.Sx[j]]:f.p).map(T);pg(S,q,fc,C.ink,1.7,2);if(tr){ln(S,q[0],q[3],C.acc,3);[[q[0],m.V],[q[3],m.V]].forEach(([a,b])=>gln(S,a,T(b),.45))}});if(tr)pg(S,U.s,A(C.acc,.4),C.acc,2.2,2);
  if(t===1)tx(S,U.T[c](m.V),'desenvolupament',C.mute,[0,-16],'center')}
function DQ2(S,m,v){sol2(S,v.st>=3&&m.cut?m.Bc:m.B);const n=m.Bs.length,V1=[m.V[0],m.V[1]],V2=[m.V[0],m.V[2]];
  if(v.tr){const x0=m.bx.x0+.3,x1=m.bx.x1-.3,z=x=>m.pl.d/m.pl.n[2]-m.pl.n[0]/m.pl.n[2]*x;ln(S,[x0,z(x0)],[x1,z(x1)],C.acc,1.8);tx(S,[x1,z(x1)],'pla secant (de cantell)',C.acc,[8,0])}
  if(v.tr&&m.cut&&v.st>=1)m.Sx.forEach(p=>{pt(S,pV(p),C.acc,'',2.6);pt(S,pH(p),C.acc,'',2.6);gln(S,pV(p),pH(p),.5)});
  if(v.st>=1&&m.gp){const al=v.st===1?.8:.35;gpt(S,V2,1,'e',4);m.G.forEach((g,i)=>{const b=m.Bs[i];arc2(S,V2,g.rr,g.a0,g.tg,A(C.gr,al));gpt(S,[g.bp[0],V2[1]],1,'',2);gln(S,[g.bp[0],V2[1]],[g.bp[0],g.bp[1]],al);gln(S,[b[0],b[1]],[g.bp[0],g.bp[1]],al,1);ln(S,V1,[g.bp[0],g.bp[1]],A(C.gr,.95),1.4);pt(S,[g.bp[0],g.bp[1]],C.gr,v.st===1?'('+'ABCDEFGH'[i]+')':'',2.4);
      if(m.cut&&v.st>=4){const s=m.Sx[i],t=(m.V[2]-s[2])/m.V[2],q=[V1[0]+(g.bp[0]-V1[0])*t,s[1]];gln(S,[s[0],s[1]],q,.8,1);gpt(S,q,.9,'',2)}});
    const gm=m.G.reduce((a,g)=>g.bp[0]>a.bp[0]?g:a);tx(S,mul2(add2(V1,[gm.bp[0],gm.bp[1]]),.5),'VM',C.gr,[0,-10])}
  else   if(v.st>=1){m.G.forEach((g,i)=>{const b=m.Bs[i];arc2(S,V1,g.rr,g.a0,g.tg,A(C.gr,.8));gpt(S,[g.bp[0],g.bp[1]],1,'',2);gln(S,[g.bp[0],g.bp[1]],[g.bp[0],0],.6);ln(S,V2,[g.bp[0],0],A(C.gr,.95),1.4);
      if(m.cut&&v.st>=4){const s=m.Sx[i],t=(m.V[2]-s[2])/m.V[2],q=[V2[0]+(g.bp[0]-V2[0])*t,s[2]];gln(S,[s[0],s[2]],q,.8,1);gpt(S,q,.9,'',2)}});
    const gm=m.G.reduce((a,g)=>Math.abs(g.bp[0]-m.V[0])>Math.abs(a.bp[0]-m.V[0])?g:a);tx(S,mul2(add2(V2,[gm.bp[0],0]),.5),'VM',C.gr,[8,0])}
  if(v.st>=2){const D=m.D,O=m.O;const tr=m.cut&&v.st>=4,SO=i=>tr?m.Sd[i]:O,nl=D.length-1;pg(S,(tr?m.Sd.slice().reverse():[O]).concat(D),A(C.f1||C.acc,.24),null);for(let i=0;i<nl;i++)ln(S,D[i],D[i+1],C.ink,1.8);for(let i=0;i<=nl;i++){const ex=i===0||i===nl;ln(S,SO(i),D[i],ex?C.ink:A(C.ink,.6),ex?1.8:1,ex?0:1);if(tr)gln(S,O,m.Sd[i],.5)}
    pg(S,m.base,A(C.f1||C.acc,.2),C.ink,1.8);tx(S,O,'desenvolupament',C.mute,[8,-12]);
    /* construcció: arcs de centre V i radi la VM de cada aresta, i de centre el vèrtex anterior i radi el costat de la base */
    const al=v.st===2?1:.35,an=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]);D.forEach((p,i)=>{const g=an(O,p),r=m.L[i%n];arc2(S,O,r,g-(i?Math.min(.5,g-an(O,D[i-1])):.14),g+.14,A(C.gr,al),1.3);if(i){const h=an(D[i-1],p);arc2(S,D[i-1],m.bl[i-1],h-.3,h+.3,A(C.hz,al),1.2)}if(v.st===2){pt(S,p,C.ink,'ABCDEFGH'[i%n],2.6)}});
    if(v.st===2){ln(S,O,D[D.length-1],C.gr,2.4);tx(S,mul2(add2(O,D[D.length-1]),.5),'r = VM',C.gr,[10,-8])}}
  if(v.st>=3&&m.cut)gir2(S,m.gr,m.Sx,VV,v.st===3,KK(v,3));
  if(v.st>=4&&m.cut){pg(S,m.tap,A(C.acc,.2),C.acc,1.8);for(let i=0;i<m.Sd.length-1;i++)ln(S,m.Sd[i],m.Sd[i+1],C.acc,2.8);m.Sd.forEach(p=>pt(S,p,C.acc,'',2.6))}}

/* prisma: E és la vista on les arestes són en VM, Sv la vista on la secció recta és en VM */
function DPM(v){const n=+v.n,r=1.15,cs=v.cs,a=v.ang*R,t=v.th*R;let Bs,d,bvm;
  if(cs==='h'){const c=[-1.8,-1.2,1.6];Bs=NG(n,r,[0,0],90).map(q=>[c[0]+q[0],c[1],c[2]+q[1]]);d=mul([Math.cos(t),-Math.sin(t),0],v.L);bvm=Bs.map(p=>[p[0],p[2]])}
  else{Bs=NG(n,r,[-1.4,-2.4],90).map(q=>[q[0],q[1],0]);d=cs==='r'?[0,0,v.L]:cs==='f'?[v.L*Math.cos(a),0,v.L*Math.sin(a)]:[v.L*Math.cos(a)*Math.cos(t),-v.L*Math.cos(a)*Math.sin(t),v.L*Math.sin(a)];bvm=Bs.map(p=>[p[0],p[1]])}
  const Ts=Bs.map(p=>add(p,d)),B=SOL(Bs.concat(Ts)),dl=len(d),u=mul(d,1/dl),G=add(cen(Bs),mul(d,.5)),Sx=Bs.map(p=>add(p,mul(u,dot(sub(G,p),u)))),tau=Bs.map((p,i)=>dot(sub(Sx[i],p),u)),P=B.V;
  const E=cs==='h'?VH:cs==='o'?chg(VH,pk(prp([d[0],d[1]])),P,1.2,'3'):VV,gr=cs==='r'?null:cs==='h'?girSec(Sx,u,[0,0,1],[0,1,0],VV,P):girSec(Sx,u,E.n,[0,0,1],VH,P);
  const ls=Sx.map((p,i)=>len(sub(Sx[(i+1)%n],p))),per=ls.reduce((s,x)=>s+x,0),views=[VH,VV].concat(E.par?[E]:[]),allx=views.flatMap(V=>P.map(p=>VP(V,p)[0])).concat(gr?gr.R.flatMap(p=>[VP(E,p)[0],VP(gr.T,p)[0]]):[]),X0=Math.max(...allx)+1.8,Y0=G[2];
  const X=[X0];ls.forEach(l=>X.push(X[X.length-1]+l));const Db=X.map((x,i)=>[x,Y0-tau[i%n]]),Dt=X.map((x,i)=>[x,Y0+dl-tau[i%n]]),b0=att(bvm,Db[0],Db[1],Dt[0]),b1=att(bvm,Dt[0],Dt[1],Db[0]);
  return{B,Bs,Ts,d,dl,u,Sx,tau,E,gr,ls,per,X,Y0,Db,Dt,b0,b1,cs,bx:box(P.concat(gr?gr.R:[]),1.2)}}
function DP3(S,m,v){const s=v.st,kk=s>=2&&v.k!=null?v.k/100:1;sol3(S,m.B,{pr:!!v.pr,a:s>=3?.35:s>=1?.8:1});if(s>=3)NET3(S,m,kk,s>=4);if(s===2&&!m.gr){pg(S,m.Sx.map(fH),A(C.acc,.4),C.acc,2.6,1);m.Sx.forEach(p=>gln(S,p,fH(p),.9));tx(S,fH(cen(m.Sx)),'VM',C.acc,[0,0],'center')}if(v.st>=1){pg(S,m.Sx,A(C.acc,.45),C.acc,2.2,2);m.Sx.forEach(p=>pt(S,p,C.acc,'',2.6))}const F=m.E.par&&(s===1||s===2)?auxPl3(S,m.E,m.B.V.concat(m.gr.R),{pr:false,E:bE(m.B).concat(m.Sx.map((p,i)=>[p,m.Sx[(i+1)%m.Sx.length],C.acc,1.6]))}):null;if(s===2&&m.gr)gir3(S,m.gr,m.Sx,.95,F,kk)}
/* el prisma s'obre per les arestes sobre el pla d'una cara: els costats de la secció recta queden alineats i, al final, s'hi afegeixen les cares senceres i les bases */
function NET3(S,m,t,all){const n=m.Bs.length,ce=cen(m.B.V),F=m.Bs.map((b,i)=>{const j=(i+1)%n;return fac3([b,m.Bs[j],m.Ts[j],m.Ts[i]],ce)}),X=m.Bs.map((b,i)=>[b,m.Ts[i]]),c=Math.floor((n-1)/2),go=t=>{const T=chn3(F,X,c,t);return{T,b:m.Bs.map(hng3(fac3(m.Bs,ce),F[0],[m.Bs[0],m.Bs[1]],T[0],t)),s:m.Ts.map(hng3(fac3(m.Ts,ce),F[0],[m.Ts[0],m.Ts[1]],T[0],t))}};
  const U=go(t),E=t<1?go(1):U;frm3(S,F.flatMap((f,i)=>f.p.map(E.T[i])).concat(all?E.b.concat(E.s):[]));const fc=A(C.f1||C.acc,all?.4:.1),lc=all?C.ink:A(C.ink,.35);if(all)[U.b,U.s].forEach(P=>pg(S,P,fc,C.ink,1.7,2));
  F.forEach((f,i)=>{const T=U.T[i],a=T(m.Sx[i]),b=T(m.Sx[(i+1)%n]);pg(S,f.p.map(T),fc,lc,all?1.7:1,2);ln(S,a,b,C.acc,3.2);pt(S,a,C.acc,String(i+1),2.8);if(i===n-1)pt(S,b,C.acc,'1',2.8)})}
function DP2(S,m,v){const E=m.E,n=m.Bs.length,lb=i=>String(i%n+1);sol2(S,m.B);if(E.par){solV(S,m.B,E);xfer(S,E,VV,m.B.V,{ms:false,al:.35})}
  if(v.st>=1){const P=m.Sx.map(p=>VP(E,p)),w=nrm2(prp(sub2(VP(E,m.Ts[0]),VP(E,m.Bs[0])))),s=P.map(p=>p[0]*w[0]+p[1]*w[1]),c=P[0],a=Math.min(...s)-.5-(c[0]*w[0]+c[1]*w[1]),b=Math.max(...s)+.5-(c[0]*w[0]+c[1]*w[1]);
    ln(S,add2(c,mul2(w,a)),add2(c,mul2(w,b)),C.acc,2);tx(S,add2(c,mul2(w,b)),'secció recta',C.acc,[8,-8]);rtM(S,P[0],w,sub2(VP(E,m.Ts[0]),VP(E,m.Bs[0])),.25);
    P.forEach((p,i)=>pt(S,p,C.acc,'',2.4));[VH,VV].filter(V=>V!==E).forEach(V=>{const Q2=m.Sx.map(p=>VP(V,p));Q2.forEach((p,i)=>{ln(S,p,Q2[(i+1)%n],A(C.acc,.7),1.4);pt(S,p,C.acc,'',2)})});m.Sx.forEach(p=>gln(S,VP(VH,p),VP(VV,p),.35))}
  if(v.st>=2){if(m.gr)gir2(S,m.gr,m.Sx,E,v.st===2,KK(v,2));else{const P=m.Sx.map(p=>VP(VH,p));pg(S,P,A(C.acc,.25),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%n],C.acc,2.6);pt(S,p,C.acc,lb(i),2.8)});tx(S,cen(P.map(p=>[p[0],p[1],0])),'VM',C.acc,[0,0],'center')}}
  if(v.st>=3){const Y=m.Y0;ln(S,[m.X[0],Y],[m.X[n],Y],C.acc,2.2);m.X.forEach((x,i)=>{pt(S,[x,Y],C.acc,lb(i),2.6)});m.ls.forEach((l,i)=>tx(S,[(m.X[i]+m.X[i+1])/2,Y],f2(l),C.acc,[0,i%2?30:14],'center'));tx(S,[(m.X[0]+m.X[n])/2,Y],'perímetre de la secció recta',C.mute,[0,48],'center')}
  if(v.st>=4){const Db=m.Db,Dt=m.Dt,poly=Db.concat(Dt.slice().reverse());pg(S,poly,A(C.f1||C.acc,.22),null);for(let i=0;i<n;i++){ln(S,Db[i],Db[i+1],C.ink,1.8);ln(S,Dt[i],Dt[i+1],C.ink,1.8)}Db.forEach((p,i)=>ln(S,p,Dt[i],i===0||i===n?C.ink:A(C.ink,.7),i===0||i===n?1.8:1.2,i===0||i===n?0:1));
    pg(S,m.b0,A(C.f1||C.acc,.22),C.ink,1.6);pg(S,m.b1,A(C.f1||C.acc,.22),C.ink,1.6);tx(S,mul2(add2(Dt[n-1],Dt[n]),.5),'desenvolupament',C.mute,[0,-12],'center');
    if(m.cs==='r'){m.Bs.forEach((p,i)=>{gln(S,VP(VV,p),Db[i],.3);gln(S,VP(VV,m.Ts[i]),Dt[i],.3)})}else m.Bs.forEach((p,i)=>{ln(S,VP(E,p),VP(E,m.Sx[i]),A(C.gr,.45),3);ln(S,VP(E,m.Ts[i]),VP(E,m.Sx[i]),A(C.hz,.3),3)})}}


