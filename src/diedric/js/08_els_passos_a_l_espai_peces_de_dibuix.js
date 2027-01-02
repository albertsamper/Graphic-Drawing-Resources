/* ---------- els passos a l'espai: peces de dibuix que segueixen el pas a pas ---------- */
/* avanç d'un moviment que es fa al pas a: 0 abans, el control k durant, 1 després */
const KK=(v,a)=>v.st>a?1:v.st===a?(v.k==null?1:v.k/100):0;
/* projecció d'un sòlid sobre el PH ('H', projecció horitzontal) o el PV ('V', projecció vertical), amb projectants (pl) i arestes amagades (hid) */
function shp3(S,B,k,o={}){const H=k==='H',d=H?DH:DV,f=H?fH:fV,c=H?C.hz:C.vt,al=o.a==null?1:o.a;B.F.forEach(q=>{if(dot(q.n,d)>1e-6)pg(S,q.p.map(f),A(c,.13*al),null,1,1)});
  visE(B,k,d).forEach(([p,q,h])=>{if(!h||o.hid)ln(S,f(p),f(q),A(c,(h?.55:.95)*al),h?1:1.8,h?1:0,1)});if(o.pl)B.V.forEach(p=>gln(S,p,f(p),.6))}
/* angle a l'espai entre les direccions u i w, amb centre c */
/* marca d'angle recte a l'espai */
function rt3(S,c,u,w,s=.3,col){u=nrm(u);w=nrm(w);const p=add(c,mul(u,s)),q=add(p,mul(w,s)),r=add(c,mul(w,s));ln(S,p,q,col||C.acc,1.5);ln(S,q,r,col||C.acc,1.5)}
function ang3(S,c,u,w,r,col,lab){if(len(u)<1e-6||len(w)<1e-6)return;u=nrm(u);w=nrm(w);const a=Math.acos(Math.max(-1,Math.min(1,dot(u,w))));if(a<1e-3||a>Math.PI-1e-3)return;const k=nrm(cross(u,w)),R0=t=>add(c,rotAx(mul(u,t[0]),[0,0,0],k,a*t[1]));ln(S,c,R0([r+.5,0]),A(C.mute,.95),1.1,'dd');let q=R0([r,0]);for(let i=1;i<=14;i++){const p=R0([r,i/14]);ln(S,q,p,col,1.5);q=p}if(lab)tx(S,R0([r+.45,.5]),lab,col,[0,0],'center')}
/* trasllat de distàncies a l'espai: el pla de referència i les mateixes mides (en verd) al pla M, on es mesuren, i al nou pla (F) */
function hgt3(S,W,M,F,P,nm){const nv=W.par.n,fM=M.id==='1'?fH:fV,bs=P.map(p=>sub(p,mul(nv,dot(p,nv)-W.r0)));
  [F,fM].forEach(f=>{let a=null,b=null,dm=-1;const q=bs.map(f);q.forEach((x,i)=>q.forEach((y,j)=>{const d=len(sub(x,y));if(j>i&&d>dm){dm=d;a=x;b=y}}));if(dm>1e-6){const e=mul(nrm(sub(b,a)),.5);ln(S,sub(a,e),add(b,e),A(C.mute,.95),1.2,'dd')}
    P.forEach((p,i)=>{const d=dot(p,nv)-W.r0;if(Math.abs(d)<1e-6)return;ln(S,f(bs[i]),f(p),A(C.gr,.8),3.4);if(nm&&nm[i]&&Math.abs(d)>.3)tx(S,f(lerp(bs[i],p,.5)),(Math.abs(nv[2])>.5?'H':'D')+nm[i].toLowerCase(),C.gr,[9,0])})})}
