/* ---------- dibuix de les ombres en qualsevol sistema ----------
   pj projecta un punt de l'espai (a l'espai 3D és la identitat), vis diu si una cara es veu. */
const GRF=()=>mix(C.panel,C.line,.85),WLF=()=>mix(C.panel,C.hz,.12),NEU=n=>mix(C.objd,C.obj,.5+.5*Math.max(0,dot(n,nrm([-.4,-.6,.9]))));
function fillOf(r,L,own,dif){if(r.k==='g')return GRF();if(own&&dif&&!r.lit)return C.own;if(r.k==='w')return own&&!r.lit?mix(WLF(),C.sh,.3):WLF();
  const k=Math.max(0,-dot(r.n,L));
  if(!own)return r.r?mix(C.f3,C.f2,.45+.55*Math.max(0,dot(r.n,nrm([-.4,-.6,.9])))):NEU(r.n);
  if(r.r)return r.lit?mix(C.f3,C.f2,.35+.65*k):mix(C.f3,C.objd,.5);
  return r.lit?mix(C.objd,C.obj,.5+.5*k):mix(C.objd,C.obj,.18)}
const stO=v=>({own:v.st>=1,sep:v.st>=1,rays:v.st>=2,cast:v.st>=3,dif:!!v.dif});
const LB=i=>String.fromCharCode(65+i%26);
function drawW(S,W,o,pj,vis,eye){const rk=ranks(W,eye),dv=p=>eye.D||nrm(sub(eye.V,p));const L=W.L,ov=(r,f)=>!o.cast||!r.lit?null:r.sh.map(p=>({p:p.map(pj),f:o.dif?mix(f,C.sh,.8):mix(f,C.sh,.55),h:o.dif})).concat(r.pl.map(l=>({l:l.map(pj),f:mix(f,C.sh,o.dif?.85:.65),w:3})));
  W.RC.forEach(r=>{if(r.k==='f'||!vis(r.n,cen(r.p)))return;const f=fillOf(r,L,o.own,o.dif),q=pg(S,r.p.map(pj),f,A(C.mute,.55),1,1);q.ov=ov(r,f);q.rk=r.k==='g'?-2:-1});
  W.RC.forEach(r=>{if(r.k!=='f'||!vis(r.n,cen(r.p)))return;const f=fillOf(r,L,o.own,o.dif),q=pg(S,r.p.map(pj),f,C.ink,1.4);q.ov=ov(r,f);q.rk=rk[r.o];q.el=r.el.filter(e=>!e.g||!vis(e.g,e.l[0])).map(e=>e.l.map(pj))});
  W.poles.forEach(p=>ln(S,pj([p[0],p[1],0]),pj(p),o.sep?C.acc:C.ink,3.4));
  if(o.sep)W.sep.forEach(e=>{const ab=sub(e.b,e.a),n=Math.max(4,Math.min(24,Math.ceil(len(ab)/.2))),of=mul(nrm(add(e.n[0],e.n[1])),2e-3),sn=vis(e.n[0],e.a)||vis(e.n[1],e.a);let t0=0,s0=null;
    for(let i=0;i<=n;i++){const m=add(e.a,mul(ab,(i+.5)/n)),s=i===n?null:sn&&!hidP(W,add(m,of),dv(m));if(i&&s===s0)continue;if(i){const a=add(e.a,mul(ab,t0)),b=add(e.a,mul(ab,i/n));ln(S,pj(a),pj(b),s0?C.acc:A(C.acc,.6),s0?3.2:1.6,s0?0:1)}t0=i/n;s0=s}})}
/* construcció amb el pla vertical auxiliar: raig de llum, projecció horitzontal pel peu i vertical fins a l'ombra */
/* secció del pla vertical auxiliar (el que conté el raig) amb el volum inclinat que rep l'ombra: les cares il·luminades */
function secW(W,d){if(d.r.k!=='f'||!d.r.r)return null;const s=W.sol[d.r.o],L=W.L,nv=nrm(cross(L,[0,0,1])),P=d.P,G=[],E=[];
  s.F.forEach(f=>{if(dot(f.n,L)>=-1e-9)return;const p=f.p,dd=p.map(q=>dot(nv,sub(q,P))),X=[];p.forEach((q,k)=>{const j=(k+1)%p.length;if(Math.abs(dd[k])<1e-9)X.push({q,e:[p[(k+p.length-1)%p.length],q]});else if(dd[k]*dd[j]<0)X.push({q:add(q,mul(sub(p[j],q),dd[k]/(dd[k]-dd[j]))),e:[q,p[j]]})});if(X.length>=2){G.push([X[0].q,X[X.length-1].q]);E.push(X[0].e,X[X.length-1].e)}});
  const Lh=nrm([L[0],L[1],0]),Pb=[P[0],P[1],0];let M=null,tb=1e9;G.flat().forEach(q=>{if(q[2]>1e-6)return;const t=dot(sub(q,Pb),Lh);if(t>1e-6&&t<tb){tb=t;M=q}});return G.length?{G,M,E,F:[P[0],P[1],0],Lh}:null}
