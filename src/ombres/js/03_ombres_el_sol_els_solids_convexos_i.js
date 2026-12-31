/* ---------- ombres: el sol, els sòlids convexos i els receptors ----------
   Món: x a la dreta, y cap al fons, z amunt. El sol es dona per l'azimut en projecció horitzontal (des de l'eix x, en sentit antihorari)
   i per l'altura sobre l'horitzó. La llum viatja en la direcció L, oposada al sol.
   Cada volum és un prisma convex. L'ombra que un volum llança sobre una cara il·luminada (o sobre el terra o una paret)
   és la projecció, segons L, de la part del volum que queda davant del pla de la cara, retallada pel contorn de la cara. */
const SUN=(az,al)=>[Math.cos(al*R)*Math.cos(az*R),Math.cos(al*R)*Math.sin(az*R),Math.sin(al*R)];
const AL45=Math.atan(1/Math.SQRT2)/R;
const cen=p=>mul(p.reduce((s,q)=>add(s,q),[0,0,0]),1/p.length);
const newell=p=>{const n=[0,0,0];p.forEach((a,i)=>{const b=p[(i+1)%p.length];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])});return nrm(n)};
function SOL(V,F,k){const c=cen(V);return{V,k,F:F.map(ix=>{let p=ix.map(i=>V[i]),n=newell(p);if(dot(n,sub(cen(p),c))<0){ix=ix.slice().reverse();p=p.slice().reverse();n=mul(n,-1)}return{ix,p,n}})}}
const BOXF=[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
const RCT=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const BOX=(x0,y0,x1,y1,z0,z1)=>SOL(RCT(x0,y0,x1,y1).map(q=>[q[0],q[1],z0]).concat(RCT(x0,y0,x1,y1).map(q=>[q[0],q[1],z1])),BOXF,'b');
/* rectangle ordenat perquè el costat c2–c3 sigui el de la direcció d (el costat alt d'una coberta a una aigua o d'un tascó) */
const RDIR=(x0,y0,x1,y1,d)=>d==='y'?[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]:d==='-y'?[[x1,y1],[x0,y1],[x0,y0],[x1,y0]]:d==='x'?[[x0,y1],[x0,y0],[x1,y0],[x1,y1]]:[[x1,y0],[x1,y1],[x0,y1],[x0,y0]];
const SHED=(x0,y0,x1,y1,z0,zl,zh,d)=>{const c=RDIR(x0,y0,x1,y1,d);return SOL(c.map(q=>[q[0],q[1],z0]).concat(c.map((q,i)=>[q[0],q[1],i<2?zl:zh])),BOXF,'s')};
const WEDGE=(x0,y0,x1,y1,z0,zh,d)=>{const c=RDIR(x0,y0,x1,y1,d);return SOL(c.map(q=>[q[0],q[1],z0]).concat([[c[2][0],c[2][1],zh],[c[3][0],c[3][1],zh]]),[[0,1,2,3],[2,3,5,4],[0,1,4,5],[1,2,4],[3,0,5]],'t')};
function GAB(x0,y0,x1,y1,z0,zE,zR,ax){const sw=ax==='y',P=(a,b,z)=>sw?[b,a,z]:[a,b,z],a0=sw?y0:x0,a1=sw?y1:x1,b0=sw?x0:y0,b1=sw?x1:y1,m=(b0+b1)/2;
  return SOL([P(a0,b0,z0),P(a1,b0,z0),P(a1,b1,z0),P(a0,b1,z0),P(a0,b0,zE),P(a1,b0,zE),P(a1,b1,zE),P(a0,b1,zE),P(a0,m,zR),P(a1,m,zR)],[[0,1,2,3],[0,1,5,4],[2,3,7,6],[3,0,4,8,7],[1,2,6,9,5],[4,5,9,8],[6,7,8,9]],'g')}
const ROT=(s,th,o)=>{const c=Math.cos(th*R),si=Math.sin(th*R);return SOL(s.V.map(p=>[o[0]+(p[0]-o[0])*c-(p[1]-o[1])*si,o[1]+(p[0]-o[0])*si+(p[1]-o[1])*c,p[2]]),s.F.map(f=>f.ix),s.k)};
function clip3(P,n,p0,e=1e-9){const o=[],d=P.map(p=>dot(n,sub(p,p0)));P.forEach((p,i)=>{const j=(i+1)%P.length,a=d[i],b=d[j];if(a>=-e)o.push(p);if((a>=-e)!==(b>=-e)){const t=a/(a-b);o.push(add(p,mul(sub(P[j],p),t)))}});return o}
const bas=n=>{const a=Math.abs(n[2])<.9?[0,0,1]:[1,0,0],e1=nrm(cross(a,n));return[e1,cross(n,e1)]};
const ar2=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
function hull2(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(P.length<3)return P;const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
  for(const p of P){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=1e-12)lo.pop();lo.push(p)}
  for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=1e-12)up.pop();up.push(p)}
  lo.pop();up.pop();return lo.concat(up)}
