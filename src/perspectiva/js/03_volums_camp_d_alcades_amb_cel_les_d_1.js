/* ---------- volums: camp d'alçades amb cel·les d'1 m i coberta a dues aigües ---------- */
const DIRS=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
/* cobertes (una o més) i buits a nivell de terra (porxos i passos): vTop dona l'alçada lliure d'una cel·la */
const rfs=X=>!X.rf?[]:Array.isArray(X.rf)?X.rf:[X.rf];
const vTop=(X,i,j)=>(X.vd||[]).reduce((z,b)=>i>=b[0]&&i<b[2]&&j>=b[1]&&j<b[3]?Math.max(z,b[4]):z,0);
const quad=(c,a,b)=>[add(add(c,mul(a,-.5)),mul(b,-.5)),add(add(c,mul(a,.5)),mul(b,-.5)),add(add(c,mul(a,.5)),mul(b,.5)),add(add(c,mul(a,-.5)),mul(b,.5))];
function hfP(X,cov,gab){const{Hm,W,Dp}=X,g=(i,j)=>i>=0&&j>=0&&i<W&&j<Dp?Hm[i][j]:0,
    oc=(i,j,k)=>k>=0&&k<g(i,j)&&k>=vTop(X,i,j),ex=(i,j,k,d)=>{if(!oc(i,j,k))return false;if(d[2]>0)return k===g(i,j)-1&&!cov(i,j);if(d[2]<0)return k>0&&!oc(i,j,k-1);return!oc(i+d[0],j+d[1],k)},o=[];
  for(let i=0;i<W;i++)for(let j=0;j<Dp;j++)for(let k=0;k<g(i,j);k++)for(const d of DIRS){if(!ex(i,j,k,d))continue;
    const a=d[2]?[1,0,0]:[0,0,1],b=cross(d,a),sd=[mul(b,-1),a,b,mul(a,-1)],f=sd.map(s=>!ex(i+s[0],j+s[1],k+s[2],d));
    if(!d[2]&&gab&&gab(i,j,d)&&k===g(i,j)-1)sd.forEach((s,q)=>{if(s[2]===1)f[q]=false});
    o.push({p:quad(add([i+.5,j+.5,k+.5],mul(d,.5)),a,b),fl:f,n:d,r:0})}
  return o}
function subT(a,b,c,f,o){const l=Math.max(len(sub(a,b)),len(sub(b,c)),len(sub(c,a)));if(l<=1.05){o.push([a,b,c,f]);return}
  const m=(p,q)=>mul(add(p,q),.5),ab=m(a,b),bc=m(b,c),ca=m(c,a);
  subT(a,ab,ca,[f[0],0,f[2]],o);subT(ab,b,bc,[f[0],f[1],0],o);subT(ca,bc,c,[0,f[1],f[2]],o);subT(ab,bc,ca,[0,0,0],o)}
