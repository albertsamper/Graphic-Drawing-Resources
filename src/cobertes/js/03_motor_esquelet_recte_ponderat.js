/* ---------- motor: esquelet recte ponderat ----------
   Cada ràfec i avança cap a dins a velocitat w = 1/tan α (horitzontal per metre de pujada),
   de manera que el temps del front d'ones és directament la cota. Un pla vertical té w = 0: no es mou. */
function skel(loops,W){const big=loops.reduce((m,P,i)=>Math.abs(sA(P))>Math.abs(sA(loops[m]))?i:m,0),E=[],AR=[],Q=[];
  const Ls=loops.map((P,i)=>{const n=P.length;return(i===big)===(sA(P)>0)?{P,ix:P.map((_,k)=>k)}:{P:P.slice().reverse(),ix:P.map((_,k)=>(2*n-2-k)%n)}});
  Ls.forEach((o,li)=>o.P.forEach((p,i)=>{const q=o.P[(i+1)%o.P.length],d=nrm2(sub2(q,p)),n=[-d[1],d[0]],oi=o.ix[i],tg=W?W[li][oi]:1;E.push({a:p,b:q,d,n,c:dot2(n,p),tg,w:tg>0?1/tg:0,li,oi})}));
  const Pt=(w,t)=>[w.o[0]+w.v[0]*(t-w.t),w.o[1]+w.v[1]*(t-w.t)];
  const mk=(o,t,ei,eo)=>{const a=E[ei],b=E[eo],det=a.n[0]*b.n[1]-a.n[1]*b.n[0],cr=a.d[0]*b.d[1]-a.d[1]*b.d[0];let v=[0,0],ap=0;
    if(Math.abs(det)<1e-7){if(dot2(a.n,b.n)>0)v=mul2(a.n,(a.w+b.w)/2);else ap=1}else v=[(a.w*b.n[1]-b.w*a.n[1])/det,(b.w*a.n[0]-a.w*b.n[0])/det];return{o,t,ei,eo,v,ap,rf:cr<-1e-7}};
  let t=0,id=0;const die=w=>{const p=Pt(w,t);if(d2(p,w.o)<1e-7||dot2(E[w.ei].n,E[w.eo].n)>1-1e-9)return;const wl=!E[w.ei].w||!E[w.eo].w;AR.push({p:[w.o[0],w.o[1],w.t],q:[p[0],p[1],t],ty:wl?3:w.rf?2:1})};
  const rep=(Lp,i,j,w)=>{if(j===0){Lp.pop();Lp[0]=w}else Lp.splice(i,2,w)};
  let LL=Ls.map(o=>{const P=o.P,m=P.length,r=P.map((p,i)=>mk(p,0,id+(i+m-1)%m,id+i));id+=m;return r});
  const clean=()=>{for(let g=0;g<999;g++){let ch=0;
    for(let li=0;li<LL.length&&!ch;li++){const Lp=LL[li],n=Lp.length;
      if(n<3){if(n===2){const a=Pt(Lp[0],t),b=Pt(Lp[1],t);if(d2(a,b)>1e-7)AR.push({p:[a[0],a[1],t],q:[b[0],b[1],t],ty:0})}Lp.forEach(die);LL.splice(li,1);ch=1;break}
      for(let i=0;i<n&&!ch;i++){const j=(i+1)%n,a=Lp[i],b=Lp[j];if(d2(Pt(a,t),Pt(b,t))<1e-7){die(a);die(b);rep(Lp,i,j,mk(Pt(a,t),t,a.ei,b.eo));ch=1}}
      for(let i=0;i<n&&!ch;i++){const w=Lp[i];if(!w.ap)continue;const pi=(i+n-1)%n,qi=(i+1)%n,p=Lp[pi],q=Lp[qi],X=Pt(w,t),Yp=Pt(p,t),Yq=Pt(q,t);
        if(d2(Yp,X)<=d2(Yq,X)){AR.push({p:[X[0],X[1],t],q:[Yp[0],Yp[1],t],ty:0});die(p);rep(Lp,pi,i,mk(Yp,t,p.ei,w.eo))}
        else{AR.push({p:[X[0],X[1],t],q:[Yq[0],Yq[1],t],ty:0});die(q);rep(Lp,i,qi,mk(Yq,t,w.ei,q.eo))}ch=1}}
    if(!ch)return}};
  for(let it=0;it<900;it++){clean();if(!LL.length)break;let b={t:Infinity};
    LL.forEach((Lp,li)=>Lp.forEach((a,i)=>{const c=Lp[(i+1)%Lp.length],d=E[a.eo].d,l=dot2(sub2(Pt(c,t),Pt(a,t)),d),r=dot2(sub2(c.v,a.v),d);if(r<-1e-12){const te=Math.max(t,t-l/r);if(te<b.t)b={t:te,k:0,li,i}}}));
    LL.forEach((Lp,li)=>Lp.forEach((w,i)=>{if(!w.rf)return;LL.forEach((L2,lj)=>L2.forEach((c,j)=>{const e=E[c.eo];if(c.eo===w.ei||c.eo===w.eo)return;const den=dot2(e.n,w.v)-e.w;if(den>-1e-12)return;
      const T=(e.c-dot2(e.n,w.o)+dot2(e.n,w.v)*w.t)/den;if(T<t-1e-9||T>=b.t)return;const X=Pt(w,T),A0=Pt(c,T),B0=Pt(L2[(j+1)%L2.length],T),Ll=dot2(sub2(B0,A0),e.d),s=dot2(sub2(X,A0),e.d);
      if(Ll<-1e-9||s<-1e-6||s>Ll+1e-6)return;b={t:Math.max(t,T),k:1,li,i,lj,j}}))}));
    if(!isFinite(b.t))break;
    if(b.t>t+1e-12){LL.forEach(Lp=>Lp.forEach((a,i)=>{const c=Lp[(i+1)%Lp.length],a0=Pt(a,t),c0=Pt(c,t),a1=Pt(a,b.t),c1=Pt(c,b.t);Q.push({e:a.eo,P:[[a0[0],a0[1],t],[c0[0],c0[1],t],[c1[0],c1[1],b.t],[a1[0],a1[1],b.t]]})}));t=b.t}
    if(b.k===0){const Lp=LL[b.li],j=(b.i+1)%Lp.length,a=Lp[b.i],c=Lp[j];die(a);die(c);rep(Lp,b.i,j,mk(Pt(a,t),t,a.ei,c.eo))}
    else{const L1=LL[b.li],w=L1[b.i],L2=LL[b.lj],c=L2[b.j],X=Pt(w,t);die(w);const w1=mk(X,t,w.ei,c.eo),w2=mk(X,t,c.eo,w.eo);
      if(b.li===b.lj){const n=L1.length,A1=[w1],B1=[w2];for(let k=(b.j+1)%n;k!==b.i;k=(k+1)%n)A1.push(L1[k]);for(let k=(b.i+1)%n;k!==(b.j+1)%n;k=(k+1)%n)B1.push(L1[k]);LL.splice(b.li,1,A1,B1)}
      else{const n1=L1.length,n2=L2.length,M=[w1];for(let k=1;k<=n2;k++)M.push(L2[(b.j+k)%n2]);M.push(w2);for(let k=1;k<n1;k++)M.push(L1[(b.i+k)%n1]);LL=LL.filter((_,k)=>k!==b.li&&k!==b.lj);LL.push(M)}}}
  return{E,AR,Q,left:LL.length}}
