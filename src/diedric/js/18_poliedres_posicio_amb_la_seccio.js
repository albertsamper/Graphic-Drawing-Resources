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
/* secció mitjana amb el poliedre en la posició de la secció principal: el pla és perpendicular al PV i es veu de cantell; un gir el deixa horitzontal.
   ax: els dos elements oposats (tetraedre: arestes; cub i icosaedre: vèrtexs; octaedre i dodecaedre: cares), sobre el pla de la secció principal */
function MITP(k,a){return memo('mitp|'+k+'|'+a,()=>{const{B,yc}=POLS(k,a),c=mul(B.V.reduce((s,p)=>add(s,p),[0,0,0]),1/B.V.length),on=p=>Math.abs(p[1]-yc)<1e-6,md=f=>mul(f.p.reduce((s,p)=>add(s,p),[0,0,0]),1/f.p.length);
  const P=(k==='T'?B.E.map(e=>lerp(e.a,e.b,.5)):'CI'.includes(k)?B.V:B.F.map(md)).filter(on),L=P.map(p=>({p,n:nrm(sub(p,c))})).filter(q=>q.n[2]>.05&&(k!=='T'||P.some(x=>len(sub(x,sub(mul(c,2),q.p)))<1e-6)));
  const b=L.reduce((m,q)=>!m||Math.abs(q.n[2]-.6)<Math.abs(m.n[2]-.6)-1e-6?q:m,null),n=b.n,ax=[sub(mul(c,2),b.p),b.p],h=[0,1,0],w=cross(n,h),sec=secPl(B,n,dot(n,c)),r=Math.max(...sec.map(p=>len(sub(p,c))))*1.25,T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>add(c,add(mul(h,i*r),mul(w,j*r))));
  const ex=axE(sec,{P:c,Q:add(c,h)}).P,a0=rotTo(n,h,[0,0,1]),an=a0>0?a0-Math.PI:a0+Math.PI,secR=sec.map(p=>rotAx(p,ex,h,an)),fo='OD'.includes(k)?B.F.filter(f=>Math.abs(dot(f.n,n))>.999).map(f=>f.p):[],eo=k==='T'?B.E.filter(e=>ax.some(x=>len(sub(lerp(e.a,e.b,.5),x))<1e-6)):[];
  return{c,n,ax,h,sec,T,ex,an,secR,fo,eo,sd:len(sub(sec[1],sec[0])),nm:{T:'Quadrat',C:'Hexàgon regular',O:'Hexàgon regular',D:'Decàgon regular',I:'Decàgon regular'}[k],bx:box(B.V.concat(secR),1.2)}})}
function MIP3(S,m,v){const q=m.mt,pr=!!v.pr,k=v.k/100,R=q.sec.map(p=>rotAx(p,q.ex,q.h,q.an*k)),ys=q.sec.map(p=>p[1]),e0=[q.ex[0],Math.min(...ys)-.7,q.ex[2]],e1=[q.ex[0],Math.max(...ys)+.7,q.ex[2]];planes3(S,q.bx);sol3(S,m.B,{pr,a:.5});
  triO(S,q.T,m.B,{a:.2});q.fo.forEach(p=>pg(S,p,A(C.gr,.2),C.gr,1.8,2));q.eo.forEach(e=>ln(S,e.a,e.b,C.gr,3));ln(S,q.ax[0],q.ax[1],C.gr,2,1);q.ax.forEach(p=>pt(S,p,C.gr,'',3));pt(S,q.c,C.gr,'O',3.4);
  pg(S,q.sec,A(C.acc,.45),C.acc,2.6,2);q.sec.forEach(p=>pt(S,p,C.acc,'',3));if(pr){pg(S,q.sec.map(fH),A(C.acc,.14),C.acc,1.6,1);const V=q.sec.map(fV).sort((x,y)=>x[2]-y[2]);ln(S,V[0],V[V.length-1],C.acc,2.6)}
  ln(S,e0,e1,C.gr,2,1);tx(S,e0,'e (eix de gir)',C.gr,[6,12]);arc3(S,q.sec,q.ex,q.h,q.an*k,.7);if(k>0)pg(S,R,A(C.acc,.3),C.acc,2,2);
  if(k===1){pg(S,q.secR.map(fH),A(C.acc,.4),C.acc,2.8,1);q.secR.forEach(p=>gln(S,p,fH(p),.8));tx(S,fH(cen(q.secR)),'VM',C.acc,[0,0],'center')}}
