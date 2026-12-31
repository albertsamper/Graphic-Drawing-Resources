/* ---------- volums arquitectònics: unió de parts convexes que es toquen ---------- */
const bb3=P=>[0,1,2].map(i=>[Math.min(...P.map(p=>p[i])),Math.max(...P.map(p=>p[i]))]);
/* arestes d'un conjunt de cares fragmentades: es parteixen les que són sobre una mateixa recta i es descarten les que separen cares coplanàries.
   Si l'angle entre les dues cares és petit (superfícies corbes), l'aresta és «suau»: només es dibuixa quan fa de contorn */
function edgU(F){const E=[];F.forEach(f=>f.p.forEach((a,i)=>{const b=f.p[(i+1)%f.p.length];if(len(sub(a,b))>1e-6)E.push({a,b,n:f.n})}));const done=new Array(E.length).fill(false),H=[],G=[];
  E.forEach((e,i)=>{if(done[i])return;const d=nrm(sub(e.b,e.a)),on=p=>len(cross(sub(p,e.a),d))<1e-6,L=[];for(let j=i;j<E.length;j++)if(!done[j]&&on(E[j].a)&&on(E[j].b)){done[j]=true;const s=dot(sub(E[j].a,e.a),d),t=dot(sub(E[j].b,e.a),d);L.push({s:Math.min(s,t),t:Math.max(s,t),n:E[j].n})}
    const T=[...new Set(L.flatMap(l=>[l.s,l.t]).map(x=>Math.round(x*1e6)/1e6))].sort((x,y)=>x-y);let pr=null;
    for(let k=0;k+1<T.length;k++){if(T[k+1]-T[k]<1e-5)continue;const m=(T[k]+T[k+1])/2,N=[];L.forEach(l=>{if(l.s<m&&l.t>m&&!N.some(n=>len(sub(n,l.n))<1e-6))N.push(l.n)});
      const o={a:add(e.a,mul(d,T[k])),b:add(e.a,mul(d,T[k+1])),N},ky=N.map(n=>n.map(x=>x.toFixed(4)).join()).sort().join('|');if(N.length<2){pr=null;continue}
      if(pr&&pr.ky===ky){pr.o.b=o.b;continue}pr={ky,o};(N.length===2&&dot(N[0],N[1])>.96?G:H).push(o)}});
  return{E:H.map(({a,b})=>({a,b})),G:G.map(o=>({a:o.a,b:o.b,n1:o.N[0],n2:o.N[1]}))}}
/* part d'una cara que queda fora d'un altre cos convex: les cares de contacte (normals oposades) desapareixen; de dues cares iguals coplanàries se'n conserva una */
function minusU(P,n,pls,keep){const pp=[];for(const pl of pls){const on=P.every(p=>Math.abs(dot(pl.n,p)-pl.d)<1e-7);if(on){if(dot(n,pl.n)>0&&keep)return[P];continue}pp.push(pl)}return minusC(P,pp)}
function UNI(L){const bx=L.map(b=>bb3(b.V)),tc=(a,b)=>[0,1,2].every(i=>a[i][0]<=b[i][1]+1e-7&&a[i][1]>=b[i][0]-1e-7),F=[];
  L.forEach((b,i)=>b.F.forEach(f=>{let P=[f.p];L.forEach((c,j)=>{if(j!==i&&tc(bx[i],bx[j]))P=P.flatMap(p=>minusU(p,f.n,c.pl,i<j))});P.forEach(p=>F.push({p,n:f.n}))}));
  const e=edgU(F),V=dedup(e.E.flatMap(x=>[x.a,x.b]));return{F,E:e.E,Es:e.G,V,parts:L}}