/* de l'esquelet a la coberta: vessants triangulats, arestes, ràfecs i comprovació */
function roofG(L,W,lab){const{E,AR,Q,left}=skel(L,W),Rr=[],WF=[];
  Q.forEach(q=>{const e=E[q.e];if(!e.w){if(Math.abs(q.P[2][2]-q.P[1][2])>1e-9&&(d2(q.P[0],q.P[1])>1e-7||d2(q.P[2],q.P[3])>1e-7))WF.push({P:q.P,e:q.e});return}
    [[0,1,2],[0,2,3]].forEach(ix=>{const t=ix.map(i=>q.P[i]);if(len(cross(sub(t[1],t[0]),sub(t[2],t[0])))>1e-9)Rr.push({t,n:e.n,tg:e.tg,e:q.e})})});
  const all=L.flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]),ars=L.map(P=>Math.abs(sA(P))).sort((a,b)=>b-a),ar=ars.reduce((s,a,i)=>i?s-a:a,0);
  const ps=Rr.reduce((s,r)=>s+sA(r.t),0),pa=Rr.reduce((s,r)=>s+Math.abs(sA(r.t)),0),hm=Math.max(0,...AR.map(a=>Math.max(a.p[2],a.q[2])));
  const tgs=E.filter(e=>e.w).map(e=>e.tg),uni=tgs.every(x=>Math.abs(x-tgs[0])<1e-9),wl=E.some(e=>!e.w);
  const eq=[.25,.5,1,2,5].reduce((m,c)=>hm/c>=2.5?c:m,.25);
  const ev=E.map(e=>({p:[e.a[0],e.a[1],0],q:[e.b[0],e.b[1],0],n:e.n,tg:e.w?e.tg:0,li:e.li,oi:e.oi,lb:(lab&&e.li===0&&lab[e.oi]?lab[e.oi]+' · ':'')+(e.w?slopeTxt(e.tg):'pla vertical')}));
  return{R:Rr,WF,cr:mergeSeg(AR),b1:AR.filter(a=>a.p[2]<1e-9),ev,hm,eq,uni,wl,tg0:tgs[0]||1,b:[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)],ar,L,np:L.length-1,
    ok:!left&&Math.abs(ps-ar)<1e-3*ar&&Math.abs(pa-ar)<1e-3*ar&&AR.length>0}}