function polyP(Q,ef,n){const o=[];for(let i=1;i<Q.length-1;i++)subT(Q[0],Q[i],Q[i+1],[i===1&&ef[0],ef[i],i===Q.length-2&&ef[Q.length-1]],o);return o.map(([a,b,c,f])=>({p:[a,b,c],fl:f.map(Boolean),n,r:1}))}
/* rf.k: sense valor, dues aigües; 'p', piràmide */
const ridgeZ=rf=>rf.k==='p'?rf.H+Math.min(rf.x1-rf.x0,rf.y1-rf.y0)/2*Math.tan(rf.al*R):rf.H+(rf.ax==='x'?rf.y1-rf.y0:rf.x1-rf.x0)/2*Math.tan(rf.al*R);
function roofP(rf){const{x0,y0,x1,y1,H}=rf,z=ridgeZ(rf);let Q;
  if(rf.k==='p'){const a=[(x0+x1)/2,(y0+y1)/2,z];Q=[[[x0,y0,H],[x1,y0,H],a],[[x1,y0,H],[x1,y1,H],a],[[x1,y1,H],[x0,y1,H],a],[[x0,y1,H],[x0,y0,H],a]]}
  else if(rf.ax==='x'){const m=(y0+y1)/2;Q=[[[x0,y0,H],[x1,y0,H],[x1,m,z],[x0,m,z]],[[x1,y1,H],[x0,y1,H],[x0,m,z],[x1,m,z]],[[x0,y1,H],[x0,y0,H],[x0,m,z]],[[x1,y0,H],[x1,y1,H],[x1,m,z]]]}
  else{const m=(x0+x1)/2;Q=[[[x1,y0,H],[x1,y1,H],[m,y1,z],[m,y0,z]],[[x0,y1,H],[x0,y0,H],[m,y0,z],[m,y1,z]],[[x0,y0,H],[x1,y0,H],[m,y0,z]],[[x1,y1,H],[x0,y1,H],[m,y1,z]]]}
  const bc=[(x0+x1)/2,(y0+y1)/2,H];let o=[];
  Q.forEach(P=>{let n=nrm(cross(sub(P[1],P[0]),sub(P[2],P[0])));const ce=mul(P.reduce((s,p)=>add(s,p),[0,0,0]),1/P.length);if(dot(n,sub(ce,bc))<0){P=P.slice().reverse();n=mul(n,-1)}
    const ef=P.map((p,k)=>!(P.length===3&&rf.k!=='p'&&Math.abs(p[2]-H)<1e-9&&Math.abs(P[(k+1)%3][2]-H)<1e-9));o=o.concat(polyP(P,ef,n))});
  return o}
const TR=(o,p)=>{const c=Math.cos(o.th),s=Math.sin(o.th);return[p[0]*c-p[1]*s+o.tx,p[0]*s+p[1]*c+o.ty,p[2]]};
const TN=(o,n)=>{const c=Math.cos(o.th),s=Math.sin(o.th);return[n[0]*c-n[1]*s,n[0]*s+n[1]*c,n[2]]};
function outl(X){const{Hm,W,Dp}=X,g=(i,j)=>i>=0&&j>=0&&i<W&&j<Dp?Hm[i][j]:0,E={},ad=(k,s)=>{(E[k]=E[k]||[]).push(s)};
  for(let i=0;i<W;i++)for(let j=0;j<Dp;j++){const h=g(i,j);if(!h)continue;if(!g(i+1,j))ad('X|'+(i+1)+'|'+h,j);if(!g(i-1,j))ad('x|'+i+'|'+h,j);if(!g(i,j+1))ad('Y|'+(j+1)+'|'+h,i);if(!g(i,j-1))ad('y|'+j+'|'+h,i)}
  const S=[];Object.entries(E).forEach(([k,L])=>{const[t,vs,hs]=k.split('|'),v=+vs,h=+hs,isX=t.toLowerCase()==='x';L.sort((a,b)=>a-b);let s=L[0],e=L[0]+1;
    const push=()=>S.push({a:isX?[v,s]:[s,v],b:isX?[v,e]:[e,v],H:h});
    for(let q=1;q<L.length;q++){if(L[q]===e)e++;else{push();s=L[q];e=s+1}}push()});
  return S}
function hLab(X,cov){const{Hm,W,Dp}=X,seen=new Set(),o=[];
  for(let i=0;i<W;i++)for(let j=0;j<Dp;j++){if(!Hm[i][j]||cov(i,j)||seen.has(i+','+j))continue;const h=Hm[i][j],st=[[i,j]],cl=[];seen.add(i+','+j);
    while(st.length){const[a,b]=st.pop();cl.push([a,b]);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const x=a+dx,y=b+dy,k=x+','+y;if(x>=0&&y>=0&&x<W&&y<Dp&&!seen.has(k)&&Hm[x][y]===h&&!cov(x,y)){seen.add(k);st.push([x,y])}})}
    const m=[cl.reduce((s,c)=>s+c[0],0)/cl.length+.5,cl.reduce((s,c)=>s+c[1],0)/cl.length+.5],best=cl.reduce((b,c)=>Math.hypot(c[0]+.5-m[0],c[1]+.5-m[1])<Math.hypot(b[0]+.5-m[0],b[1]+.5-m[1])?c:b);o.push({p:[best[0]+.5,best[1]+.5],z:h})}
  rfs(X).forEach(rf=>{const q=rf.ax==='x'?[(rf.x0+rf.x1)/2,rf.y0+(rf.y1-rf.y0)*.3]:[rf.x0+(rf.x1-rf.x0)*.3,(rf.y0+rf.y1)/2];o.push({p:q,z:ridgeZ(rf),rf:1})});
  return o}