/* trossos petits de cara, per pintar bé el volum a l'espai */
function cells(F,s=.8){const out=[];F.forEach(f=>{let P=[f.p];[0,1,2].forEach(i=>{if(Math.abs(f.n[i])>.95)return;const a=Math.min(...f.p.map(p=>p[i])),b=Math.max(...f.p.map(p=>p[i])),n=[0,0,0];n[i]=1;for(let c=(Math.floor(a/s)+1)*s;c<b-1e-6;c+=s)P=P.flatMap(p=>[clipC(p,[{n,d:c}]),clipC(p,[{n:mul(n,-1),d:-c}])].filter(q=>q.length>=3))});P.forEach(p=>out.push({p,n:f.n}))});return out}
const silE=(B,d)=>(B.Es||[]).filter(e=>(dot(e.n1,d)>1e-6)!==(dot(e.n2,d)>1e-6));
/* parts convexes */
const BX=(x0,y0,z0,x1,y1,z1)=>SOL([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]]);
const EXT=(pf,ax,a,b)=>SOL(pf.flatMap(([s,z])=>ax==='x'?[[a,s,z],[b,s,z]]:[[s,a,z],[s,b,z]]));/* perfil convex (s, z) al llarg de l'eix x o y */
const GAB=(x0,y0,x1,y1,z,h,ax)=>ax==='x'?EXT([[y0,z],[y1,z],[(y0+y1)/2,z+h]],'x',x0,x1):EXT([[x0,z],[x1,z],[(x0+x1)/2,z+h]],'y',y0,y1);
const PYR=(x0,y0,x1,y1,z,h)=>SOL([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],[(x0+x1)/2,(y0+y1)/2,z+h]]);
const TRP=(x0,y0,x1,y1,z0,z1,d)=>SOL([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0+d,y0+d,z1],[x1-d,y0+d,z1],[x1-d,y1-d,z1],[x0+d,y1-d,z1]]);/* tronc de piràmide */
const STR=(x0,y0,x1,y1,z0,h,n,dir)=>Array.from({length:n},(_,i)=>{const t=i/n,u=(i+1)/n,z=z0+h*(i+1)/n;return dir==='+x'?BX(x0+(x1-x0)*t,y0,z0,x0+(x1-x0)*u,y1,z):dir==='-x'?BX(x1-(x1-x0)*u,y0,z0,x1-(x1-x0)*t,y1,z):BX(x0,y0+(y1-y0)*t,z0,x1,y0+(y1-y0)*u,z)});
/* edificis (parts convexes). Origen al centre de la projecció horitzontal, z = 0 a la base; caben dins d'un cub de 5 m */
const ARQ={
  casa:()=>[BX(-2.2,.2,0,2.2,2,1.8),GAB(-2.2,.2,2.2,2,1.8,1.1,'x'),BX(-2.2,-2,0,-.6,.2,1.3),EXT([[-2.2,1.3],[-.6,1.3],[-.6,1.75]],'y',-2,.2),BX(-.6,-2,0,2.2,-1.7,.5),BX(1.2,-.6,0,2.2,.2,.25)],
  temple:()=>[BX(-1.1,-2.2,.4,1.1,1.1,2),GAB(-1.1,-2.2,1.1,1.1,2,1.1,'y'),BX(-2.3,-2.4,0,2.3,2.4,.4),BX(-2,-1.9,.4,-1.1,.8,1.3),EXT([[-2,1.3],[-1.1,1.3],[-1.1,1.8]],'y',-1.9,.8),BX(1.1,-1.9,.4,2,.8,1.3),EXT([[1.1,1.3],[2,1.3],[1.1,1.8]],'y',-1.9,.8),EXT([[1.1,.4],[2.1,.4],[2.1,1.2],[1.1,1.9]],'x',-.8,.8)],
  mirador:()=>[...STR(-2.4,-2.1,-.2,-.9,0,2,8,'+x'),BX(-.2,-2.1,0,.3,1.9,2),BX(1.9,-2.1,0,2.4,1.9,2),BX(.3,-2.1,1.6,1.9,1.9,2),BX(1.7,1.2,2,2.4,1.9,3.6),BX(-.2,1.2,2,.5,1.9,3.6),BX(-.4,.9,3.6,2.4,1.9,3.95)],
  torre:()=>[BX(-2.2,-2.2,0,2.2,2.2,1),BX(-1.6,-1.2,1,1.6,2.2,2.2),PRI(NG(8,1.05,[0,.5],22.5),2.2,1.2),SOL(NG(8,1.05,[0,.5],22.5).map(p=>[p[0],p[1],3.4]).concat([[0,.5,4.5]])),...STR(-.7,-2.2,.7,-1.2,1,1.2,5,'+y')],
  pav:()=>[BX(-2.2,-2,0,2.2,2.2,1.2),TRP(-2,-.8,.6,1.8,1.2,3,.5),EXT([[.9,1.2],[2.2,1.2],[2.2,3.8],[.9,3]],'y',-.6,1.7),...STR(-1.3,-2.8,-.1,-2,0,1.2,4,'+y')]};
/* peça aleatòria: quatre tipus de conjunt amb mides i cobertes variables. Només cares planes, horitzontals, verticals o inclinades.
   Les cobertes dels cossos baixos queden sempre per sota del cos alt on s'entreguen */
