/* ---------- controls ---------- */
const sl=(k,l,min,max,st,v,u)=>({t:'s',k,l,min,max,st,v,u}),sg=(k,l,o,v)=>({t:'g',k,l,o,v}),ck=(k,l,v)=>({t:'c',k,l,v});
const ST=sg('st','Pas',[[0,'Enunciat'],[1,'Pas 1'],[2,'Pas 2'],[3,'Solució']],0);
const ST5=sg('st','Pas',[[0,'Enunciat'],[1,'Pas 1'],[2,'Pas 2'],[3,'Pas 3'],[4,'Solució']],0);
const ST6=sg('st','Pas',[[0,'Enunciat'],[1,'Pas 1'],[2,'Pas 2'],[3,'Pas 3'],[4,'Pas 4'],[5,'Solució']],0);
const env3=(S,M,st)=>{if(st<2)return;const K=envK(M),E=K.L,cn=[E(0,0),E(K.W,0),E(K.W,K.D),E(0,K.D)];[0,K.Hx].forEach(z=>cn.forEach((p,i)=>{const q=cn[(i+1)%4];ln(S,[p[0],p[1],z],[q[0],q[1],z],A(C.acc,.9),1.4,1)}));cn.slice(1).forEach(p=>ln(S,p,[p[0],p[1],K.Hx],A(C.acc,.9),1.4,1));ln(S,cn[0],[cn[0][0],cn[0][1],K.Hx],C.acc,3.4);tx(S,[cn[0][0],cn[0][1],K.Hx],'A',C.acc,[8,-8])};
/* un punt del quadre, a l'espai; arc de centre o entre dos punts; perspectiva de la planta i de la capsa envolupant sobre el quadre */
const onQ=p=>[p[0],0,p[1]];
function arcE(S,o,a,b,col,w,d){const u=sub(a,o),r=len(u),e=mul(u,1/r),q=sub(b,o),k=cross(u,q),m=cross(mul(k,1/len(k)),e),an=Math.acos(Math.max(-1,Math.min(1,dot(e,q)/len(q)))),at=t=>add(o,add(mul(e,r*Math.cos(an*t)),mul(m,r*Math.sin(an*t))));for(let i=0;i<32;i++)ln(S,at(i/32),at((i+1)/32),col,w,d)}
function envQ(S,M,c,Fs){const K=envK(M),E=K.L,q=(u,v,z)=>onQ(PJ(c,E(u,v,z))),cn=[[0,0],[K.W,0],[K.W,K.D],[0,K.D]],A0=E(0,0);
  cn.forEach(([u,v],i)=>{const[a,b]=cn[(i+1)%4];[0,K.Hx].forEach(z=>ln(S,q(u,v,z),q(a,b,z),C.acc,z?1.5:2.2,0));if(i)ln(S,q(u,v,0),q(u,v,K.Hx),C.acc,1.5)});
  (Fs||[]).forEach(F=>[0,K.Hx].forEach(z=>ln(S,[A0[0],0,z],onQ(F),A(C.acc,.5),1)));
  tops(M).forEach(f=>f.p.forEach((p,i)=>{const r=f.p[(i+1)%f.p.length];if(f.fl[i])ln(S,onQ(PJ(c,[p[0],p[1],0])),onQ(PJ(c,[r[0],r[1],0])),C.ink,1.2)}));
  K.lv.forEach(z=>{const p=[A0[0],0,z];pt(S,p,C.acc,'',2.8);tx(S,p,'+'+fl(z),C.acc,[-9,0],'right')})}