/* arcs de gir a l'espai (i, si es dona f, la seva projecció) */
function arc3(S,P,o,k,a,al=1,f){P.forEach(p=>{if(len(cross(sub(p,o),k))<1e-6)return;const n=Math.max(8,Math.ceil(Math.abs(a)/.07));let q=p;for(let i=1;i<=n;i++){const r=rotAx(p,o,k,a*i/n);if(f)gln(S,f(q),f(r),al);else gln(S,q,r,al);q=r}})}
/* punts que compten per a l'enquadrament encara que no es vegin: així la vista no canvia de mida durant el moviment */
const frm3=(S,P)=>P.forEach((p,i)=>{if(i)ln(S,P[i-1],p,A(C.ink,0),1)});
/* cadena de cares unides per arestes, desplegada sobre el pla d'una cara central (c): F cares amb normal n, X eixos (X[i] entre F[i-1] i F[i]). Torna un moviment per a cada cara */
function chn3(F,X,c,t){const T=F.map(()=>p=>p),go=(i,j,x)=>{const k=nrm(sub(x[1],x[0])),a=Math.atan2(dot(cross(F[i].n,F[j].n),k),dot(F[i].n,F[j].n))*t,o=T[j];T[i]=p=>o(rotAx(p,x[0],k,a))};for(let i=c+1;i<F.length;i++)go(i,i-1,X[i]);for(let i=c-1;i>=0;i--)go(i,i+1,X[i+1]);return T}
/* cara g (normal n) que gira al voltant de l'aresta x fins al pla de la cara f, amb el moviment T de f */
function hng3(g,f,x,T,t){const k=nrm(sub(x[1],x[0])),a=Math.atan2(dot(cross(g.n,f.n),k),dot(g.n,f.n))*t;return p=>T(rotAx(p,x[0],k,a))}
/* cara exterior d'un sòlid de centre ce */
const fac3=(p,ce)=>{const n=nrm(cross(sub(p[1],p[0]),sub(p[2],p[0])));return{p,n:dot(n,sub(p[0],ce))<0?mul(n,-1):n}};
/* perspectives: la peça es projecta sobre el seu pla (cavallera, sobre el PV; militar, sobre el PH; isomètrica i DIN 5, sobre un pla perpendicular a la visual) */
function prj3(S,m,s){const B=m.B,n=m.Vo.n,O=m.O,F=m.F||auxPl3(S,{n,A:m.Vo.A.map(nrm),id:'o'},B.V,{pr:false,t:'pla de projecció'}),lo=p=>p[2]<1e-6,E=B.E.concat(silE(B,n));if(m.Pq){pg(S,m.Pq,A(C.acc,.08),A(C.acc,.5),1,1);tx(S,m.Pq[3],'pla de projecció',C.acc,[6,14])}
  if(s<4)[[[1,0,0],m.X+.8,'x'],[[0,1,0],m.Y+.8,'y'],[[0,0,1],m.Z+.8,'z']].forEach(([d,L,nm])=>{const b=add(O,mul(d,L));ln(S,O,b,C.gr,2.2);tx(S,b,nm,C.gr,[6,-6]);ln(S,F(O),F(b),C.gr,1.8,0,1);if(s===1){tx(S,F(b),nm,C.gr,[6,-6]);gln(S,O,F(O),.9);gln(S,b,F(b),.9)}});
  if(s===2||s===3)E.filter(e=>lo(e.a)&&lo(e.b)).forEach(e=>{ln(S,e.a,e.b,C.acc,s===2?3:2);ln(S,F(e.a),F(e.b),C.acc,s===2?3:1.8,0,1)});
  if(s===2)B.V.filter(lo).forEach(p=>gln(S,p,F(p),.7));
  if(s===3){E.forEach(e=>ln(S,F(e.a),F(e.b),A(C.ink,.75),1.4,0,1));B.V.forEach(p=>{if(lo(p))return;const q=[p[0],p[1],0];ln(S,q,p,A(C.acc,.8),1.5,1);ln(S,F(q),F(p),A(C.gr,.95),1.2,'dot',1)})}
  if(s>=4){B.F.forEach(f=>{if(dot(f.n,n)>1e-6)pg(S,f.p.map(F),A(FC(f.n),.9),null,1,1)});visE(B,'p'+n.map(x=>x.toFixed(3)).join(),n).forEach(([p,q,h])=>{if(!h)ln(S,F(p),F(q),A(C.ink,.95),1.8,0,1)});const z=Math.max(...B.V.map(p=>p[2]));B.V.forEach(p=>{if(p[2]>z-1e-6)gln(S,p,F(p),.8)})}}

