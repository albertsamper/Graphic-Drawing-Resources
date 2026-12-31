/* ---------- poliedres: posició amb la secció principal frontal ---------- */
function POLS(kk,a){return memo('pols|'+kk+'|'+a,()=>{const tm=kk==='Tm',k=tm?'T':kk;let V=RPV[k].map(p=>p.slice());let e=1e9;V.forEach((p,i)=>V.forEach((q,j)=>{if(j>i)e=Math.min(e,len(sub(p,q)))}));V=V.map(p=>mul(p,a/e));
  const B0=SOL(V),E0=B0.E[0];let n=nrm(cross(E0.a,E0.b)),w=null;
  if(k==='O'){const a0=V[0],P2=V.filter(p=>Math.abs(dot(p,a0))<1e-6),b=P2[0],c=P2.find(p=>Math.abs(dot(p,b))<1e-6);n=nrm(sub(b,c));w=nrm(a0)}
  if(tm){/* secció mitjana: perpendicular a la recta que uneix els punts mitjans de dues arestes oposades */const x=V[0],y=V[1],o=V.filter(p=>p!==x&&p!==y);n=nrm(sub(lerp(x,y,.5),lerp(o[0],o[1],.5)));w=nrm(add(nrm(sub(x,y)),nrm(sub(o[0],o[1]))))}
  const ok=w2=>Math.abs(dot(w2,n))<1e-6;if(!w)B0.F.forEach(f=>{if(!w&&ok(f.n))w=f.n});if(!w)V.forEach(p=>{const u=nrm(p);if(!w&&ok(u))w=u});if(!w)B0.E.forEach(ed=>{const u=nrm(lerp(ed.a,ed.b,.5));if(!w&&ok(u))w=u});if(!w)w=nrm(cross(n,[1,0,0]));
  const t=cross(n,w),M=p=>[dot(p,t),-dot(p,n),-dot(p,w)],V1=V.map(M),zm=Math.min(...V1.map(p=>p[2])),ym=Math.max(...V1.map(p=>p[1])),sh=[0,-ym-.9,-zm],V2=V1.map(p=>add(p,sh)),B=SOL(V2),yc=sh[1];
  const sec=secPl(B,[0,1,0],yc),LF2=nrm([-.35,-1,.55]),f=B.F.slice().sort((x,y)=>dot(y.n,LF2)-dot(x.n,LF2))[0],ed={a:f.p[0],b:f.p[1]};
  let dh=180;B.E.forEach(x=>{const fs=B.F.filter(g=>g.p.some(p=>len(sub(p,x.a))<1e-6)&&g.p.some(p=>len(sub(p,x.b))<1e-6));if(fs.length===2)dh=Math.min(dh,180-Math.acos(Math.max(-1,Math.min(1,dot(fs[0].n,fs[1].n))))/R)});
  return{B,yc,sec,f,e:ed,vx:f.p[1],dh,fc:{T:'4 triangles',C:'6 quadrats',O:'8 triangles',D:'12 pentàgons',I:'20 triangles'}[k],fv:{T:3,C:3,O:4,D:3,I:5}[k],
    sn:tm?'Quadrat: el costat és mitja aresta':{T:'Triangle isòsceles',C:'Rectangle',O:'Rombe',D:'Hexàgon',I:'Hexàgon'}[k],si:secInfo(B,sec,a),bx:box(V2,1.2)}})}
/* els cinc platònics en colors: el triat es desplega sobre el pla de terra i els altres l'envolten */
const PLN5='TCODI',PTXT={T:['foc','autodual'],C:['terra','dual: octaedre'],O:['aire','dual: cub'],D:['univers','dual: icosaedre'],I:['aigua','dual: dodecaedre']};
const PLF=(k,a)=>memo('plf|'+k+a,()=>{let e=1e9;const V0=RPV[k];V0.forEach((p,i)=>V0.forEach((q,j)=>{if(j>i)e=Math.min(e,len(sub(p,q)))}));let F=hull3(V0.map(p=>mul(p,a/e))).map(p=>({p,n:newell(p)}));const q=rot3(F[0].n,[0,0,-1]);F=F.map(f=>({p:f.p.map(q),n:q(f.n)}));const z=Math.min(...F.flatMap(f=>f.p.map(p=>p[2]))),ed=sub(F[0].p[1],F[0].p[0]),t=-Math.atan2(ed[1],ed[0]),r=p=>rotAx(p,[0,0,0],[0,0,1],t);return F.map(f=>({p:f.p.map(p=>r([p[0],p[1],p[2]-z])),n:r(f.n)}))});
const PLR=(k,r)=>{const c={T:.612,C:.866,O:.707,D:1.401,I:.951}[k];return r/c};/* aresta per a un radi circumscrit r */
function PLAT3(S,v){const R5=[...PLN5].filter(k=>k!==v.pk);if(v.st===4){[...PLN5].forEach((k,i)=>{const P=POLS(k,PLR(k,1.35)),t=[i*3.3-6.6,-P.yc-3,0],B=TRS(P.B,t);sol3(S,B,{pr:false,a:.5});pg(S,P.sec.map(p=>add(p,t)),A(C.acc,.6),C.acc,2.2,2);tx(S,[t[0],-3,0],RPN[k].replace(' (cub)',''),C.ink,[0,22],'center')});return}
  const F=PLF(v.pk,PLR(v.pk,1.7)),N=NETT('pl'+v.pk,F),U=UNF(N,v.d/100).map(f=>({...f,p:f.p.map(p=>add(p,[0,-5.2,0]))})),W=6.4;pg(S,[[-W-1.4,-9.8,0],[W+1.4,-9.8,0],[W+1.4,1,0],[-W-1.4,1,0]],A(mix(C.panel,C.mute,.35),.35),A(C.mute,.4),1,1);drwU(S,U);
  R5.forEach((k,i)=>{const c=[[-7.4,-4.4,3.9,6.5][i],[-3.4,-.2,-.6,-4][i],0];solC(S,PLF(k,PLR(k,1.15)).map(f=>({...f,p:f.p.map(p=>add(p,c))})),p=>p,camD());tx(S,add(c,[0,-1.3,0]),RPN[k].replace(' (cub)',''),C.mute,[0,10],'center')})}