/* línies auxiliars de construcció (en verd): verticals, referències i secció del pla vertical auxiliar, amb els punts on es tallen */
const uq=Ps=>Ps.filter((p,i)=>Ps.findIndex(q=>len(sub(p,q))<1e-6)===i);
/* intersecció del pla vertical auxiliar amb els plans inclinats: traça horitzontal (l′ allargada), arestes projectades a terra, verticals i secció */
function secA(S,sc,pj,a){const ax=A(C.gr,.95*a),fl=q=>[q[0],q[1],0],Ps=uq(sc.G.flat()),far=Ps.map(fl).reduce((m,q)=>dot(sub(q,sc.F),sc.Lh)>dot(sub(m,sc.F),sc.Lh)?q:m,sc.F);
  ln(S,pj(sc.F),pj(far),A(C.gr,.8*a),1,1);
  sc.E.forEach(e=>{if(e[0][2]<1e-6&&e[1][2]<1e-6)return;const a0=fl(e[0]),b0=fl(e[1]);if(len(sub(a0,b0))>1e-6)ln(S,pj(a0),pj(b0),A(C.gr,.55*a),1,'dot')});
  Ps.forEach(q=>{if(q[2]>1e-6){ln(S,pj(fl(q)),pj(q),A(C.gr,.85*a),1.1,'dot');pt(S,pj(fl(q)),C.gr,'',2)}});
  sc.G.forEach(g=>ln(S,pj(g[0]),pj(g[1]),ax,1.7,1));Ps.forEach(q=>pt(S,pj(q),C.gr,'',2.4))}
function raysW(S,W,pj,o){const a=o.cast?.6:1,ax=A(C.gr,.95*a);W.lands.forEach((d,i)=>{const P=d.P,Q=d.Q,sc2=secW(W,d),zb=Math.abs(d.r.n[2])>.98?Q[2]:0,Pb=[P[0],P[1],zb],Qb=[Q[0],Q[1],zb];
  if(sc2&&sc2.M){const F=[P[0],P[1],0];ln(S,pj(P),pj(F),ax,1.2,'dot');ln(S,pj(F),pj(sc2.M),A(C.hz,.95*a),1.3);secA(S,sc2,pj,a)}
  else{ln(S,pj(P),pj(Pb),ax,1.2,'dot');ln(S,pj(Pb),pj(Qb),A(C.hz,.95*a),1.3);if(Math.abs(Q[2]-zb)>1e-6){ln(S,pj(Qb),pj(Q),ax,1.6,1);pt(S,pj(Qb),C.gr,'',2.4)}}
  ln(S,pj(P),pj(Q),A(C.vt,.95*a),1.4);pt(S,pj(Q),C.vt,o.lab?LB(i)+'ₛ':'',2.6);if(o.lab)tx(S,pj(P),LB(i),C.ink,[7,-9])})}
function raysD(S,W,pH,pV,o){const a=o.cast?.6:1,ax=A(C.gr,.95*a);W.lands.forEach((d,i)=>{const P=d.P,Q=d.Q,sc2=secW(W,d);
  if(sc2){const Ps=uq(sc2.G.flat()),fl=q=>[q[0],q[1],0],far=Ps.map(fl).reduce((m,q)=>dot(sub(q,sc2.F),sc2.Lh)>dot(sub(m,sc2.F),sc2.Lh)?q:m,sc2.F);ln(S,pH(sc2.F),pH(far),A(C.gr,.8*a),1,1);sc2.G.forEach(g=>{ln(S,pV(g[0]),pV(g[1]),ax,1.7,1);ln(S,pH(g[0]),pH(g[1]),ax,1.7,1)});uq(sc2.G.flat()).forEach(q=>{ln(S,pH(q),pV(q),A(C.gr,.75*a),1,'dot');pt(S,pH(q),C.gr,'',2.3);pt(S,pV(q),C.gr,'',2.3)})}
  ln(S,pH(P),pH(Q),A(C.hz,.95*a),1.3);ln(S,pV(P),pV(Q),A(C.vt,.95*a),1.3);ln(S,pH(Q),pV(Q),ax,1.1,'dot');
  pt(S,pH(Q),C.vt,o.lab?LB(i)+'ₛ':'',2.4);pt(S,pV(Q),C.vt,o.lab?LB(i)+'ₛ':'',2.4);if(o.lab){tx(S,pH(P),LB(i),C.ink,[7,-9]);tx(S,pV(P),LB(i),C.ink,[7,-9])}})}
