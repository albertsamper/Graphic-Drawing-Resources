/* ---------- volums arquitectònics: conjunts de cossos convexos que es toquen ----------
   Origen al centre de la projecció horitzontal, z = 0 a terra. Només cares planes. sk: vèrtexs sense raig, per no carregar el dibuix. */
const PRZ=(P,z0,z1,o={})=>{const n=P.length,f=typeof z0==='function'?z0:()=>z0;return Object.assign(SOL(P.map(q=>[q[0],q[1],f(q[0],q[1])]).concat(P.map(q=>[q[0],q[1],z1])),[P.map((_,i)=>i),P.map((_,i)=>i+n)].concat(P.map((_,i)=>[i,(i+1)%n,(i+1)%n+n,i+n])),'z'),o)};
const EXO=(pf,ax,a,b,o={})=>{const n=pf.length,g=t=>pf.map(([s,z])=>ax==='x'?[t,s,z]:[s,t,z]);return Object.assign(SOL(g(a).concat(g(b)),[pf.map((_,i)=>i),pf.map((_,i)=>i+n)].concat(pf.map((_,i)=>[i,(i+1)%n,(i+1)%n+n,i+n])),'e'),o)};
const CNO=(P,z,ap,o={})=>{const n=P.length;return Object.assign(SOL(P.map(q=>[q[0],q[1],z]).concat([ap]),[P.map((_,i)=>i)].concat(P.map((_,i)=>[i,(i+1)%n,n])),'p'),o)};
const NGO=(n,r,c,a=0)=>Array.from({length:n},(_,i)=>{const t=a*R+i*TAU/n;return[c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)]});
/* tronc de piràmide: base rectangular i cares inclinades, amb un retranqueig d a dalt */
const TRO=(x0,y0,x1,y1,z0,z1,d)=>SOL(RCT(x0,y0,x1,y1).map(q=>[q[0],q[1],z0]).concat(RCT(x0+d,y0+d,x1-d,y1-d).map(q=>[q[0],q[1],z1])),BOXF,'b');
const STO=(x0,y0,x1,y1,h,n,d)=>Array.from({length:n},(_,i)=>{const t=i/n,u=(i+1)/n,z=h*(i+1)/n;return d==='x'?BOX(x0+(x1-x0)*t,y0,x0+(x1-x0)*u,y1,0,z):BOX(x0,y0+(y1-y0)*t,x1,y0+(y1-y0)*u,0,z)});
const ARQO={
  casa:()=>[GAB(-3,-.5,3,2.5,0,2.6,4.1,'x'),SHED(-3,-3,-.6,-.5,0,1.6,2.4,'y'),PRZ(RCT(1.4,0,2,.5),(x,y)=>2.6+y+.5,4.5),BOX(-.6,-3,3,-2.8,0,.9),BOX(2.8,-2.8,3,-.5,0,.9)],
  capella:()=>[GAB(-2,-1.5,2.4,1.5,0,2.2,3.5,'x'),SHED(2.4,-1,3.6,1,0,1.2,2,'-x'),SHED(-.6,-2.5,1.8,-1.5,0,1.1,1.8,'y'),BOX(-3.6,-1.9,-2,-.3,0,4.6),CNO(RCT(-3.6,-1.9,-2,-.3),4.6,[-2.8,-1.1,6])],
  temple:()=>[BOX(-3.1,-2.3,3.1,2.3,0,.3),BOX(-2.8,-2,2.8,2,.3,.6),BOX(-1.4,-1,1.8,1,.6,2.9),...[-1.6,-.55,.5,1.55].map(y=>BOX(-2.5,y-.2,-2.1,y+.2,.6,2.9)),...[-1.2,.2,1.6].flatMap(x=>[BOX(x-.2,-1.8,x+.2,-1.4,.6,2.9),BOX(x-.2,1.4,x+.2,1.8,.6,2.9)]),BOX(-2.7,-1.9,2.7,1.9,2.9,3.3),EXO([[-1.9,3.3],[1.9,3.3],[0,4.4]],'x',-2.7,2.7)],
  mirador:()=>[...STO(-3.7,-1.8,-1.2,-.4,2.2,5,'x'),BOX(-1.2,-1.8,-.05,1.6,0,2.2),BOX(1.85,-1.8,3,1.6,0,2.2),BOX(-.05,-1.8,1.85,1.6,1.75,2.2),...[[-1.1,-1.7],[2.6,-1.7],[-1.1,1.2],[2.6,1.2]].map(([x,y])=>BOX(x,y,x+.3,y+.3,2.2,4)),BOX(-1.5,-2.1,3.3,1.9,4,4.25)],
  torre:()=>[BOX(-2.3,-2,2.3,2.3,0,1),...[0,1,2].map(i=>BOX(-.8,-3.2+i*.4,.8,-2.8+i*.4,0,(i+1)*.25)),PRZ(NGO(8,1.6,[0,.2],22.5),1,4),CNO(NGO(8,1.6,[0,.2],22.5),4,[0,.2,5.7])],
  esg:()=>[BOX(-2.4,-2,2,2,0,2),BOX(-1.8,-1.4,1.4,1.6,2,3.8),BOX(-1.2,-.4,.8,1.2,3.8,5.4),BOX(2,-1.4,3.6,1.4,0,1.2)],
  pav:()=>[BOX(-2.5,-2.1,2.5,2.1,0,1.4),TRO(-2.2,-1.2,.8,1.8,1.4,3.6,.6),SHED(1.2,-.9,2.5,1.5,1.4,3.6,4.5,'x'),GAB(-1.7,-2.9,.3,-2.1,0,.8,1.3,'y')]};
