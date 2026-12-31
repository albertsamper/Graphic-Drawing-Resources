/* ---------- cercles i arcs: superfícies cilíndriques amb l'eix paral·lel a X, Y o Z (32 cares per volta) ---------- */
const NAR=32,ARS=[[1,2],[0,2],[0,1]];
/* prisma convex sobre un polígon (s, t) del pla perpendicular a l'eix ax, entre l0 i l1 */
const axP=(ax,q,l)=>{const p=[0,0,0];p[ARS[ax][0]]=q[0];p[ARS[ax][1]]=q[1];p[ax]=l;return p};
const mkF=F=>{const B=body(F);B.V=dedup(F.flatMap(f=>f.p));B.pl=F.map(f=>({n:f.n,d:dot(f.n,f.p[0])}));return B};
function PRX(Q,ax,l0,l1){const a=Q.map(q=>axP(ax,q,l0)),b=Q.map(q=>axP(ax,q,l1)),c=cen(a.concat(b));return mkF([a,b].concat(Q.map((_,k)=>{const m=(k+1)%Q.length;return[a[k],a[m],b[m],b[k]]})).map(p=>{const n=newell(p);return dot(n,sub(p[0],c))<0?{p:p.slice().reverse(),n:mul(n,-1)}:{p,n}}))}
/* arc del quadrant q0 al q1 (cada quadrant, 90°) */
const arP=(c,r,q0,q1)=>Array.from({length:(q1-q0)*NAR/4+1},(_,k)=>{const a=(q0*90+k*360/NAR)*R;return[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]});
/* cilindre, mig cilindre o quart */
const CYS=(ax,c,r,l0,l1,q0=0,q1=4)=>{const P=arP(c,r,q0,q1);if(q1-q0===4)P.pop();else if(q1-q0===1)P.push(c);return PRX(P,ax,l0,l1)};
/* racons entre l'arc i el quadrat que l'envolta: per fer arcs i forats rodons */
const CYH=(ax,c,r,l0,l1,q0=0,q1=4)=>{const o=[];for(let q=q0;q<q1;q++){const P=arP(c,r,q,q+1),a=(q+.5)*90*R,k=[c[0]+r*Math.SQRT2*Math.cos(a),c[1]+r*Math.SQRT2*Math.sin(a)];for(let i=0;i+1<P.length;i++)o.push(PRX([k,P[i],P[i+1]],ax,l0,l1))}return o};
/* corona entre els radis r i s */
const CYA=(ax,c,r,s,l0,l1,q0=0,q1=4)=>{const P=arP(c,r,q0,q1),Q=arP(c,s,q0,q1),o=[];for(let i=0;i+1<P.length;i++)o.push(PRX([P[i],Q[i],Q[i+1],P[i+1]],ax,l0,l1));return o};
/* fitxa de l'arc: centres als nivells ls i quadrants que ocupa, com a parelles de direccions */
const ARC=(ax,c,r,ls,q0=0,q1=4)=>{const u=k=>axP(ax,[[1,0],[0,1],[-1,0],[0,-1]][k%4],0);return{ax,r,C:ls.map(l=>axP(ax,c,l)),Q:Array.from({length:q1-q0},(_,i)=>[u(q0+i),u(q0+i+1)])}};
const arM=(A,g,h)=>({...A,C:A.C.map(g),Q:A.Q.map(q=>q.map(h))});
const arW=(A,p)=>{const w=sub(p,A.C[0]);w[A.ax]=0;return w};
const onA=(A,p)=>{const w=arW(A,p);return Math.abs(len(w)-A.r)<1e-6&&A.Q.some(([u,v])=>dot(w,u)>-1e-6&&dot(w,v)>-1e-6)};
/* cos amb cercles: les cordes dels arcs porten el número d'ordre (cv) i les generatrius només compten quan fan de contorn */
function PCC(L,A){if(!A||!A.length)return PCB(L);const B=UNI(L),E=[],Es=[],cv=e=>{for(const a of A)if(len(sub(e.a,e.b))<.21*a.r&&Math.abs(e.a[a.ax]-e.b[a.ax])<1e-6&&onA(a,e.a)&&onA(a,e.b)){const w=arW(a,mul(add(e.a,e.b),.5)),[i,j]=ARS[a.ax];return Math.floor((Math.atan2(w[j],w[i])/TAU+1)*NAR)}return null};
  B.E.forEach(e=>{const k=cv(e);E.push(k==null?{a:e.a,b:e.b}:{a:e.a,b:e.b,cv:k})});B.Es.forEach(e=>A.some(a=>onA(a,e.a)&&onA(a,e.b))?Es.push(e):E.push({a:e.a,b:e.b}));
  const N=new Set(E.filter(e=>e.cv==null).flatMap(e=>[kp(e.a),kp(e.b)])),W=dedup(E.flatMap(e=>[e.a,e.b])),m=bb3(W),V=[],V8=[],VC=new Set();
  W.forEach(p=>{const a=A.find(a=>onA(a,p));if(!a||N.has(kp(p)))return V.push(p);const w=arW(a,p),q=a.Q.find(([u,v])=>dot(w,u)>-1e-6&&dot(w,v)>-1e-6),s=dot(w,q[0]),t=dot(w,q[1]);if(Math.abs(s)<1e-6||Math.abs(t)<1e-6){V.push(p);VC.add(kp(p))}else if(Math.abs(s-t)<1e-6)V8.push(p)});
  B.F.forEach(f=>f.cv=A.some(a=>Math.abs(f.n[a.ax])<1e-6&&f.p.every(p=>onA(a,p))));const F=B.F.filter(f=>!f.cv).concat(B.F.filter(f=>f.cv));
  return{F,E,Es,V,V8,VC,arcs:A,parts:L,a:m[0][1],b:m[1][1],h:m[2][1]}}