function mkM(X){const RF=rfs(X),rfAt=(i,j)=>RF.find(rf=>i>=rf.x0&&i<rf.x1&&j>=rf.y0&&j<rf.y1),cov=(i,j)=>!!rfAt(i,j),gab=RF.length?(i,j,d)=>{const rf=rfAt(i,j);return!!rf&&rf.k!=='p'&&(rf.ax==='x'?d[0]!==0:d[1]!==0)}:null,o={th:X.th,tx:X.tx,ty:X.ty};
  let pc=hfP(X,cov,gab);RF.forEach(rf=>{pc=pc.concat(roofP(rf))});
  pc=pc.map(q=>({p:q.p.map(p=>TR(o,p)),fl:q.fl,n:TN(o,q.n),r:q.r}));
  const vs=[],vt=(i,j)=>i>=0&&j>=0&&i<X.W&&j<X.Dp?vTop(X,i,j):0;if(X.vd)for(let i=0;i<=X.W;i++)for(let j=0;j<=X.Dp;j++){if(vt(i,j)!==vt(i-1,j))vs.push([TR(o,[i,j,0]),TR(o,[i,j+1,0])]);if(vt(i,j)!==vt(i,j-1))vs.push([TR(o,[i,j,0]),TR(o,[i+1,j,0])])}
  const seg=outl(X).map(s=>({a:TR(o,[s.a[0],s.a[1],0]),b:TR(o,[s.b[0],s.b[1],0]),H:s.H})),vh={};
  seg.forEach(s=>[s.a,s.b].forEach(p=>{const k=p[0].toFixed(4)+','+p[1].toFixed(4);vh[k]={p,H:Math.max(vh[k]?vh[k].H:0,s.H)}}));
  return{pc,seg,vs,vtx:Object.values(vh),lab:hLab(X,cov).map(l=>({...l,p:TR(o,[l.p[0],l.p[1],0])})),Hx:Math.max(...pc.flatMap(q=>q.p.map(p=>p[2]))),
    u1:[Math.cos(X.th),Math.sin(X.th),0],u2:[-Math.sin(X.th),Math.cos(X.th),0],X}}
/* edificis: cossos [x0,y0,x1,y1,alçada] (mana l'últim), buits [x0,y0,x1,y1,alçada lliure] i cobertes */
const EDS={
  casa:{n:'Casa amb pati',W:9,D:7,b:[[0,3,9,7,3],[6,0,9,3,2],[0,0,6,1,1],[0,1,1,3,1]],rf:[{x0:0,y0:3,x1:9,y1:7,H:3,al:35,ax:'x'}],t:'El cos principal té una coberta a dues aigües de 35°, amb el ràfec a 3 m.'},
  capella:{n:'Capella i campanar',W:10,D:6,b:[[2,1,9,5,3],[9,2,10,4,2],[0,2,2,5,2],[0,0,2,2,7]],rf:[{x0:2,y0:1,x1:9,y1:5,H:3,al:35,ax:'x'},{x0:0,y0:0,x1:2,y1:2,H:7,al:60,ax:'x',k:'p'}],t:'La nau té una coberta a dues aigües de 35°, amb el ràfec a 3 m, i el campanar es cobreix amb una piràmide que arrenca a 7 m.'},
  porxo:{n:'Casa amb porxo',W:10,D:7,b:[[0,0,10,7,4],[3,2,10,7,7]],vd:[[1,0,3,2,3],[4,0,6,2,3],[7,0,9,2,3],[0,1,10,2,3]],t:'La línia discontínua de la projecció horitzontal indica un porxo amb pilars, de 3 m d’alçada lliure.'},
  torre:{n:'Torre esglaonada',W:8,D:8,b:[[0,1,8,8,2],[1,2,7,7,4],[2,3,6,6,7],[3,0,5,1,1]],rf:[{x0:2,y0:3,x1:6,y1:6,H:7,al:45,ax:'x',k:'p'}],t:'El cos més alt té una coberta de quatre vessants que es troben en un punt, amb el ràfec a 7 m.'},
  mirador:{n:'Escala i mirador',W:9,D:5,b:[[0,0,1,3,1],[1,0,2,3,2],[2,0,3,3,3],[3,0,7,3,4],[7,0,9,3,8],[3,3,9,5,2]],vd:[[4,0,6,3,3]],t:'La línia discontínua de la projecció horitzontal indica un pas de 3 m d’alçada lliure sota la plataforma.'},
  volada:{n:'Casa en voladís',W:9,D:7,b:[[0,2,9,5,3],[0,5,3,7,1],[3,0,6,7,6]],vd:[[3,0,6,2,3],[3,5,6,7,3]],t:'La línia discontínua de la projecció horitzontal indica la part del cos alt que vola, a 3 m de terra.'}};