const rcol=r=>mix(C.f3,C.f2,Math.max(0,Math.min(1,.15+.85*dot(nrm([-r.n[0]*r.tg,-r.n[1]*r.tg,1]),LF))));
/* projecció vertical des de +y: un punt és ocult si algun vessant més proper és més alt */
function occY(T,p){for(const t of T){const pr=[];for(let e=0;e<3;e++){const a=t[e],b=t[(e+1)%3];if(a[0]!==b[0]&&(a[0]-p[0])*(b[0]-p[0])<=0){const u=(p[0]-a[0])/(b[0]-a[0]);pr.push([a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u])}}
  if(pr.length<2)continue;pr.sort((a,b)=>a[0]-b[0]);const[y0,z0]=pr[0],[y1,z1]=pr[pr.length-1],lo=p[1]+.02;if(y1<=lo)continue;const zl=y0>=lo?z0:z0+(z1-z0)*(lo-y0)/(y1-y0||1);if(Math.max(zl,z1)>p[2]+1e-3)return 1}return 0}
function alzT(G){if(G.al)return G.al;const T=G.R.map(r=>r.t),o=[];
  G.cr.forEach(e=>{const D=sub(e.q,e.p),K=Math.max(2,Math.ceil(len(D)/.08));let c=null;for(let i=0;i<K;i++){const vis=occY(T,add(e.p,mul(D,(i+.5)/K)))?0:1;if(c&&c.v===vis)c.t1=(i+1)/K;else{if(c)o.push(c);c={e,D,v:vis,t0:i/K,t1:(i+1)/K}}}o.push(c)});
  return G.al=o.map(c=>({a:add(c.e.p,mul(c.D,c.t0)),b:add(c.e.p,mul(c.D,c.t1)),v:c.v,ty:c.e.ty}))}

