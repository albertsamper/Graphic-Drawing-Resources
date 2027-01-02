/* ---------- poliedres: posició amb la secció principal frontal ---------- */
function POLS(k,a){return memo('pols|'+k+'|'+a,()=>{let V=RPV[k].map(p=>p.slice());let e=1e9;V.forEach((p,i)=>V.forEach((q,j)=>{if(j>i)e=Math.min(e,len(sub(p,q)))}));V=V.map(p=>mul(p,a/e));
  const B0=SOL(V),E0=B0.E[0];let n=nrm(cross(E0.a,E0.b)),w=null;
  if(k==='O'){const a0=V[0],P2=V.filter(p=>Math.abs(dot(p,a0))<1e-6),b=P2[0],c=P2.find(p=>Math.abs(dot(p,b))<1e-6);n=nrm(sub(b,c));w=nrm(a0)}
  const ok=w2=>Math.abs(dot(w2,n))<1e-6;if(!w)B0.F.forEach(f=>{if(!w&&ok(f.n))w=f.n});if(!w)V.forEach(p=>{const u=nrm(p);if(!w&&ok(u))w=u});if(!w)B0.E.forEach(ed=>{const u=nrm(lerp(ed.a,ed.b,.5));if(!w&&ok(u))w=u});if(!w)w=nrm(cross(n,[1,0,0]));
  const t=cross(n,w),M=p=>[dot(p,t),-dot(p,n),-dot(p,w)],V1=V.map(M),zm=Math.min(...V1.map(p=>p[2])),ym=Math.max(...V1.map(p=>p[1])),sh=[0,-ym-.9,-zm],V2=V1.map(p=>add(p,sh)),B=SOL(V2),yc=sh[1];
  const sec=secPl(B,[0,1,0],yc),LF2=nrm([-.35,-1,.55]),f=B.F.slice().sort((x,y)=>dot(y.n,LF2)-dot(x.n,LF2))[0],ed={a:f.p[0],b:f.p[1]};
  let dh=180;B.E.forEach(x=>{const fs=B.F.filter(g=>g.p.some(p=>len(sub(p,x.a))<1e-6)&&g.p.some(p=>len(sub(p,x.b))<1e-6));if(fs.length===2)dh=Math.min(dh,180-Math.acos(Math.max(-1,Math.min(1,dot(fs[0].n,fs[1].n))))/R)});
  return{B,yc,sec,f,e:ed,vx:f.p[1],dh,fc:{T:'4 triangles',C:'6 quadrats',O:'8 triangles',D:'12 pentàgons',I:'20 triangles'}[k],fv:{T:3,C:3,O:4,D:3,I:5}[k],
    sn:{T:'Triangle isòsceles',C:'Rectangle',O:'Rombe',D:'Hexàgon',I:'Hexàgon'}[k],si:secInfo(B,sec,a),bx:box(V2,1.2)}})}
/* desenvolupament del poliedre triat: una cara queda sobre el PH i les altres giren al voltant de les arestes */
const PLF=(k,a)=>memo('plf|'+k+a,()=>{let e=1e9;const V0=RPV[k];V0.forEach((p,i)=>V0.forEach((q,j)=>{if(j>i)e=Math.min(e,len(sub(p,q)))}));let F=hull3(V0.map(p=>mul(p,a/e))).map(p=>({p,n:newell(p)}));const q=rot3(F[0].n,[0,0,-1]);F=F.map(f=>({p:f.p.map(q),n:q(f.n)}));const z=Math.min(...F.flatMap(f=>f.p.map(p=>p[2]))),ed=sub(F[0].p[1],F[0].p[0]),t=-Math.atan2(ed[1],ed[0]),r=p=>rotAx(p,[0,0,0],[0,0,1],t);return F.map(f=>({p:f.p.map(p=>r([p[0],p[1],p[2]-z])),n:r(f.n)}))});
const DESN=k=>memo('des|'+k,()=>{const F=PLF(k,1),N=NETT('pl1'+k,F),f=UNF(N,1).flatMap(q=>q.p),m=i=>(Math.min(...f.map(p=>p[i]))+Math.max(...f.map(p=>p[i])))/2,o=[-m(0),-m(1),0],ev=[0,.25,.5,.75,1].flatMap(t=>UNF(N,t).flatMap(q=>q.p)).map(p=>add(p,o));return{N,o,ev,ar:F.reduce((s,q)=>s+parea(q.p),0)}});
const DESU=(k,a,t)=>{const D=DESN(k);return UNF(D.N,t).map(f=>({...f,p:f.p.map(p=>mul(add(p,D.o),a))}))};
function DES3(S,v){const D=DESN(v.pk),a=v.a,E=D.ev.map(p=>mul(p,a)),b=[0,1].map(i=>[Math.min(...E.map(p=>p[i]))-.15*a,Math.max(...E.map(p=>p[i]))+.15*a]),U=DESU(v.pk,a,v.d/100);
  pg(S,[[b[0][0],b[1][0],0],[b[0][1],b[1][0],0],[b[0][1],b[1][1],0],[b[0][0],b[1][1],0]],A(mix(C.panel,C.mute,.35),.35),A(C.mute,.4),1,1);tx(S,[b[0][0],b[1][0],0],'PH',C.mute,[10,-6]);
  E.forEach(p=>pt(S,p,'rgba(0,0,0,0)','',0));drwU(S,U);pg(S,U[D.N.ord[0]].p,A(C.acc,.16),C.acc,2.4,2)}
