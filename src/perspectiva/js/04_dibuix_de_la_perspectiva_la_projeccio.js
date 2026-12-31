/* ---------- dibuix de la perspectiva, la projecció horitzontal i l'espai ---------- */
function pic(S,M,c,o={}){const vs=V3(c);
  M.pc.forEach(q=>{if(dot(q.n,sub(vs,q.p[0]))<=1e-6)return;const ce=mul(q.p.reduce((s,p)=>add(s,p),[0,0,0]),1/q.p.length);
    let f=q.r?RFc(q.n):FT(q.n);if(o.hl){const h=o.hl(q);if(h)f=mix(f,h,.5)}
    S.P.push({p:q.p.map(p=>{const r=PJ(c,p);return[r[0],r[1],-len(sub(ce,vs))]}),f,s:C.ink,w:o.w||1.7,fl:q.fl})});S.srt=1}
function planP(S,M,PL){M.pc.filter(q=>q.n[2]>.15).forEach(q=>{const z=q.p.reduce((s,p)=>s+p[2],0)/q.p.length;S.P.push({p:q.p.map(p=>[...PL(p),100+z]),f:q.r?mix(C.panel,C.f2,.75):mix(C.panel,C.obj,.9),s:C.ink,w:1.5,fl:q.fl})});
  M.vs.forEach(([a,b])=>ln(S,PL(a),PL(b),C.ink,1.3,1));
  M.lab.forEach(l=>tx(S,PL(l.p),'+'+fl(l.z),l.rf?C.vt:C.ink,[0,0],'center'));S.srt=1}
function lay(M,c,fr){const img=M.pc.flatMap(q=>q.p.map(p=>PJ(c,p))),zt=Math.max(c.h,...img.map(p=>p[1]))+1.6,G=c.d+zt+.8,
    F=fr?[[c.vx,c.h],[c.vx-c.d,c.h],[c.vx+c.d,c.h]]:[VP(c,M.u1),VP(c,M.u2)],FN=fr?['P','D₁','D₂']:['F₁','F₂'],
    tr=fr?[TR(M.X,[0,0,0])[0]+M.X.Dp]:[],
    xs=[...(M.X.W>11?[TR(M.X,[0,0,0])[0]-3.2]:[]),...M.pc.flatMap(q=>q.p.map(p=>p[0])),...img.map(p=>p[0]),c.vx,...F.map(f=>f[0]),...tr.map(x=>Math.max(c.vx-2.2*c.d,Math.min(c.vx+2.2*c.d,x)))],ym=Math.max(...M.pc.flatMap(q=>q.p.map(p=>p[1])));
  return{img,G,F,FN,x0:Math.min(...xs)-1.2,x1:Math.max(...xs)+1.2,ym,y0:Math.min(-1.2,...img.map(p=>p[1]-1)),y1:G+ym+1.3}}