function refA(S,W,pj){const r=W.ref;if(!r)return;ln(S,pj(r.B),pj(r.P),C.ink,3);ln(S,pj(r.P),pj(r.Q),C.vt,1.7);ln(S,pj(r.B),pj(r.Q),C.hz,1.7);pt(S,pj(r.Q),C.vt,'',2.6);
  tx(S,pj(mul(add(r.P,r.Q),.5)),'l',C.vt,[7,-9]);tx(S,pj(mul(add(r.B,r.Q),.5)),'l′',C.hz,[2,12])}
const arw=(S,a,b,c,w)=>{ln(S,a,b,c,w);const d=nrm2(sub2(b,a)),n=[-d[1],d[0]],k=.32;ln(S,b,[b[0]-d[0]*k+n[0]*k*.55,b[1]-d[1]*k+n[1]*k*.55],c,w);ln(S,b,[b[0]-d[0]*k-n[0]*k*.55,b[1]-d[1]*k-n[1]*k*.55],c,w)};
function refD(S,W,pH,pV){const L=W.L,x=W.ext[0]-2.4,P=[x,Math.max(W.ext[2]+1.2,-2.2),Math.min(W.hw-.6,2.6)],Q=add(P,mul(L,2/(Math.hypot(L[0],L[1])||1)));
  arw(S,pH(P),pH(Q),C.hz,1.8);arw(S,pV(P),pV(Q),C.vt,1.8);ln(S,pH(P),pV(P),A(C.mute,.7),1,'dot');tx(S,pH(Q),'l₁',C.hz,[6,0]);tx(S,pV(Q),'l₂',C.vt,[6,0])}
function sunA(S,W){const[x0,x1,y0,y1]=W.ext,c=[(x0+x1)/2,(y0+y1)/2,0],Rr=Math.max(x1-x0,y1-y0)*.5,Sp=add(c,mul(W.sg,Rr)),E=add(Sp,mul(W.L,Rr*.32));ln(S,Sp,E,C.vt,2.2);pt(S,Sp,C.vt,'sol',6)}
const camD=()=>[Math.sin(cam.yaw)*Math.cos(cam.pitch),-Math.cos(cam.yaw)*Math.cos(cam.pitch),Math.sin(cam.pitch)];
/* vista a l'espai */
function A3(vw,W,v,S,lab,c){const o=stO(v),D=camD(),I=p=>p;
  drawW(S,W,o,I,n=>dot(n,D)>1e-9,{D});
  if(o.rays)raysW(S,W,I,{...o,lab});
  refA(S,W,I);sunA(S,W);
  if(vw==='D'){const[x0,x1]=W.ext;ln(S,[x0,0,0],[x1,0,0],C.ink,2.4);tx(S,[x1,0,0],'LT',C.ink,[8,0]);tx(S,[x0,0,W.hw],'PV',C.hz,[6,12]);tx(S,[x0,W.ext[2],0],'PH',C.hz,[6,-10])}
  if(vw==='C'&&c){const V=V3(c),[x0,x1]=W.ext,zq=Math.max(c.h,...W.sol.flatMap(s=>s.V.map(p=>p[2])))+1;
    [[[x0,0,0],[x1,0,0]],[[x1,0,0],[x1,0,zq]],[[x1,0,zq],[x0,0,zq]],[[x0,0,zq],[x0,0,0]]].forEach(([a,b],i)=>ln(S,a,b,i?A(C.hz,.6):C.ink,i?1.2:2.2));
    ln(S,[x0,0,c.h],[x1,0,c.h],A(C.ink,.7),1.2);tx(S,[x1,0,c.h],'LH',C.ink,[8,0]);tx(S,[x1,0,0],'LT',C.ink,[8,0]);tx(S,[x0,0,zq],'quadre',C.hz,[6,12]);
    ln(S,V,[V[0],V[1],0],A(C.mute,.8),1.1,'dot');ln(S,V,[c.vx,0,c.h],A(C.ink,.6),1.1,1);pt(S,V,C.ink,'V',4.5)}
  return fin3(S)}