function clip2(Sb,Cp){let o=Sb;for(let i=0;i<Cp.length&&o.length;i++){const a=Cp[i],b=Cp[(i+1)%Cp.length],I=o,s=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);o=[];
  I.forEach((p,k)=>{const q=I[(k+1)%I.length],sp=s(p),sq=s(q);if(sp>=-1e-10)o.push(p);if((sp>=-1e-10)!==(sq>=-1e-10)){const t=sp/(sp-sq);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}})}return o}
function clipSeg2(a,b,Cp){let t0=0,t1=1;for(let i=0;i<Cp.length;i++){const p=Cp[i],q=Cp[(i+1)%Cp.length],s=x=>(q[0]-p[0])*(x[1]-p[1])-(q[1]-p[1])*(x[0]-p[0]),sa=s(a),sb=s(b);
  if(sa<0&&sb<0)return null;if(sa<0)t0=Math.max(t0,sa/(sa-sb));else if(sb<0)t1=Math.min(t1,sa/(sa-sb))}return t1>t0+1e-9?[t0,t1]:null}
/* punt dins d'algun altre volum del conjunt: en torna l'índex o −1 */
function insideF(sol){const B=sol.map(s=>({b:[0,1,2].map(i=>[Math.min(...s.V.map(p=>p[i])),Math.max(...s.V.map(p=>p[i]))]),h:s.F.map(f=>[f.n,dot(f.n,f.p[0])])}));sol.forEach((s,i)=>{s.bb=B[i].b});
  return(p,ex)=>B.findIndex((s,i)=>i!==ex&&s.b.every((r,k)=>p[k]>r[0]&&p[k]<r[1])&&s.h.every(([n,d])=>dot(n,p)-d<-1e-7))}
/* trams d'una aresta on es compleix ok: es talla on canvia de volum i es prova el punt mitjà de cada tram */
function runsE(sol,si,a,b,ok){const T=[0,1];sol.forEach((s,j)=>{if(j===si||![0,1,2].every(k=>Math.min(a[k],b[k])<=s.bb[k][1]+1e-3&&Math.max(a[k],b[k])>=s.bb[k][0]-1e-3))return;s.F.forEach(f=>{const x=dot(f.n,sub(a,f.p[0])),y=dot(f.n,sub(b,f.p[0]));if(x*y<-1e-12)T.push(x/(x-y))})});T.sort((x,y)=>x-y);const o=[];
  for(let i=0;i+1<T.length;i++){if(T[i+1]-T[i]<1e-5)continue;const m=(T[i]+T[i+1])/2;if(!ok(add(a,mul(sub(b,a),m))))continue;const l=o[o.length-1];if(l&&T[i]-l[1]<2e-5)l[1]=T[i+1];else o.push([T[i],T[i+1]])}return o}
/* arestes que es dibuixen d'una cara: s'ometen les que la cara continua, al mateix pla, en un altre volum que la toca; les suaus (cossos corbs) només si fan de contorn */
function edgF(sol,IN,si,fi){const s=sol[si],f=s.F[fi],o=[];f.p.forEach((a,i)=>{const b=f.p[(i+1)%f.p.length],ia=f.ix[i],ib=f.ix[(i+1)%f.ix.length],g=s.F.find((h,j)=>j!==fi&&h.ix.includes(ia)&&h.ix.includes(ib)),u=nrm(cross(sub(b,a),f.n)),sm=s.sm&&g&&dot(g.n,f.n)>.75;
    const go=m=>{const q=add(m,mul(u,2e-4)),j=IN(add(q,mul(f.n,-1e-4)),si);return j>=0&&IN(add(q,mul(f.n,1e-4)),si)<0?j:-1},sg=([t0,t1],n)=>o.push({l:[add(a,mul(sub(b,a),t0)),add(a,mul(sub(b,a),t1))],g:n});
    runsE(sol,si,a,b,m=>go(m)<0).forEach(t=>sg(t,sm?g.n:null));
    /* arrencada tangent d'una volta: només es dibuixa si fa de contorn */
    runsE(sol,si,a,b,m=>go(m)>=0).forEach(t=>{const m=add(a,mul(sub(b,a),(t[0]+t[1])/2)),j=go(m);if(j<0)return;const h=sol[j].F.filter(h=>Math.abs(dot(h.n,sub(m,h.p[0])))<1e-3).sort((x,y)=>dot(y.n,f.n)-dot(x.n,f.n))[0];if(h&&dot(h.n,f.n)<.9999)sg(t,h.n)})});return o}