const trc=s=>{const d=nrm(sub(s.b,s.a));return Math.abs(d[1])<1e-6?null:{T:add(s.a,mul(d,-s.a[1]/d[1])),d}};
/* full de construcció: projecció horitzontal a dalt (amb V i la traça del quadre) i perspectiva a sota (LT i LH) */
function sheet(S,M,c,o){const gen=!!o.gen,st=gen?Math.max(0,o.st-1):o.st,q=!gen||o.st>=1,envP=gen?o.st>=1:st>=2,fr=o.fr,L=lay(M,c,fr),{G,F,FN,x0,x1}=L,PL=p=>[p[0],G+p[1]],vs=V3(c),Vp=PL(vs),uL=st>=3?1:0;
  planP(S,M,PL);
  if(q){ln(S,[x0,G],[x1,G],C.ink,1.8);tx(S,[x0,G],gen?'traça del quadre, per l’aresta A':'traça del quadre',C.mute,gen?[2,13]:[2,-12]);
    ln(S,Vp,[c.vx,G],A(C.mute,.8),1.1,'dot');tx(S,[c.vx,G-c.d/2],'d = '+fl(c.d)+' m',C.mute,[7,0])}
  else{const ar=Math.min(c.d*.45,4),tp=[Vp[0],Vp[1]+ar];ln(S,Vp,tp,C.ink,2);ln(S,tp,[tp[0]-.35,tp[1]-.6],C.ink,2);ln(S,tp,[tp[0]+.35,tp[1]-.6],C.ink,2);tx(S,tp,'direcció de la mirada',C.ink,[8,0])}
  pt(S,Vp,C.vt,'V',4.6);
  ln(S,[x0,0],[x1,0],C.ink,1.8);tx(S,[x1,0],'LT',C.ink,[8,0]);ln(S,[x0,c.h],[x1,c.h],C.ink,1.2);tx(S,[x1,c.h],'LH',C.ink,[8,0]);
  const hx=x0+.4;if(c.h>.3){ln(S,[hx,0],[hx,c.h],C.mute,1.2);[0,c.h].forEach(z=>ln(S,[hx-.25,z],[hx+.25,z],C.mute,1.2));tx(S,[hx,c.h/2],'h = '+fl(c.h)+' m',C.mute,[7,0])}
  if(st>=1){F.forEach((f,k)=>{ln(S,Vp,[f[0],G],A(C.vt,.85),1.3,0,uL);ln(S,[f[0],G],f,A(C.vt,.5),1.1,1,uL);pt(S,f,C.vt,FN[k],4.2)});if(!fr)pt(S,[c.vx,c.h],C.ink,'P',3.4)}
  /* mètode del prisma envolupant: l'aresta vertical A (o la cara davantera, en la frontal) és sobre el quadre i és en veritable magnitud */
  const K=envK(M),E=K.L,A0=E(0,0),Ap=[A0[0],0],P0=[c.vx,c.h],D1=[c.vx-c.d,c.h],F1=fr?P0:VP(c,M.u1),F2=fr?P0:VP(c,M.u2),cn=[E(0,0),E(K.W,0),E(K.W,K.D),E(0,K.D)],
    drop=(Q,u)=>{const r=PJ(c,Q);ln(S,Vp,PL(Q),A(C.hz,.5),1);ln(S,[r[0],G],r,A(C.mute,.6),1,'dot',u);return r};
  if(q)pt(S,PL(A0),C.acc,'A',3.4);
  if(envP)cn.forEach((p,i)=>ln(S,PL(p),PL(cn[(i+1)%4]),C.acc,1.4,1));
  if(st>=2){
    if(fr){const m=A0[0]+K.D;ln(S,Ap,P0,A(C.acc,.5),1,0,uL);ln(S,[cn[1][0],0],P0,A(C.acc,.5),1,0,uL);ln(S,[m,0],D1,A(C.vt,.5),1,1,uL);ln(S,PL(cn[3]),PL([m,0]),A(C.vt,.45),1,'dot');pt(S,[m,0],A(C.vt,.85),'',2.5)}
    else{drop(cn[1],uL);drop(cn[3],uL);ln(S,Ap,F1,A(C.acc,.5),1,0,uL);ln(S,Ap,F2,A(C.acc,.5),1,0,uL);ln(S,PJ(c,cn[1]),F2,A(C.acc,.35),1,0,uL);ln(S,PJ(c,cn[3]),F1,A(C.acc,.35),1,0,uL)}
    [0,K.Hx].forEach(z=>{const q=cn.map(p=>PJ(c,[p[0],p[1],z]));q.forEach((p,i)=>ln(S,p,q[(i+1)%4],A(C.acc,.9),1.4,1,uL))});
    [1,2,3].forEach(i=>ln(S,PJ(c,cn[i]),PJ(c,[cn[i][0],cn[i][1],K.Hx]),A(C.acc,.9),1.4,1,uL));
    ln(S,Ap,[A0[0],K.Hx],C.acc,3.2);K.lv.forEach(z=>{ln(S,[A0[0]-.2,z],[A0[0]+.2,z],C.acc,2);tx(S,[A0[0],z],'+'+fl(z),C.acc,[-9,0],'right')});
    pt(S,Ap,C.acc,'A',3.6);tx(S,[A0[0],K.Hx],'veritable magnitud',C.acc,[8,-12])}
  if(st>=3){const iu=[...new Set(K.N.map(n=>n.u))].filter(u=>u>1e-9&&u<K.W-1e-9),iv=[...new Set(K.N.map(n=>n.v))].filter(v=>v>1e-9&&v<K.D-1e-9);
    if(fr){iu.forEach(u=>{const p=E(u,0);ln(S,[p[0],0],PJ(c,E(u,K.D)),A(C.acc,.5),1,0,1);pt(S,[p[0],0],A(C.acc,.9),'',2.3)});
      iv.forEach(v=>{const m=A0[0]+v,a=PJ(c,E(0,v));ln(S,[m,0],a,A(C.vt,.45),1,1,1);ln(S,PL(E(0,v)),PL([m,0]),A(C.vt,.35),1,'dot');pt(S,[m,0],A(C.vt,.85),'',2.3);ln(S,a,PJ(c,E(K.W,v)),A(C.acc,.5),1,0,1)})}
    else{iu.forEach(u=>{const a=drop(E(u,0),1);ln(S,a,PJ(c,E(u,K.D)),A(C.acc,.5),1,0,1);pt(S,a,A(C.acc,.9),'',2.3)});
      iv.forEach(v=>{const a=drop(E(0,v),1);ln(S,a,PJ(c,E(K.W,v)),A(C.acc,.5),1,0,1);pt(S,a,A(C.acc,.9),'',2.3)})}
    M.seg.forEach(s=>ln(S,PJ(c,s.a),PJ(c,s.b),C.ink,2.2,0,uL))}
  if(st>=4){pic(S,M,c);
    K.N.forEach(n=>{const top=Math.max(...n.hs);ln(S,PJ(c,E(n.u,n.v,0)),PJ(c,E(n.u,n.v,top)),A(C.acc,.55),1.2);
      if(n.v>1e-9)ln(S,PJ(c,E(0,n.v,0)),PJ(c,E(0,n.v,top)),A(C.acc,.35),1,'dot');
      n.hs.forEach(z=>{const a=[A0[0],z],q=PJ(c,E(0,n.v,z)),e=PJ(c,E(n.u,n.v,z));if(n.v>1e-9)ln(S,a,q,A(C.acc,.4),1);if(n.u>1e-9)ln(S,q,e,A(C.acc,.4),1);pt(S,e,A(C.acc,.9),'',1.8)})});
    ln(S,Ap,[A0[0],K.Hx],C.acc,3.2)}
  return[x0,x1+2.2,L.y0,L.y1]}