function DES2(S,v){const D=DESN(v.pk),U=DESU(v.pk,v.a,1),q=p=>[p[0],p[1]],r=D.N.ord[0];U.forEach((f,i)=>{if(i!==r)pg(S,f.p.map(q),pcol(f.m,LF),C.ink,1.5)});const B=U[r].p.map(q);pg(S,B,pcol(U[r].m,LF),null);pg(S,B,A(C.acc,.3),C.acc,2.6,2);
  tx(S,[B.reduce((s,p)=>s+p[0],0)/B.length,B.reduce((s,p)=>s+p[1],0)/B.length],'base',C.ink,[0,4],'center');
  let e=null;U.forEach(f=>f.p.forEach((p,i)=>{const s=f.p[(i+1)%f.p.length],y=(p[1]+s[1])/2;if(!e||y<e.y-1e-6||(y<e.y+1e-6&&p[0]+s[0]>2*e.x)){const x=(p[0]+s[0])/2,c=f.p.reduce((a,q)=>add2(a,mul2(q,1/f.p.length)),[0,0]);e={x,y,p,s,u:nrm2(sub2([x,y],c))}}}));ln(S,q(e.p),q(e.s),C.acc,2.8);tx(S,[e.x,e.y],'aresta '+f2(v.a)+' m',C.acc,[e.u[0]*12,4-e.u[1]*18],e.u[0]<-.3?'right':e.u[0]>.3?'left':'center');
  const Y=U.flatMap(f=>f.p.map(p=>p[1])),X=U.flatMap(f=>f.p.map(p=>p[0]));tx(S,[(Math.min(...X)+Math.max(...X))/2,Math.max(...Y)],'desenvolupament en VM',C.acc,[0,-18],'center')}
/* què és cada costat i cada diagonal de la secció principal */
function secInfo(B,P,a){const ex=(p,q)=>len(sub(p,q))<1e-6,isV=p=>B.V.some(v=>ex(v,p)),isM=p=>B.E.some(e=>ex(lerp(e.a,e.b,.5),p)),onF=p=>B.F.filter(f=>Math.abs(dot(f.n,p)-dot(f.n,f.p[0]))<1e-6),c=cen(B.V),n=P.length;
  const kind=(p,q,diag)=>{const L=len(sub(q,p));if(!diag&&B.E.some(e=>(ex(e.a,p)&&ex(e.b,q))||(ex(e.a,q)&&ex(e.b,p))))return'aresta';const fp=onF(p),cf=onF(q).some(f=>fp.includes(f)),vp=isV(p),vq=isV(q),mp=isM(p),mq=isM(q);
    if(cf){if(vp&&vq)return'diagonal de cara';if((vp&&mq)||(mp&&vq))return'altura de cara';if(mp&&mq&&fp.length===2)return'a/2';return'corda de cara'}
    if(vp&&vq)return'diagonal principal';if(mp&&mq)return Math.abs(L-a)<1e-6?'igual a l’aresta':'entre arestes oposades';return'diagonal'};
  const S=P.map((p,i)=>{const q=P[(i+1)%n];return{p,q,t:kind(p,q,0),L:len(sub(q,p))}}),D=[];
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const p=P[i],q=P[j],d=sub(q,p),t=dot(sub(c,p),d)/dot(d,d);if(t<1e-6||t>1-1e-6||len(sub(add(p,mul(d,t)),c))>1e-6)continue;D.push({p,q,t:kind(p,q,1),L:len(d)})}
  const cnt=L=>{const m={};L.forEach(s=>m[s.t]=(m[s.t]||0)+1);return Object.entries(m).map(([t,k])=>k+' × '+t).join(' + ')};return{S,D,cs:cnt(S),cd:cnt(D)}}