function ARQR(seed){const r=rng(seed),L=[],ri=(a,b)=>Math.round((a+Math.floor(r()*(Math.round((b-a)/.2)+1))*.2)*10)/10,pk=a=>a[Math.floor(r()*a.length)],k=Math.floor(r()*4);
  const sh=(y0,y1,z,h,x0,x1)=>EXT([[y0,z],[y1,z],[y1,z+h]],'x',x0,x1);/* vessant que puja cap al fons */
  if(k===0){/* casa en L */const H=ri(2,2.6),w=ri(1.6,2.2),h=ri(.8,1.2),x=-2.2+w;L.push(BX(-2.2,.2,0,2.2,2.2,H),BX(-2.2,-2,0,x,.2,h));
    const t=pk(['g','s','f']);if(t==='g')L.push(GAB(-2.2,.2,2.2,2.2,H,ri(.8,1.2),'x'));else if(t==='s')L.push(sh(.2,2.2,H,ri(.6,1),-2.2,2.2));
    const u=t==='f'?pk(['g','s']):pk(['g','s','f']);if(u==='g')L.push(GAB(-2.2,-2,x,.2,h,.6,'y'));else if(u==='s')L.push(sh(-2,.2,h,.7,-2.2,x));
    const e=pk(['m','r','e']);if(e==='m')L.push(BX(x,-2,0,2.2,-1.7,.5));else if(e==='r')L.push(EXT([[-1.6,0],[.2,0],[.2,.7]],'x',x+.4,2.2));else L.push(...STR(x+.4,-1,2.2,.2,0,.8,4,'+y'))}
  else if(k===1){/* cossos esglaonats amb escala */const a=ri(.8,1.2),b=ri(1,1.4),x=ri(.6,1.2),c=(x-2.2)/2,z=a+b;L.push(BX(-2.2,-2.2,0,2.2,2.2,a),BX(-2.2,-.6,a,x,2.2,z),...STR(c-.6,-1.8,c+.6,-.6,a,b,5,'+y'));
    const t=pk(['s','p','t']);if(t==='s')L.push(BX(-2.2,.8,z,x,2.2,z+.6),sh(.8,2.2,z+.6,.7,-2.2,x));else if(t==='p')L.push(BX(c-.8,.2,z,c+.8,1.8,z+.8),PYR(c-.8,.2,c+.8,1.8,z+.8,1));else L.push(TRP(c-.8,.1,c+.8,1.7,z,z+ri(1,1.6),.4))}
  else if(k===2){/* sòcol amb un tronc de piràmide i un cos alt de coberta inclinada */const a=ri(.6,1.2),h=ri(1.2,1.8),H=h+ri(.4,.8);L.push(BX(-2.2,-2,0,2.2,2.2,a),TRP(-2,-.8,.4,1.6,a,a+h,.5),BX(.8,-.8,a,2.2,1.6,a+H),EXT(r()<.5?[[.8,a+H],[2.2,a+H],[2.2,a+H+.7]]:[[.8,a+H],[2.2,a+H],[.8,a+H+.7]],'y',-.8,1.6),...STR(-1.4,-2.6,-.2,-2,0,a,3,'+y'))}
  else{/* cos de perfil inclinat amb un porxo al davant */const H=ri(2.8,3.4),h=ri(1,1.6),c=ri(-.6,.2),e=ri(1.6,2),d=e-.5;L.push(EXT([[-2.2,0],[2.2,0],[2.2,e],[c+1.2,H],[c,H],[-2.2,h]],'y',0,2.2));
    L.push(BX(-.6,-1.8,0,-.2,0,d),BX(1.8,-1.8,0,2.2,0,d),BX(-.6,-1.8,d,2.2,0,d+.3));if(r()<.5)L.push(EXT([[-1.8,0],[0,0],[0,.8]],'x',-2.2,-.6));else L.push(BX(-2.2,-1.2,0,-.6,0,.6))}
  return r()<.5?L:L.map(b=>SOL(b.V.map(p=>[-p[0],p[1],p[2]])))}
const ARN={casa:'Casa amb pati',temple:'Capella a dues aigües',mirador:'Escala i mirador',torre:'Torre octogonal',pav:'Pavelló de plans inclinats',r:'Aleatòria'};
const mvS=(B,t)=>{const m=p=>add(p,t),F=B.F.map(f=>({p:f.p.map(m),n:f.n}));return{F,V:B.V.map(m),E:B.E.map(e=>({a:m(e.a),b:m(e.b)})),Es:(B.Es||[]).map(e=>({...e,a:m(e.a),b:m(e.b)}))}};