function nodes(X){const g=(i,j)=>i>=0&&j>=0&&i<X.W&&j<X.Dp?X.Hm[i][j]:0,N=[];
  for(let i=0;i<=X.W;i++)for(let j=0;j<=X.Dp;j++){const a=g(i-1,j-1),b=g(i,j-1),c=g(i-1,j),d=g(i,j);if((a===b&&c===d)||(a===c&&b===d))continue;N.push({u:i,v:j,hs:[...new Set([a,b,c,d].filter(h=>h>0))].sort((x,y)=>x-y)})}
  if(X.vd&&X.vd.length){const t=(i,j)=>i>=0&&j>=0&&i<X.W&&j<X.Dp?vTop(X,i,j):0;for(let i=0;i<=X.W;i++)for(let j=0;j<=X.Dp;j++){const a=t(i-1,j-1),b=t(i,j-1),c=t(i-1,j),d=t(i,j);if((a===b&&c===d)||(a===c&&b===d))continue;N.push({u:i,v:j,hs:[Math.max(a,b,c,d)]})}}
  rfs(X).forEach(rf=>{const z=ridgeZ(rf);if(rf.k==='p')N.push({u:(rf.x0+rf.x1)/2,v:(rf.y0+rf.y1)/2,hs:[z],r:1});else if(rf.ax==='x'){const m=(rf.y0+rf.y1)/2;N.push({u:rf.x0,v:m,hs:[z],r:1},{u:rf.x1,v:m,hs:[z],r:1})}else{const m=(rf.x0+rf.x1)/2;N.push({u:m,v:rf.y0,hs:[z],r:1},{u:m,v:rf.y1,hs:[z],r:1})}});
  return N}