/* plans que separen cada parella de volums: donen l'ordre exacte de pintura des de qualsevol punt de vista */
function sepPl(sol){const o=[];for(let i=0;i<sol.length;i++)for(let j=i+1;j<sol.length;j++){const P=[];[[sol[i],sol[j],1],[sol[j],sol[i],-1]].forEach(([a,b,s])=>a.F.forEach(f=>{const d=dot(f.n,f.p[0]);if(b.V.every(v=>dot(f.n,v)-d>-1e-6))P.push([f.n,d,s])}));o.push([i,j,P])}return o}
function ranks(W,eye){const n=W.sol.length,c=W.sol.map(s=>cen(s.V)),z=c.map(p=>eye.D?dot(p,eye.D):-len(sub(p,eye.V))),bf=Array.from({length:n},()=>[]),dg=new Array(n).fill(0);
  W.prs.forEach(([i,j,P])=>{let a=0,b=0;P.forEach(([m,d,s])=>{const e=(eye.D?dot(m,eye.D):dot(m,eye.V)-d)*s;if(e>1e-9)a=1;else if(e<-1e-9)b=1});if(a&&!b){bf[i].push(j);dg[j]++}else if(b&&!a){bf[j].push(i);dg[i]++}});
  const rk=new Array(n),left=new Set(z.keys());for(let k=0;k<n;k++){let m=-1;left.forEach(i=>{if(dg[i]<=0&&(m<0||z[i]<z[m]))m=i});if(m<0)left.forEach(i=>{if(m<0||z[i]<z[m])m=i});rk[m]=k;left.delete(m);bf[m].forEach(j=>dg[j]--)}return rk}