/* axonometria ortogonal: isomètrica o dimètrica */
const AXV={iso:{yaw:-45*R,pitch:35.264*R},dim:{yaw:-24*R,pitch:20*R}};
const AXP=w=>{const cy=Math.cos(w.yaw),sy=Math.sin(w.yaw),cp=Math.cos(w.pitch),sp=Math.sin(w.pitch);return p=>{const x=p[0],y=-p[1],z=p[2],x1=x*cy-y*sy,y1=x*sy+y*cy;return[x1,z*cp-y1*sp,y1*cp+z*sp]}};
const AXD=w=>[Math.sin(w.yaw)*Math.cos(w.pitch),-Math.cos(w.yaw)*Math.cos(w.pitch),Math.sin(w.pitch)];
function B_A(W,v,S,lab){const w=AXV[v.vw]||AXV.iso,pj=AXP(w),D=AXD(w),o=stO(v);S.srt=1;drawW(S,W,o,pj,n=>dot(n,D)>1e-9,{D});refA(S,W,pj);if(o.rays)raysW(S,W,pj,{...o,lab});return bnd(S)}
/* dièdric: el PV és el pla y = 0; la projecció vertical és a sobre de la LT i la projecció horitzontal a sota */
const pVd=p=>[p[0],p[2],-p[1]],pHd=p=>[p[0],p[1],p[2]];
function B_D(W,v,S,lab){const o=stO(v);S.srt=1;
  drawW(S,W,o,pVd,n=>n[1]<-1e-9,{D:[0,-1,0]});drawW(S,W,o,pHd,n=>n[2]>1e-9,{D:[0,0,1]});
  const[x0,x1]=W.ext;ln(S,[x0-3.4,0],[x1+.6,0],C.ink,2.2);tx(S,[x1+.6,0],'LT',C.ink,[8,0]);tx(S,[x0,W.hw],'projecció vertical (PV)',C.mute,[4,-11]);tx(S,[x0,W.ext[2]],'projecció horitzontal (PH)',C.mute,[4,12]);
  refD(S,W,pHd,pVd);if(o.rays)raysD(S,W,pHd,pVd,{...o,lab});return bnd(S)}
/* perspectiva cònica: punts de fuga de la llum S i S′ */
function B_C(W,v,S,c,lab){const V=V3(c),pj=p=>{const q=PJ(c,p);return[q[0],q[1],-len(sub(p,V))]},o=stO(v);S.srt=1;
  drawW(S,W,o,pj,(n,p)=>dot(n,sub(V,p))>1e-9,{V});
  const L=W.L,Sv=VP(c,L),Sh=VP(c,[L[0],L[1],0]),near=q=>q&&Math.abs(q[0]-c.vx)<3.2*c.d&&Math.abs(q[1]-c.h)<2.4*c.d,sOk=near(Sv),hOk=near(Sh);
  if(o.rays){const a=o.cast?.5:1;W.lands.forEach((d,i)=>{const P=d.P,Q=d.Q,Pb=[P[0],P[1],0],Qb=[Q[0],Q[1],0];
    ln(S,pj(P),pj(Pb),A(C.gr,.9*a),1.1,'dot');if(Q[2]>1e-6)ln(S,pj(Qb),pj(Q),A(C.gr,.9*a),1.1,'dot');
    ln(S,hOk?[Sh[0],Sh[1],0]:pj(Pb),pj(Qb),A(C.hz,.8*a),1.2);ln(S,sOk?[Sv[0],Sv[1],0]:pj(P),pj(Q),A(C.vt,.8*a),1.2);
    pt(S,pj(Q),C.vt,lab?LB(i)+'ₛ':'',2.6);if(lab)tx(S,pj(P),LB(i),C.ink,[7,-9])})}
  if(o.rays||v.st>=0){if(sOk)pt(S,[Sv[0],Sv[1],0],C.vt,L[1]<0?'S (sol)':'S',4.4);if(hOk)pt(S,[Sh[0],Sh[1],0],C.hz,'S′',4)}
  const b=bnd(S,.4);if(v.pp==='a'&&W.sol[0]){const Vv=W.sol[0].V;[sub(Vv[1],Vv[0]),sub(Vv[3],Vv[0])].forEach((u,i)=>{const F=VP(c,u[1]<0?mul(u,-1):u);if(F&&F[0]>b[0]&&F[0]<b[1])pt(S,[F[0],F[1],0],C.mute,'F'+(i?'₂':'₁'),3.6)})}ln(S,[b[0],0,0],[b[1],0,0],C.ink,1.8,0,1);ln(S,[b[0],c.h,0],[b[1],c.h,0],C.ink,1.2);tx(S,[b[1],0,0],'LT',C.ink,[8,0]);tx(S,[b[1],c.h,0],'LH',C.ink,[8,0]);
  return[b[0]-.4,b[1]+1.6,b[2]-.4,b[3]+.4]}
const SO=W=>[['Sol: azimut en projecció horitzontal',Math.round(((W.az%360)+360)%360)+'°'],['Altura del sol',fmt(W.al,Math.abs(W.al-Math.round(W.al))<1e-6?0:1)+'°'],['Ombra d’un pal d’1 m',fmt(1/Math.tan(W.al*R),2)+' m']];