const MVS=(B,g,fl)=>mkF(B.F.map(f=>{const p=f.p.map(g);if(fl)p.reverse();return{p,n:newell(p)}}));
/* línia amagada: discontínua; als arcs, una corda sí i una no */
const hdl=(S,p,q,c,w,cv,u)=>{if(cv==null)ln(S,p,q,c,w,1,u);else if(cv%2===0)ln(S,p,q,c,w,0,u)};
/* construcció d'un arc: quadrat que l'envolta, diagonals, punts de contacte i punts de les diagonals */
function arcG(S,A,f,o={}){const k=Math.SQRT1_2;(o.one?A.C.slice(0,1):A.C).forEach(c=>A.Q.forEach(([u,v])=>{const P=(s,t)=>f(add(c,add(mul(u,s*A.r),mul(v,t*A.r))));ln(S,P(1,0),P(1,1),C.gr,1.5);ln(S,P(1,1),P(0,1),C.gr,1.5);ln(S,P(0,0),P(1,1),C.hz,1.2);if(!o.one)elp(S,f,c,mul(u,A.r),mul(v,A.r),C.acc,2.6,0,0,.25);[[1,0],[0,1],[k,k]].forEach(q=>pt(S,P(...q),C.acc,'',o.one?2.6:3))}))}
/* una cara que no toca de debò el cos veí no es parteix: menys trossos i menys juntes */
function minusU(P,n,pls,keep){const pp=[];for(const pl of pls){const on=P.every(p=>Math.abs(dot(pl.n,p)-pl.d)<1e-7);if(on){if(dot(n,pl.n)>0&&keep)return[P];continue}pp.push(pl)}const q=clipC(P,pp);return q.length<3||parea(q)<1e-7?[P]:minusC(P,pp)}
/* trams visibles diminuts entre trams tapats: són juntes entre cares, no línies */
const runQ=(oc,a,b,n)=>{const L=len(sub(b,a)),R=runs(oc,a,b,n).map(r=>r.slice());R.forEach((r,i)=>{if(!r[2]&&(r[1]-r[0])*L<.06&&(i?R[i-1][2]:1)&&(i<R.length-1?R[i+1][2]:1)&&R.length>1)r[2]=true});const o=[];R.forEach(r=>{const p=o[o.length-1];if(p&&p[2]===r[2])p[1]=r[1];else o.push(r)});return o};
/* to de les cares corbes: continu, sense el salt entre llum i ombra */
const toneC=n=>{const d=dot(nrm(n),LF);return d>0?mix(C.objd,C.obj,(.3+.7*d)*Math.min(1,d/.4)):C.objd};
/* a les vistes, els trossos d'un arc vist de cantell cauen sobre una mateixa recta: s'uneixen en una sola línia */
const mgE=(O,g)=>{const M=new Map();O.forEach(o=>{const a=g(o[0]),b=g(o[1]),L=d2(a,b);if(L<1e-6)return;let u=mul2(sub2(b,a),1/L),s=0;if(u[0]<-1e-6||(Math.abs(u[0])<1e-6&&u[1]<0)){u=mul2(u,-1);s=1}const t=p=>p[0]*u[0]+p[1]*u[1],k=[o[2]?1:0,...[u[0],u[1],a[0]*u[1]-a[1]*u[0]].map(x=>Math.round(x*1e3)+0)].join(),P=s?[o[1],o[0]]:[o[0],o[1]];if(!M.has(k))M.set(k,[]);M.get(k).push({p:P[0],q:P[1],a:t(g(P[0])),b:t(g(P[1])),h:o[2],cv:o[3]})});
  const R=[];M.forEach(G=>{G.sort((x,y)=>x.a-y.a);let c=null;const out=()=>R.push([c.p,c.q,c.h,c.n>1?undefined:c.cv]);G.forEach(e=>{if(c&&e.a<=c.b+1e-3){if(Math.abs(e.a-c.a)>1e-3||Math.abs(e.b-c.b)>1e-3)c.n++;if(e.b>c.b){c.b=e.b;c.q=e.q}}else{if(c)out();c={...e,n:1}}});out()});return R};
