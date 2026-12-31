/* ---------- geometria ----------
   Món: x a la dreta (paral·lel a la LT), y cap al fons (el PV és el pla y = 0), z amunt (el PH és el pla z = 0).
   Un punt del primer quadrant té y < 0 (és davant del PV): Q(x, allunyament, cota). */
const Q=(x,a,c)=>[x,-a,c];
const lerp=(a,b,t)=>add(a,mul(sub(b,a),t));
const cen=p=>mul(p.reduce((s,q)=>add(s,q),[0,0,0]),1/p.length);
const newell=p=>{const n=[0,0,0];p.forEach((a,i)=>{const b=p[(i+1)%p.length];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])});return nrm(n)};
const bas=n=>{const a=Math.abs(n[2])<.9?[0,0,1]:[1,0,0],e1=nrm(cross(a,n));return[e1,cross(n,e1)]};
const kp=p=>p.map(x=>Math.round(x*1e4)).join(',');
const dedup=V=>{const s=new Set();return V.filter(p=>{const k=kp(p);if(s.has(k))return false;s.add(k);return true})};
const rotAx=(p,o,k,a)=>{const v=sub(p,o),c=Math.cos(a),s=Math.sin(a);return add(o,add(add(mul(v,c),mul(cross(k,v),s)),mul(k,dot(k,v)*(1-c))))};
const x2=(p,u,q,w)=>{const dd=u[0]*w[1]-u[1]*w[0];if(Math.abs(dd)<1e-12)return null;const s=((q[0]-p[0])*w[1]-(q[1]-p[1])*w[0])/dd;return[p[0]+u[0]*s,p[1]+u[1]*s]};
const ordP=(P,n)=>{if(P.length<3)return P;const c=cen(P),[e1,e2]=bas(n),g=p=>{const d=sub(p,c);return Math.atan2(dot(d,e2),dot(d,e1))};return P.slice().sort((a,b)=>g(a)-g(b))};
/* envolupant convexa: cares com a llistes de vèrtexs, ordenades amb la normal cap a fora */
function hull3(V){const n=V.length,F=[],seen=new Set();
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let nn=cross(sub(V[j],V[i]),sub(V[k],V[i]));const l=len(nn);if(l<1e-9)continue;nn=mul(nn,1/l);let d=dot(nn,V[i]),po=0,ne=0;
    for(let m=0;m<n;m++){const s=dot(nn,V[m])-d;if(s>1e-7)po++;else if(s<-1e-7)ne++}
    if(po&&ne)continue;if(po){nn=mul(nn,-1);d=-d}
    const on=[];for(let m=0;m<n;m++)if(Math.abs(dot(nn,V[m])-d)<1e-7)on.push(m);const key=on.join(',');if(seen.has(key))continue;seen.add(key);
    F.push(ordP(on.map(m=>V[m]),nn))}
  return F}
/* cos: cares {p,n} i arestes {a,b}; una aresta entre dues cares coplanàries no es dibuixa */
function body(F){const M=new Map();F.forEach(f=>f.p.forEach((a,i)=>{const b=f.p[(i+1)%f.p.length],ka=kp(a),kb=kp(b);if(ka===kb)return;const k=ka<kb?ka+'|'+kb:kb+'|'+ka;if(!M.has(k))M.set(k,{a,b,n:[]});M.get(k).n.push(f.n)}));
  return{F,E:[...M.values()].filter(e=>e.n.length<2||e.n.some(n=>len(sub(n,e.n[0]))>1e-6)).map(e=>({a:e.a,b:e.b}))}}
function SOL(V){V=dedup(V);const F=hull3(V).map(p=>({p,n:newell(p)})),B=body(F);B.V=V;B.pl=F.map(f=>({n:f.n,d:dot(f.n,f.p[0])}));return B}
const JOIN=L=>({F:L.flatMap(b=>b.F),E:L.flatMap(b=>b.E)});
const NG=(n,r,c,rot=0)=>Array.from({length:n},(_,i)=>{const t=rot*R+i*TAU/n;return[c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)]});
const PRI=(B,z0,h,off=[0,0])=>SOL(B.map(p=>[p[0],p[1],z0]).concat(B.map(p=>[p[0]+off[0],p[1]+off[1],z0+h])));
const PIR=(B,z0,ap)=>SOL(B.map(p=>[p[0],p[1],z0]).concat([ap]));
/* prisma horitzontal: perfil (s, z) en un pla vertical perpendicular a l'eix, que va en la direcció d (horitzontal) */
const PRH=(pf,c,d,L)=>{const u=nrm([d[0],d[1],0]),w=[-u[1],u[0],0],P=pf.map(q=>add([c[0],c[1],q[1]],mul(w,q[0])));return SOL(P.map(p=>add(p,mul(u,-L/2))).concat(P.map(p=>add(p,mul(u,L/2)))))};
/* poliedres regulars */
const PHI=(1+Math.sqrt(5))/2;
const RPV={T:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],C:[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],O:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],
  I:[[0,1,PHI],[0,-1,PHI],[0,1,-PHI],[0,-1,-PHI],[1,PHI,0],[-1,PHI,0],[1,-PHI,0],[-1,-PHI,0],[PHI,0,1],[-PHI,0,1],[PHI,0,-1],[-PHI,0,-1]],
  D:[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[-1,1,1],[-1,1,-1],[-1,-1,1],[-1,-1,-1],[0,1/PHI,PHI],[0,-1/PHI,PHI],[0,1/PHI,-PHI],[0,-1/PHI,-PHI],[1/PHI,PHI,0],[-1/PHI,PHI,0],[1/PHI,-PHI,0],[-1/PHI,-PHI,0],[PHI,0,1/PHI],[-PHI,0,1/PHI],[PHI,0,-1/PHI],[-PHI,0,-1/PHI]]};