function PLAT2(S,v){[...PLN5].forEach((k,i)=>{const r=1.25,x=i*3.7,on=k===v.pk,F=PLF(k,PLR(k,r)),q=p=>rotAx(p,[0,0,0],[0,0,1],.35);const H=F.map(f=>({p:f.p.map(q),n:q(f.n)})),V2={A:[[1,0,0],[0,.35,.937]]},d=[0,-.937,.35];solC(S,H,p=>[x+p[0],dot(p,V2.A[1])],d,{a:on?1:.5});
    tx(S,[x,-.9],RPN[k].replace(' (cub)',''),on?C.acc:C.ink,[0,10],'center');[RPC[k][0]+' cares',RPC[k][2]+' vèrtexs',RPC[k][1]+' arestes',PTXT[k][1]].forEach((t,j)=>tx(S,[x,-.9],t,C.mute,[0,27+j*16],'center'))});
  const F=PLF(v.pk,PLR(v.pk,1.5)),U=UNF(NETT('p2'+v.pk,F),1),P=U.flatMap(f=>f.p),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),o=[7.4-(Math.min(...xs)+Math.max(...xs))/2,-4.9-Math.max(...ys)];U.forEach(f=>pg(S,f.p.map(p=>[p[0]+o[0],p[1]+o[1]]),pcol(f.m,LF),C.ink,1.5));tx(S,[7.4,-4.9],'desenvolupament',C.acc,[0,-16],'center')}
/* les cinc seccions principals en veritable magnitud, i la secció mitjana del tetraedre */
function SEC5(S,v){[...PLN5].concat(['Tm']).forEach((k,i)=>{const r=k[0],P=POLS(k,v.a),cx=(i%3)*8.2,cy=-Math.floor(i/3)*7,X=P.B.V.map(p=>p[0]),Z=P.B.V.map(p=>p[2]),o=[cx-(Math.min(...X)+Math.max(...X))/2,cy-(Math.min(...Z)+Math.max(...Z))/2],f=p=>[p[0]+o[0],p[2]+o[1]];
   P.B.F.forEach(q=>{if(q.n[1]<-1e-6)pg(S,q.p.map(f),A(FC(q.n),.4),null)});P.B.E.forEach(e=>ln(S,f(e.a),f(e.b),A(C.ink,.3),1));pg(S,P.sec.map(f),A(C.acc,.28),null);const c=P.sec.map(f).reduce((a,b)=>add2(a,mul2(b,1/P.sec.length)),[0,0]),sn=new Set();
   P.si.S.forEach(q=>{const a=f(q.p),b=f(q.q),m=mul2(add2(a,b),.5),u=nrm2(sub2(m,c));ln(S,a,b,C.acc,2.6);if(sn.has(q.t))return;sn.add(q.t);tx(S,m,q.t,C.acc,[u[0]*9,-u[1]*13],u[0]<-.3?'right':u[0]>.3?'left':'center')});
   tx(S,[cx,cy-(Math.max(...Z)-Math.min(...Z))/2],k==='Tm'?'Tetraedre: secció mitjana':RPN[k],C.ink,[0,38],'center')})}
/* què és cada costat i cada diagonal de la secció principal */
function secInfo(B,P,a){const ex=(p,q)=>len(sub(p,q))<1e-6,isV=p=>B.V.some(v=>ex(v,p)),isM=p=>B.E.some(e=>ex(lerp(e.a,e.b,.5),p)),onF=p=>B.F.filter(f=>Math.abs(dot(f.n,p)-dot(f.n,f.p[0]))<1e-6),c=cen(B.V),n=P.length;
  const kind=(p,q,diag)=>{const L=len(sub(q,p));if(!diag&&B.E.some(e=>(ex(e.a,p)&&ex(e.b,q))||(ex(e.a,q)&&ex(e.b,p))))return'aresta';const fp=onF(p),cf=onF(q).some(f=>fp.includes(f)),vp=isV(p),vq=isV(q),mp=isM(p),mq=isM(q);
    if(cf){if(vp&&vq)return'diagonal de cara';if((vp&&mq)||(mp&&vq))return'altura de cara';if(mp&&mq&&fp.length===2)return'a/2';return'corda de cara'}
    if(vp&&vq)return'diagonal principal';if(mp&&mq)return Math.abs(L-a)<1e-6?'igual a l’aresta':'entre arestes oposades';return'diagonal'};
  const S=P.map((p,i)=>{const q=P[(i+1)%n];return{p,q,t:kind(p,q,0),L:len(sub(q,p))}}),D=[];
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const p=P[i],q=P[j],d=sub(q,p),t=dot(sub(c,p),d)/dot(d,d);if(t<1e-6||t>1-1e-6||len(sub(add(p,mul(d,t)),c))>1e-6)continue;D.push({p,q,t:kind(p,q,1),L:len(d)})}
  const cnt=L=>{const m={};L.forEach(s=>m[s.t]=(m[s.t]||0)+1);return Object.entries(m).map(([t,k])=>k+' × '+t).join(' + ')};return{S,D,cs:cnt(S),cd:cnt(D)}}