const MIRX=(L,a)=>L.map(B=>MVS(B,p=>[a-p[0],p[1],p[2]],1));
const VPR=(B2,z0,z1)=>SOL(B2.flatMap(p=>[[p[0],p[1],z0],[p[0],p[1],z1]]));/* prisma vertical */
const YPR=(P,y0,y1)=>SOL(P.flatMap(([x,z])=>[[x,y0,z],[x,y1,z]]));/* perfil a la projecció vertical, al llarg de y */
const XPR=(P,x0,x1)=>SOL(P.flatMap(([y,z])=>[[x0,y,z],[x1,y,z]]));/* perfil al costat, al llarg de x */
/* peces dels temes: totes prismàtiques o amb plans inclinats, pensades per mirar-se des de davant i des de l'esquerra */
const PCS={
  grada:['Grada amb rampa',()=>[BX(0,0,0,5,4,1),BX(2,2,1,5,4,2),BX(3.5,2,2,5,4,3),YPR([[2,1],[3.5,1],[3.5,2]],1,2),BX(3.5,1,1,5,2,2)]],
  casa:['Casa amb porxo',()=>[BX(0,1.5,0,5,4,2),XPR([[1.5,2],[4,2],[2.75,3.25]],0,5),BX(3,0,0,5,1.5,1.5),BX(0,0,0,3,1.5,.5)]],
  banc:['Seient',()=>[BX(0,0,0,5,4,.5),BX(.5,1,.5,5,4,1.5),XPR([[2.5,1.5],[4,1.5],[4,3.5],[3.25,3.5]],.5,5),BX(.5,1,1.5,1.5,2.5,2.25)]],
  portal:['Portal',()=>[BX(0,1,0,1,4,2.5),BX(4,1,0,5,4,2.5),YPR([[0,2.5],[5,2.5],[5,3],[2.5,4],[0,3]],1,4),BX(0,0,0,5,1,.5)]],
  tall:['Bloc retallat',()=>{let L=[BX(0,0,0,5,4,3.5)];L=SUBT(L,BX(-1,-1,1.5,2,2,5));return L.map(B=>cutSol(B,{n:nrm([1/2.5,-1/3,1/2.5]),d:dot(nrm([1/2.5,-1/3,1/2.5]),[5,0,1])})).filter(B=>B.F.length>3&&volP(B)>1e-6)}],
  torre:['Torre i piràmide',()=>[BX(0,0,0,5,4,.75),VPR([[2,.75],[4,.75],[4.75,1.5],[4.75,3],[4,3.75],[2,3.75],[1.25,3],[1.25,1.5]],.75,1.75),PYR(1.75,1,4.25,3.5,1.75,2.25)]]};
const PSG=Object.keys(PCS).map(k=>[k,PCS[k][0]]);
const PC=id=>memo('pc'+id,()=>{const B=PCB(PCS[id][1]());B.id=id;return B});
/* figura mirallada quan la terna mostra el costat dret */
const PCT=(id,T)=>T.sd==='D'?memo('pcm'+id,()=>{const B=PCB(MIRX(PCS[id][1](),PC(id).a));B.id=id+'m';return B}):PC(id);