function MIP2(S,m,v){const q=m.mt,B=m.B,n=q.sec.length,k=v.k/100,xy=f=>p=>f(p).slice(0,2),H=xy(pH),V=xy(pV),R=q.sec.map(p=>rotAx(p,q.ex,q.h,q.an*k)),mx=L=>L.reduce((a,b)=>b[1]>a[1]+1e-9?b:a),ce=P=>mul2(P.reduce((a,b)=>add2(a,b),[0,0]),1/P.length);
  sol2(S,B,{a:.6});const ps=m.sec.map(V);pg(S,ps,A(C.acc,.1),null);
  const[a,b]=q.ax.map(V),o=V(q.c),d=nrm2(sub2(b,a)),u=[-d[1],d[0]],rr=len(sub(q.T[3],q.T[0]))/2,t0=add2(o,mul2(u,-rr)),t1=add2(o,mul2(u,rr)),top=t1[1]>t0[1]?t1:t0;
  q.fo.forEach(f=>{const P=f.map(V).sort((x,y)=>dot(x.concat(0),u.concat(0))-dot(y.concat(0),u.concat(0)));ln(S,P[0],P[P.length-1],C.gr,3)});q.eo.forEach(e=>{const x=V(e.a),y=V(e.b);if(d2(x,y)>1e-6)ln(S,x,y,C.gr,3)});
  ln(S,a,b,C.gr,1.8,'dd');[a,b].forEach(p=>pt(S,p,C.gr,'',3.2));ln(S,t0,t1,A(C.acc,.6),1.4);rtM(S,o,mul2(u,top===t1?1:-1),d,.2);tx(S,top,'pla de cantell',C.acc,[top[0]>o[0]?8:-8,-8],top[0]>o[0]?'left':'right');
  const sv=q.sec.map(V).sort((x,y)=>x[1]-y[1]);ln(S,sv[0],sv[n-1],C.acc,3.4);pt(S,o,C.gr,'O₂',3.2);
  q.sec.forEach((p,i)=>{lineV(S,p,q.sec[(i+1)%n],B.F,VH,C.acc,2.6);gln(S,V(p),H(p),.35);pt(S,V(p),C.acc,'',2.8);pt(S,H(p),C.acc,'',2.8);arcR(S,VV,p,q.ex,q.h,q.an*k,.9)});
  const e2=V(q.ex),rv=R.map(V).sort((x,y)=>d2(y,e2)-d2(x,e2));pt(S,e2,C.gr,'',4);tx(S,e2,'e₂',C.gr,[q.an>0?10:10,16]);if(k>0){ln(S,e2,rv[0],C.acc,2.6);R.forEach(p=>pt(S,V(p),C.acc,'',2.6))}
  if(k===1){const P=q.secR.map(H),c0=ce(P);P.forEach((p,i)=>{gln(S,V(q.secR[i]),p,.55);gln(S,H(q.sec[i]),p,.45,1)});pg(S,P,A(C.acc,.28),null);P.forEach((p,i)=>{ln(S,p,P[(i+1)%n],C.acc,3);pt(S,p,C.acc,'',2.8)});tx(S,c0,'VM',C.acc,[0,4],'center');
    let j=0,best=-1;P.forEach((p,i)=>{const x=Math.abs((p[0]+P[(i+1)%n][0])/2-e2[0]);if(x>best+1e-6){best=x;j=i}});/* el costat més allunyat del poliedre */const g=mul2(add2(P[j],P[(j+1)%n]),.5),w=nrm2(sub2(g,c0));tx(S,g,f2(q.sd)+' m',C.acc,[w[0]*12,6-w[1]*16],w[0]<-.3?'right':w[0]>.3?'left':'center')}}
/* què és cada costat i cada diagonal de la secció principal */
function secInfo(B,P,a){const ex=(p,q)=>len(sub(p,q))<1e-6,isV=p=>B.V.some(v=>ex(v,p)),isM=p=>B.E.some(e=>ex(lerp(e.a,e.b,.5),p)),onF=p=>B.F.filter(f=>Math.abs(dot(f.n,p)-dot(f.n,f.p[0]))<1e-6),c=cen(B.V),n=P.length;
  const kind=(p,q,diag)=>{const L=len(sub(q,p));if(!diag&&B.E.some(e=>(ex(e.a,p)&&ex(e.b,q))||(ex(e.a,q)&&ex(e.b,p))))return'aresta';const fp=onF(p),cf=onF(q).some(f=>fp.includes(f)),vp=isV(p),vq=isV(q),mp=isM(p),mq=isM(q);
    if(cf){if(vp&&vq)return'diagonal de cara';if((vp&&mq)||(mp&&vq))return'altura de cara';if(mp&&mq&&fp.length===2)return'a/2';return'corda de cara'}
    if(vp&&vq)return'diagonal principal';if(mp&&mq)return Math.abs(L-a)<1e-6?'igual a l’aresta':'entre arestes oposades';return'diagonal'};
  const S=P.map((p,i)=>{const q=P[(i+1)%n];return{p,q,t:kind(p,q,0),L:len(sub(q,p))}}),D=[];
  for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const p=P[i],q=P[j],d=sub(q,p),t=dot(sub(c,p),d)/dot(d,d);if(t<1e-6||t>1-1e-6||len(sub(add(p,mul(d,t)),c))>1e-6)continue;D.push({p,q,t:kind(p,q,1),L:len(d)})}
  const cnt=L=>{const m={};L.forEach(s=>m[s.t]=(m[s.t]||0)+1);return Object.entries(m).map(([t,k])=>k+' × '+t).join(' + ')};return{S,D,cs:cnt(S),cd:cnt(D)}}