const envK=M=>{const X=M.X,N=nodes(X);return{L:(u,v,z=0)=>TR(X,[u,v,z]),W:X.W,D:X.Dp,Hx:M.Hx,N,lv:[...new Set(N.flatMap(n=>n.hs).concat([M.Hx]))].sort((a,b)=>a-b)}};
/* vista del quadre sol */
function qbase(S,c,x0,x1,noP){ln(S,[x0,0],[x1,0],C.ink,1.8);tx(S,[x1,0],'LT',C.ink,[8,0]);ln(S,[x0,c.h],[x1,c.h],C.ink,1.2);tx(S,[x1,c.h],'LH',C.ink,[8,0]);if(!noP)pt(S,[c.vx,c.h],C.ink,'P',3.4)}
const arcL=(S,ce,p0,p1,col,w,d)=>{const r=d2(ce,p0),a0=Math.atan2(p0[1]-ce[1],p0[0]-ce[0]);let da=Math.atan2(p1[1]-ce[1],p1[0]-ce[0])-a0;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;const n=48;for(let i=0;i<n;i++){const a=a0+da*i/n,b=a0+da*(i+1)/n;ln(S,[ce[0]+r*Math.cos(a),ce[1]+r*Math.sin(a)],[ce[0]+r*Math.cos(b),ce[1]+r*Math.sin(b)],col,w,d)}};
const circ=(S,ce,r,col,w,d)=>{const n=64;for(let i=0;i<n;i++){const a=TAU*i/n,b=TAU*(i+1)/n;ln(S,[ce[0]+r*Math.cos(a),ce[1]+r*Math.sin(a)],[ce[0]+r*Math.cos(b),ce[1]+r*Math.sin(b)],col,w,d)}};
const lineB=(S,p,q,b,col,w,d)=>{if(Math.abs(q[0]-p[0])<1e-9){ln(S,[p[0],b[2]],[p[0],b[3]],col,w,d);return}const m=(q[1]-p[1])/(q[0]-p[0]),y=x=>p[1]+m*(x-p[0]);ln(S,[b[0],y(b[0])],[b[1],y(b[1])],col,w,d)};
/* l'espai: geometral, quadre, LT, LH, V, P, l'objecte i la seva imatge sobre el quadre */
function scene3(S,M,c,o={}){const vs=V3(c),P=M?M.pc.flatMap(q=>q.p):[],img=P.map(p=>PJ(c,p)),xs=[...P.map(p=>p[0]),...img.map(p=>p[0]),c.vx-3,c.vx+3,...(o.qx||[])],
    qx0=Math.min(...xs)-1.2,qx1=Math.max(...xs)+1.2,qz=Math.max(c.h,...P.map(p=>p[2]),...img.map(p=>p[1]),...(o.qz||[]))+1.2,yb=Math.max(4,o.yb||0,...P.map(p=>p[1]))+1.5;
  pg(S,[[qx0,-c.d-1.5,0],[qx1,-c.d-1.5,0],[qx1,yb,0],[qx0,yb,0]],A(C.ink,.035),A(C.ink,.12),1,1);
  if(!o.noQ){pg(S,[[qx0,0,0],[qx1,0,0],[qx1,0,qz],[qx0,0,qz]],A(C.hz,.06),A(C.hz,.45),1.2,1);
  ln(S,[qx0,0,0],[qx1,0,0],C.ink,2.2);tx(S,[qx1,0,0],'LT',C.ink,[8,4]);ln(S,[qx0,0,c.h],[qx1,0,c.h],C.ink,1.3);tx(S,[qx1,0,c.h],'LH',C.ink,[8,0]);tx(S,[qx0,0,qz],'quadre',C.hz,[6,12])}
  ln(S,vs,[c.vx,-c.d,0],C.mute,1.2,'dot');if(!o.noQ){ln(S,vs,[c.vx,0,c.h],A(C.ink,.7),1.2,1);pt(S,[c.vx,0,c.h],C.ink,'P',3.4)}else{ln(S,vs,add(vs,[0,Math.min(c.d*.45,4),0]),C.ink,2);tx(S,add(vs,[0,Math.min(c.d*.45,4),0]),'mirada',C.ink,[6,0])}pt(S,vs,C.vt,'V',5);
  if(M){M.pc.forEach(q=>{const g=pg(S,q.p,q.r?RFc(q.n):FT(q.n),C.ink,1.3);g.fl=q.fl});
    if(o.img)M.pc.filter(q=>dot(q.n,sub(vs,q.p[0]))>1e-6).map(q=>({q,d:len(sub(mul(q.p.reduce((s,p)=>add(s,p),[0,0,0]),1/q.p.length),vs))})).sort((a,b)=>b.d-a.d).forEach(({q})=>{const g=pg(S,q.p.map(p=>{const r=PJ(c,p);return[r[0],0,r[1]]}),A(mix(q.r?RFc(q.n):FT(q.n),C.hz,.4),.72),C.hz,1.1,2);g.fl=q.fl});
    if(o.rays)M.vtx.forEach(({p,H})=>[p,[p[0],p[1],H]].forEach(q=>ln(S,vs,q,A(C.hz,.42),1)))}}