const tops=M=>M.pc.filter(q=>q.n[2]>.15);
/* abatiment de V sobre el quadre, al voltant de la LH */
function abV(S,c,Fs,al=1){const P0=[c.vx,0,c.h],Va=[c.vx,0,c.h-c.d];arcE(S,P0,V3(c),Va,A(C.mute,.95*al),1.3,1);ln(S,P0,Va,A(C.mute,.8*al),1.1,'dot');Fs.forEach(F=>ln(S,Va,onQ(F),A(C.vt,.7*al),1.3,1));pt(S,Va,C.vt,'Vₐ',3.8)}
const fu=(u,v)=>u==='m'?fmt(v,1)+' m':u==='°'?Math.round(v)+'°':u==='mm'?Math.round(v)+' mm':String(Math.round(v));
const NS=()=>1+Math.floor(Math.random()*2e9);
const BL=[{n:'Fonaments',i:'<circle cx="5.5" cy="14" r="2.4" fill="currentColor" stroke="none"/><path d="M8 14l16-9M8 14l16 9"/><path d="M19 7.8v12.4" opacity=".6"/>'},{n:'Perspectiva',i:'<path d="M3 21l10 4 12-6V8L13 4 3 9z"/><path d="M13 13v12M3 9l10 4 12-5"/>'},{n:'Generador',i:'<rect x="4" y="4" width="20" height="20" rx="4"/><circle cx="10" cy="10" r="1.7" fill="currentColor"/><circle cx="14" cy="14" r="1.7" fill="currentColor"/><circle cx="18" cy="18" r="1.7" fill="currentColor"/>'}];
const LEGS=[['vt','Punts de fuga'],['hz','Raigs visuals'],['acc','Rectes de fuga i alçades reals'],['ink','LT, LH i arestes']];
const OBJ=(d,ks=Object.keys(EDS))=>sg('ob','Objecte',[['s','Prisma'],...ks.map(k=>[k,EDS[k].n])],d),smp=c=>({...c,sh:v=>!isE(v)});
const elM=v=>isE(v)?edM(v,0,v.x-EDS[v.ob].W/2,v.y):memo('el'+[v.x,v.y].join(),()=>mkM({...boxX(4,3,3),th:0,tx:v.x-2,ty:v.y}));
const frM=v=>isE(v)?edM(v,0,v.x+2.5-EDS[v.ob].W/2):memo('fr'+[v.a,v.b,v.H,v.x,v.y].join(),()=>mkM({...boxX(v.a,v.b,v.H),th:0,tx:v.x,ty:0}));
const anM=v=>isE(v)?edM(v,v.th*R,v.x):memo('an'+[v.th,v.a,v.b,v.H,v.x,v.y].join(),()=>mkM({...boxX(v.a,v.b,v.H),th:v.th*R,tx:v.x,ty:0}));
/* casa de les rectes límit: la coberta de sempre, sola o amb un porxo de pilars al davant */
const lmM=v=>memo('lm'+[v.ob,v.th,v.a,v.b,v.H,v.al,v.x].join(),()=>isE(v)?mkM((({a,b,H})=>{const hp=Math.max(2,H-1),vd=[[0,1,a,2,hp-1]];for(let i=1;i<a;i++)if(i%3&&i<a-1)vd.push([i,0,i+1,1,hp-1]);return{Hm:[...Array(a)].map(()=>Array(b+2).fill(H).fill(hp,0,2)),W:a,Dp:b+2,vd,rf:{x0:0,y0:2,x1:a,y1:b+2,H,al:v.al,ax:'x'},th:v.th*R,tx:v.x,ty:0}})(v)):mkM({...boxX(v.a,v.b,v.H),rf:{x0:0,y0:0,x1:v.a,y1:v.b,H:v.H,al:v.al,ax:'x'},th:v.th*R,tx:v.x,ty:0}));
const PLN=[['tot','Totes'],['h','Horitzontals'],['f1','Façanes cap a F₁'],['f2','Façanes cap a F₂'],['v1','Vessant davanter'],['v2','Vessant posterior']];
const plOf=(q,M)=>q.r&&q.n[2]>.1?(dot(q.n,M.u2)<0?'v1':'v2'):q.n[2]>.9?'h':Math.abs(dot(q.n,M.u2))>.9?'f1':'f2';