/* conjunts grans del generador (dificultat 5) */
Object.assign(ARQO,{
  masia:()=>[GAB(-4.4,-.6,1.4,3,0,3,4.6,'x'),BOX(1.4,-.6,3.8,1.8,0,5.4),CNO(RCT(1.4,-.6,3.8,1.8),5.4,[2.6,.6,7]),SHED(-4.4,-2.6,-1.6,-.6,0,1.7,2.6,'y'),PRZ(RCT(-3.4,.1,-2.8,.6),(x,y)=>3+(y+.6)*1.6/1.8,5),BOX(-1.6,-2.8,3.8,-2.6,0,1),BOX(3.6,-2.6,3.8,-.6,0,1),SHED(1.4,1.8,3.8,3,0,1.8,2.5,'-y')],
  nau:()=>[...[-4,-1.6,.8].map(x=>SHED(x,-1.4,x+2.4,2,0,2.2,3.7,'x')),BOX(3.2,-.4,4.8,1.2,0,5),CNO(RCT(3.2,-.4,4.8,1.2),5,[4,.4,6.4]),BOX(-3.2,-2.7,.4,-1.4,0,.6),BOX(-3.4,-2.9,.6,-1.4,2,2.2),BOX(-3.4,-2.9,-3.15,-2.65,.0,2),BOX(.35,-2.9,.6,-2.65,0,2),WEDGE(.4,-2.65,2.4,-1.5,0,.6,'-x')],
  pont:()=>[BOX(-4.4,-1.8,-1.8,2.2,0,5),BOX(-3.6,-1,-2.4,1.4,5,5.8),GAB(1.8,-2.2,4.6,2.2,0,3.2,4.4,'y'),BOX(-1.8,-.4,1.8,1,2.2,3.1),...STO(-1.8,-1.6,.6,-.4,2.2,5,'-x'),SHED(1.8,-3.4,3.6,-2.2,0,1.2,1.9,'y')],
  basil:()=>[GAB(-2.6,-1.2,4,1.2,0,3.4,4.8,'x'),SHED(-2.6,-2.6,4,-1.2,0,1.6,2.5,'y'),SHED(-2.6,1.2,4,2.6,0,1.6,2.5,'-y'),BOX(-4.2,-2.4,-2.6,-.8,0,4.8),CNO(RCT(-4.2,-2.4,-2.6,-.8),4.8,[-3.4,-1.6,6.6]),BOX(-4.2,.8,-2.6,2.4,0,4.8),CNO(RCT(-4.2,.8,-2.6,2.4),4.8,[-3.4,1.6,6.6]),BOX(-3.8,-.8,-2.6,.8,0,3),SHED(4,-.9,5.2,.9,0,1.6,2.6,'-x')],
  conj:()=>[GAB(-4.4,.8,4.4,3.4,0,3,4.3,'x'),SHED(-4.4,-2.8,-2.4,.8,0,1.6,2.6,'-x'),BOX(2,-2.8,4.4,-.4,0,5.2),CNO(RCT(2,-2.8,4.4,-.4),5.2,[3.2,-1.6,6.8]),BOX(2.6,-.4,4.4,.8,0,2.2),BOX(-2.4,-2.8,-.6,-2.6,0,1),BOX(.6,-2.8,2,-2.6,0,1),PRZ(NGO(6,.6,[0,-.9],0),0,.7)]});