const edX=(k,fx)=>memo('ed'+k+(fx?1:0),()=>{const e=EDS[k],W=e.W,f=b=>fx?[W-b[2],b[1],W-b[0],b[3],b[4]]:b,Hm=[...Array(W)].map(()=>Array(e.D).fill(0));e.b.map(f).forEach(([a,b,c,d,h])=>{for(let i=a;i<c;i++)for(let j=b;j<d;j++)Hm[i][j]=h});
  return{Hm,W,Dp:e.D,vd:(e.vd||[]).map(f),rf:(e.rf||[]).map(r=>fx?{...r,x0:W-r.x1,x1:W-r.x0}:r)}});
/* edificis grans del generador (dificultat 5): les alçades i els pendents canvien a cada exercici */
const EDG={
  pont:r=>{const H=pick(r,[7,8]),h=pick(r,[5,6]),p=pick(r,[30,35,40]);return{n:'Dos blocs units per un pont',W:13,D:8,b:[[0,0,4,7,H],[0,0,2,3,H-3],[9,1,13,8,h],[4,3,9,6,h],[4,0,6,1,1],[4,1,6,2,2],[4,2,6,3,3],[9,0,13,1,2]],vd:[[4,3,9,6,3]],rf:[{x0:9,y0:1,x1:13,y1:8,H:h,al:p,ax:'y'}],t:'La línia discontínua de la projecció horitzontal indica un pas de 3 m d’alçada lliure sota el pont. El bloc baix té una coberta a dues aigües de '+p+'°, amb el ràfec a '+h+' m.'}},
  masia:r=>{const p=pick(r,[30,35,40]),T=pick(r,[7,8]);return{n:'Masia amb torre i porxo',W:13,D:9,b:[[0,3,9,9,4],[9,4,12,7,T],[9,7,13,9,2],[12,4,13,7,3],[0,0,9,3,3],[9,2,11,4,1]],vd:[[1,0,3,3,2],[4,0,6,3,2],[7,0,8,3,2],[0,1,9,3,2]],rf:[{x0:0,y0:3,x1:9,y1:9,H:4,al:p,ax:'x'},{x0:9,y0:4,x1:12,y1:7,H:T,al:45,ax:'x',k:'p'}],t:'El cos principal té una coberta a dues aigües de '+p+'°, amb el ràfec a 4 m, i la torre es cobreix amb una piràmide que arrenca a '+T+' m. La línia discontínua de la projecció horitzontal indica un porxo amb pilars, de 2 m d’alçada lliure.'}},
  escola:r=>{const T=pick(r,[8,9]),h=pick(r,[5,6]);return{n:'Bloc esglaonat amb terrasses',W:13,D:10,b:[[0,2,13,10,3],[1,4,9,10,h],[2,6,6,10,T],[9,5,13,9,h],[0,2,2,4,1],[7,1,11,2,2],[7,0,11,1,1],[3,3,5,4,4]],vd:[[11,5,13,9,3]],rf:[{x0:2,y0:6,x1:6,y1:10,H:T,al:45,ax:'x',k:'p'}],t:'El cos més alt té una coberta de quatre vessants que es troben en un punt, amb el ràfec a '+T+' m. La línia discontínua de la projecció horitzontal indica la part que vola, a 3 m de terra.'}},
  nau:r=>{const p=pick(r,[30,35,45]),h=pick(r,[3,4]),T=pick(r,[7,8]);return{n:'Nau de tres cobertes amb torre',W:12,D:11,b:[[0,3,12,9,h],[8,9,11,11,T],[0,9,5,11,2],[1,1,8,3,2],[2,0,5,1,1],[10,0,12,3,h]],vd:[[10,0,12,2,2]],rf:[0,4,8].map(x=>({x0:x,y0:3,x1:x+4,y1:9,H:h,al:p,ax:'y'})),t:'La nau té tres cobertes iguals a dues aigües, de '+p+'°, amb el ràfec a '+h+' m. La línia discontínua de la projecció horitzontal indica un cos que vola, a 2 m de terra.'}},
  claustre:r=>{const p=pick(r,[30,35,40]),T=pick(r,[8,9]);return{n:'Claustre amb torre',W:13,D:11,b:[[0,0,13,11,3],[3,3,10,7,0],[0,7,13,11,5],[10,0,13,3,T],[0,0,2,2,5],[4,2,6,3,2]],vd:[[6,0,8,3,2]],rf:[{x0:0,y0:7,x1:13,y1:11,H:5,al:p,ax:'x'},{x0:10,y0:0,x1:13,y1:3,H:T,al:60,ax:'x',k:'p'}],t:'Quatre cossos tanquen un pati. El del fons té una coberta a dues aigües de '+p+'°, amb el ràfec a 5 m, i la torre es cobreix amb una piràmide que arrenca a '+T+' m. La línia discontínua de la projecció horitzontal indica un pas de 2 m d’alçada lliure.'}},
  basilica:r=>{const p=pick(r,[35,40,45]),T=pick(r,[8,9]);return{n:'Basílica amb dues torres',W:14,D:10,b:[[2,2,13,8,3],[2,3,14,7,6],[0,3,2,7,5],[0,1,2,3,T],[0,7,2,9,T],[8,0,11,3,4],[8,7,11,10,4]],rf:[{x0:2,y0:3,x1:14,y1:7,H:6,al:p,ax:'x'},{x0:0,y0:1,x1:2,y1:3,H:T,al:60,ax:'x',k:'p'},{x0:0,y0:7,x1:2,y1:9,H:T,al:60,ax:'x',k:'p'},{x0:8,y0:0,x1:11,y1:3,H:4,al:30,ax:'y'},{x0:8,y0:7,x1:11,y1:10,H:4,al:30,ax:'y'}],t:'La nau central té una coberta a dues aigües de '+p+'°, amb el ràfec a 6 m, i les dues capelles laterals, de 30°, amb el ràfec a 4 m. Les dues torres es cobreixen amb piràmides que arrenquen a '+T+' m.'}}};
const edXo=(e,fx)=>{const W=e.W,f=b=>fx?[W-b[2],b[1],W-b[0],b[3],b[4]]:b,Hm=[...Array(W)].map(()=>Array(e.D).fill(0));e.b.map(f).forEach(([a,b,c,d,h])=>{for(let i=a;i<c;i++)for(let j=b;j<d;j++)Hm[i][j]=h});
  return{Hm,W,Dp:e.D,vd:(e.vd||[]).map(f),rf:(e.rf||[]).map(q=>fx?{...q,x0:W-q.x1,x1:W-q.x0}:q)}};
const isE=v=>v.ob&&v.ob!=='s',edM=(v,th,tx,ty=0)=>memo('em'+[v.ob,th,tx,ty].join(),()=>mkM({...edX(v.ob),th,tx,ty}));
const boxX=(a,b,H)=>({Hm:[...Array(a)].map(()=>Array(b).fill(H)),W:a,Dp:b});