/* un punt queda tapat per algun volum? */
const hidP=(W,p,d)=>W.sol.some(s=>{let t0=1e-4,t1=1e9;for(const f of s.F){const a=dot(f.n,sub(p,f.p[0])),b=dot(f.n,d);if(Math.abs(b)<1e-12){if(a>-1e-7)return false;continue}const t=-a/b;if(b>0)t1=Math.min(t1,t);else t0=Math.max(t0,t);if(t0>=t1-1e-6)return false}return true});
function WORLD(sp){const sg=SUN(sp.az,sp.al),L=mul(sg,-1),sol=sp.sol||[],poles=sp.poles||[],walls=sp.walls||[],m=sp.m==null?1.2:sp.m;
  const pts=sol.flatMap(s=>s.V).concat(poles.flatMap(p=>[[p[0],p[1],0],p])),gs=p=>p[2]>1e-9?add(p,mul(L,-p[2]/L[2])):p,gp=pts.concat(pts.map(gs));let ref=null;
  if(sp.ref){const P=sp.ref,B=[P[0],P[1],0];ref={P,B,Q:gs(P)};gp.push(B,ref.Q)}
  let x0=Math.min(...gp.map(p=>p[0]))-m,x1=Math.max(...gp.map(p=>p[0]))+m,y0=Math.min(...gp.map(p=>p[1]))-m,y1=Math.max(...gp.map(p=>p[1]))+m;
  walls.forEach(w=>{if(w.ax==='x'){x1=Math.max(x1,w.at);x0=Math.min(x0,w.at-1)}else{y1=Math.max(y1,w.at);y0=Math.min(y0,w.at-1)}});
  if(sp.yMin!=null)y0=Math.max(y0,sp.yMin);
  let g=RCT(x0,y0,x1,y1).map(q=>[q[0],q[1],0]);
  walls.forEach(w=>{g=clip3(g,w.ax==='x'?[-1,0,0]:[0,-1,0],w.ax==='x'?[w.at,0,0]:[0,w.at,0])});
  const zt=Math.max(1,...pts.map(p=>p[2])),hw=sp.hw||Math.ceil(zt+1),RC=[{k:'g',p:g,n:[0,0,1],o:-1}];
  walls.forEach(w=>{const xe=Math.min(x1,w.ax==='x'?x1:x1),ye=Math.min(y1,w.at);let p=w.ax==='x'?[[w.at,y0,0],[w.at,y1,0],[w.at,y1,hw],[w.at,y0,hw]]:[[x0,w.at,0],[xe,w.at,0],[xe,w.at,hw],[x0,w.at,hw]];const n=w.ax==='x'?[-1,0,0]:[0,-1,0];if(dot(newell(p),n)<0)p=p.reverse();RC.push({k:'w',p,n,o:-1,ye})});
  const IN=insideF(sol);sol.forEach((s,si)=>s.F.forEach((f,fi)=>RC.push({k:'f',p:f.p,n:f.n,o:si,el:edgF(sol,IN,si,fi),r:s.sm&&!s.tp?f.n[2]>.05:Math.abs(f.n[2])>.05&&Math.abs(f.n[2])<.98})));
  RC.forEach(r=>{r.lit=dot(r.n,L)<-1e-9;r.sh=[];r.pl=[];const[e1,e2]=bas(r.n),o0=r.p[0];r.t2=p=>{const d=sub(p,o0);return[dot(d,e1),dot(d,e2)]};
    const t3=q=>add(o0,add(mul(e1,q[0]),mul(e2,q[1])));let Cp=r.p.map(r.t2);if(ar2(Cp)<0)Cp.reverse();r.c2=Cp;if(!r.lit)return;
    const dn=dot(r.n,L),pr=p=>add(p,mul(L,-dot(r.n,sub(p,o0))/dn));
    sol.forEach((s,si)=>{if(si===r.o)return;const q=s.F.flatMap(f=>clip3(f.p,r.n,o0));if(q.length<3)return;const H=hull2(q.map(p=>r.t2(pr(p))));if(H.length<3)return;const X=clip2(H,Cp);if(X.length>=3&&Math.abs(ar2(X))>1e-6)r.sh.push(X.map(t3))});
    poles.forEach(P=>{const B=[P[0],P[1],0],db=dot(r.n,sub(B,o0)),dt=dot(r.n,sub(P,o0));if(db<-1e-9&&dt<-1e-9)return;let a=B,b=P;
      if(db<-1e-9)a=add(B,mul(sub(P,B),db/(db-dt)));else if(dt<-1e-9)b=add(B,mul(sub(P,B),db/(db-dt)));
      const a2=r.t2(pr(a)),b2=r.t2(pr(b)),t=clipSeg2(a2,b2,Cp),at=k=>t3([a2[0]+(b2[0]-a2[0])*k,a2[1]+(b2[1]-a2[1])*k]);if(t)r.pl.push([at(t[0]),at(t[1])])})});
  const inC=(r,Q)=>{const q=r.t2(Q),c=r.c2;for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length];if((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0])<-1e-7)return false}return true};
  const hit=(P,si)=>{let best=null;for(const r of RC){if(!r.lit||(si>=0&&r.o===si))continue;const dd=dot(r.n,sub(P,r.p[0]));if(Math.abs(dd)<1e-6){if(inC(r,P))return null;continue}
    const t=-dd/dot(r.n,L);if(t<=1e-6)continue;const Q=add(P,mul(L,t));if(inC(r,Q)&&(!best||t<best.t))best={t,Q,r}}return best};
  const sep=[],lands=[];
  sol.forEach((s,si)=>{const E={},lit=s.F.map(f=>dot(f.n,L)<-1e-9),vs=new Set();
    s.F.forEach((f,fi)=>f.ix.forEach((a,k)=>{const b=f.ix[(k+1)%f.ix.length],key=Math.min(a,b)+'_'+Math.max(a,b);(E[key]=E[key]||{a,b,f:[]}).f.push(fi)}));
    Object.values(E).forEach(e=>{if(e.f.length<2||lit[e.f[0]]===lit[e.f[1]])return;const A=s.V[e.a],B=s.V[e.b];if(A[2]<1e-6&&B[2]<1e-6)return;
      /* només és separatriu on les dues cares queden a la vista: si una toca un altre volum, l'aresta desapareix dins del conjunt */
      const N=[s.F[e.f[0]],s.F[e.f[1]]],d=nrm(sub(B,A)),iw=N.map(f=>{const t=nrm(cross(f.n,d));return dot(t,sub(cen(f.p),A))>0?t:mul(t,-1)});
      runsE(sol,si,A,B,m=>!N.some((f,q)=>IN(add(m,add(mul(f.n,1e-4),mul(iw[q],2e-4))),si)>=0)).forEach(([t0,t1])=>{sep.push({a:add(A,mul(sub(B,A),t0)),b:add(A,mul(sub(B,A),t1)),n:N.map(f=>f.n)});if(t0<1e-6)vs.add(e.a);if(t1>1-1e-6)vs.add(e.b)})});
    [...vs].forEach(i=>{const P=s.V[i];if(P[2]<1e-6||s.sk&&s.sk.has(i)||IN(add(P,[0,0,1e-4]),si)>=0)return;const h=hit(P,si);if(h)lands.push({P,Q:h.Q,r:h.r})})});
  poles.forEach(P=>{const h=hit(P,-1);if(h)lands.push({P,Q:h.Q,r:h.r,pole:1})});
  return{IN,prs:sepPl(sol),L,sg,sol,poles,walls,RC,sep,lands,ref,hw,ext:[x0,x1,y0,y1],az:sp.az,al:sp.al}}