const ONM={casa:'Casa amb pati',capella:'Capella i campanar',temple:'Temple porticat',mirador:'Escala i mirador',torre:'Torre octogonal',esg:'Torre esglaonada',pav:'Pavelló de plans inclinats',masia:'Masia amb torre',nau:'Nau amb coberta de dents de serra',pont:'Dos blocs units per un pont',basil:'Basílica amb dues torres',conj:'Conjunt amb pati i torre'};
const OBJ=(ks,d,s='Volum simple')=>sg('ob','Objecte',[...(s?[['s',s]]:[]),...ks.map(k=>[k,ONM[k]||({b:'Façana amb balcons',xe:'Coberta amb xemeneia i llucana'})[k]])],d);
const isA=v=>v.ob&&v.ob!=='s',smp=c=>({...c,sh:v=>!isA(v)});
const mvO=(S,t)=>S.map(s=>{const m=s.V.map(p=>add(p,t));return{...s,V:m,F:s.F.map(f=>({...f,p:f.p.map(p=>add(p,t))}))}});
const rtO=(S,th)=>th?S.map(s=>Object.assign(ROT(s,th,[0,0]),{sm:s.sm,sk:s.sk})):S;
const bxO=S=>{const P=S.flatMap(s=>s.V);return[0,1,2].map(i=>[Math.min(...P.map(p=>p[i])),Math.max(...P.map(p=>p[i]))])};
const arqO=(k,th=0)=>rtO(ARQO[k](),th);
/* en dièdric: l'edifici davant del PV, a la distància y */
const arqD=(k,y,th=0)=>{const S=arqO(k,th);return mvO(S,[0,-y-bxO(S)[1][1],0])};
/* façana amb balcons, cornisa i portal */
const FAC=(vol,y0=0)=>mvO([BOX(0,0,7,3.5,0,6.4),BOX(0,-.5,7,0,6,6.4),...[[.6,2.4],[4.6,6.4]].flatMap(([a,b])=>[2,4].flatMap(z=>[BOX(a,-vol,b,0,z,z+.2),BOX(a,-vol,b,-vol+.12,z+.2,z+.95)])),BOX(2.9,-vol*.8,4.1,0,2.6,2.8),BOX(3,-.12,4,0,0,.2)],[0,y0,0]);
/* coberta a dues aigües amb xemeneia i llucana. La llucana té el mateix pendent que la coberta i totes les mides en alçada depenen de t:
   ràfecs i carener moren sobre el vessant, a ye i ym en projecció horitzontal, sempre abans del carener principal (y = 0) */
const XEM=(p,hx,ax='x')=>{const t=Math.tan(p*R),zr=y=>1.8+(y+2.6)*t,x0=-2.2,x1=-.6,m=(x0+x1)/2,yt=-2.1,ye=-1.1,ym=ye+(x1-x0)/2,
    S=[GAB(-3.2,-2.6,3.2,2.6,0,1.8,zr(0),'x'),PRZ(RCT(1.3,-1.2,1.9,-.6),(x,y)=>zr(y),zr(-.6)+hx),
    SOL([[x0,yt,zr(yt)],[x1,yt,zr(yt)],[x1,yt,zr(ye)],[m,yt,zr(ym)],[x0,yt,zr(ye)],[x1,ye,zr(ye)],[m,ym,zr(ym)],[x0,ye,zr(ye)]],[[0,1,2,3,4],[1,5,2],[0,4,7],[2,5,6,3],[3,6,7,4],[0,7,6,5,1]],'l')];return ax==='x'?S:rtO(S,90)};