const RPN={T:'Tetraedre',C:'Hexaedre (cub)',O:'Octaedre',D:'Dodecaedre',I:'Icosaedre'},RPC={T:[4,6,4],C:[6,12,8],O:[8,12,6],D:[12,30,20],I:[20,30,12]};
const toDown=(V,u)=>{u=nrm(u);const t=[0,0,-1],k=cross(u,t),s=len(k),c=dot(u,t);if(s<1e-9)return c>0?V:V.map(p=>[p[0],-p[1],-p[2]]);const ax=mul(k,1/s),a=Math.atan2(s,c);return V.map(p=>rotAx(p,[0,0,0],ax,a))};
function REG(k,pos,a,gir,x,al,inc){let V=RPV[k].map(p=>p.slice());let e=1e9;V.forEach((p,i)=>V.forEach((q,j)=>{if(j>i)e=Math.min(e,len(sub(p,q)))}));V=V.map(p=>mul(p,a/e));
  const F=hull3(V);let u;
  if(inc)inc=Math.min(inc,{T:105,C:85,O:65,D:60,I:40}[k]);
  if(pos==='a'&&inc){/* recolza per una aresta amb una de les cares que hi concorren inclinada inc graus: es parteix de la cara sobre el PH i es gira al voltant d'una aresta seva */
    V=toDown(V,cen(F[0]));const z0=Math.min(...V.map(p=>p[2])),B0=V.filter(p=>p[2]<z0+1e-6);let ed=null;B0.forEach((p,i)=>B0.forEach((q,j)=>{if(!ed&&j>i&&Math.abs(len(sub(p,q))-a)<1e-6)ed=[p,q]}));
    const ax=nrm(sub(ed[1],ed[0]));let W=V.map(p=>rotAx(p,ed[0],ax,inc*R));if(Math.min(...W.map(p=>p[2]))<z0-1e-6)W=V.map(p=>rotAx(p,ed[0],ax,-inc*R));V=W}
  else{if(pos==='c')u=cen(F[0]);else if(pos==='v')u=V[0];else{let b=null;V.forEach((p,i)=>V.forEach((q,j)=>{if(!b&&j>i&&Math.abs(len(sub(p,q))-a)<1e-6)b=[p,q]}));u=mul(add(b[0],b[1]),.5)}
    V=toDown(V,u)}
  const zm=Math.min(...V.map(p=>p[2])),lo=V.filter(p=>p[2]<zm+1e-6),hi=V.filter(p=>p[2]>zm+1e-6).sort((p,q)=>p[2]-q[2]);
  const l1=lo.length>=2?lo.find(q=>Math.abs(len(sub(q,lo[0]))-a)<1e-6)||lo[1]:null;
  let dir=l1?sub(l1,lo[0]):sub(hi[0],lo[0]);let th=-Math.atan2(dir[1],dir[0])+gir*R;
  V=V.map(p=>rotAx(p,[0,0,0],[0,0,1],th));const c=cen(V);return SOL(V.map(p=>[p[0]-c[0]+x,p[1]-c[1]-al,p[2]-zm]))}
/* peça feta de cubs d'1 m: H[j][i] és l'alçada de la columna (fila j = 0 davant) */
function HMAP(H,x0,a0){const nr=H.length,nc=H[0].length,h=(i,j)=>i<0||j<0||i>=nc||j>=nr?0:H[j][i],F=[];
  for(let j=0;j<nr;j++)for(let i=0;i<nc;i++){const z=h(i,j);if(!z)continue;const x=x0+i,y=-(a0+nr-j);
    F.push({p:[[x,y,z],[x+1,y,z],[x+1,y+1,z],[x,y+1,z]],n:[0,0,1]},{p:[[x,y,0],[x,y+1,0],[x+1,y+1,0],[x+1,y,0]],n:[0,0,-1]});
    for(let k=h(i-1,j);k<z;k++)F.push({p:[[x,y,k],[x,y,k+1],[x,y+1,k+1],[x,y+1,k]],n:[-1,0,0]});
    for(let k=h(i+1,j);k<z;k++)F.push({p:[[x+1,y,k],[x+1,y+1,k],[x+1,y+1,k+1],[x+1,y,k+1]],n:[1,0,0]});
    for(let k=h(i,j-1);k<z;k++)F.push({p:[[x,y,k],[x+1,y,k],[x+1,y,k+1],[x,y,k+1]],n:[0,-1,0]});
    for(let k=h(i,j+1);k<z;k++)F.push({p:[[x,y+1,k],[x,y+1,k+1],[x+1,y+1,k+1],[x+1,y+1,k]],n:[0,1,0]})}
  return body(F)}
