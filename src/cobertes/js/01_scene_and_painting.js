/* ---------- scene and painting ---------- */
const sc=()=>({U:[],P:[],L:[],D:[],T:[]});
const pg=(S,p,f,s,w=1,u)=>{const o={p,f,s,w};(u?S.U:S.P).push(o);return o};
const ln=(S,a,b,c,w=1.5,d,u)=>S.L.push({a,b,c,w,d,u});
const pt=(S,p,c,t,r=4.5)=>S.D.push({p,c,t,r});
const tx=(S,p,t,c,o,al)=>S.T.push({p,t,c,o,al});
const arr=(S,a,b,c,w=2,k=.38)=>{ln(S,a,b,c,w);const g=Math.atan2(b[1]-a[1],b[0]-a[0]);[2.6,-2.6].forEach(s=>ln(S,b,[b[0]+k*Math.cos(g+s),b[1]+k*Math.sin(g+s)],c,w))};
const poly2=(S,P,f,s,w)=>pg(S,P,f,s,w);
/* pendents al costat del seu ràfec i paral·lels a ell: es prova el mig i els costats, per fora i per dins, fins que no en trepitja cap altre */
function eaveL(ctx,L,map){const Q=[],G=L.map(o=>o.sg.map(map)),ds=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t)};
 ctx.font='600 13px Inter,system-ui,sans-serif';L.forEach((o,i)=>{const[a,b]=G[i],w=ctx.measureText(o.t).width,l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,d=[(b[0]-a[0])/l,(b[1]-a[1])/l],m=map(o.sg[0]),q=map(o.ou),z=Math.hypot(q[0]-m[0],q[1]-m[1])||1,u=[(q[0]-m[0])/z,(q[1]-m[1])/z];let g=Math.atan2(d[1],d[0]);if(g>Math.PI/2-1e-6)g-=Math.PI;else if(g<=-Math.PI/2-1e-6)g+=Math.PI;
  let best=null;for(const sd of o.wl?[17]:[11,-12]){for(const t of[.5,.36,.64,.24,.76]){const c=[a[0]+(b[0]-a[0])*t+u[0]*sd,a[1]+(b[1]-a[1])*t+u[1]*sd],K=[-1,0,1].map(k=>[c[0]+d[0]*k*(w/2-5),c[1]+d[1]*k*(w/2-5)]);
   let r=0;K.forEach(k=>{Q.forEach(e=>{r=Math.min(r,Math.hypot(k[0]-e[0],k[1]-e[1])-15)});G.forEach((e,j)=>{if(j!==i)r=Math.min(r,ds(k,e[0],e[1])-8)})});if(!best||r>best.r+.01)best={r,c,K};if(r===0)break}if(best.r===0)break}
  Q.push(...best.K);ctx.save();ctx.translate(best.c[0],best.c[1]);ctx.rotate(g);label(ctx,0,0,o.t,o.c,'center');ctx.restore()});return Q}
/* noms dels punts: es prova al voltant de cada punt fins a trobar un lloc lliure de textos, de punts i, si pot ser, de línies (av:2 = només el seu lloc, av:3 = si no hi cap, no s'escriu) */
const AVC=[[9,-11,'left'],[-9,-11,'right'],[9,12,'left'],[-9,12,'right'],[0,-17,'center'],[0,18,'center'],[14,0,'left'],[-14,0,'right'],[18,-24,'left'],[-18,-24,'right'],[18,25,'left'],[-18,25,'right']];
const sgB=(a,b,B)=>{let t0=0,t1=1;const d=[b[0]-a[0],b[1]-a[1]];for(let k=0;k<2;k++){const lo=B[k]-a[k],hi=B[k+2]-a[k];if(Math.abs(d[k])<1e-9){if(lo>0||hi<0)return 0;continue}let u=lo/d[k],w=hi/d[k];if(u>w){const z=u;u=w;w=z}t0=Math.max(t0,u);t1=Math.min(t1,w);if(t0>t1)return 0}return 1};
function avL(ctx,S,map,BX){const LV=S.T.filter(o=>o.av);if(!LV.length)return;const bx=(x,y,w,al)=>{const l=al==='right'?x-w:al==='center'?x-w/2:x;return[l-2,y-8,l+w+2,y+8]},hit=(a,b)=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3],
    DT=S.D.map(o=>{const v=map(o.p);return[v[0]-o.r,v[1]-o.r,v[0]+o.r,v[1]+o.r]}),SG=S.L.map(o=>[map(o.a),map(o.b),o.w]);
  LV.forEach(o=>{let v=map(o.p);const w=ctx.measureText(o.t).width,v0=v;let b=null;
    (o.cs||(o.av===2?[[o.o[0],o.o[1],o.al||'left']]:o.av===3?AVC.slice(0,8):AVC)).forEach((c,j)=>{if(b&&!b.s)return;v=c[3]?map(c[3]):v0;const B=bx(v[0]+c[0],v[1]+c[1],w,c[2]);let s=o.av!==2&&j>7?6:0;BX.forEach(q=>{if(hit(B,q))s+=100});if(S.W&&(B[0]<0||B[2]>S.W))s+=100;if(o.av!==2&&!o.cs){DT.forEach(q=>{if(hit(B,q))s+=60});SG.forEach(q=>{if(sgB(q[0],q[1],B))s+=q[2]})}if(!b||s<b.s)b={s,c,B,j,v}});v=b.v;
    if((o.av===2&&b.s)||(o.av===3&&b.s>=60))return;BX.push(b.B);if(!o.cs&&o.av!==2&&b.j>7){ctx.beginPath();ctx.moveTo(v[0]+b.c[0]*.25,v[1]+b.c[1]*.25);ctx.lineTo(v[0]+b.c[0]*.85,v[1]+b.c[1]*.62);ctx.strokeStyle=A(o.c||C.ink,.6);ctx.lineWidth=1;ctx.stroke()}label(ctx,v[0]+b.c[0],v[1]+b.c[1],o.t,o.c||C.ink,b.c[2])})}
function label(ctx,x,y,t,c,al){ctx.font='600 13px Inter,system-ui,sans-serif';ctx.textAlign=al||'left';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle=C.panel;ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}
function paint(ctx,S,map,sort){
  ctx.lineJoin='round';ctx.lineCap='round';
  const dp=o=>{const q=o.q;ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();if(o.f){ctx.fillStyle=o.f;ctx.fill()}if(o.s){ctx.strokeStyle=o.s;ctx.lineWidth=o.w;ctx.stroke()}};
  const dl=o=>{const a=map(o.a),b=map(o.b);ctx.setLineDash(o.d?(o.d==='dot'?[1.5,4.5]:[7,5]):[]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=o.c;ctx.lineWidth=o.w;ctx.stroke();ctx.setLineDash([])};
  S.U.forEach(o=>{o.q=o.p.map(map);dp(o)});
  S.L.filter(o=>o.u).forEach(dl);
  const P=S.P.map(o=>{o.q=o.p.map(map);o.z=o.q.reduce((s,v)=>s+v[2],0)/o.q.length;return o});
  if(sort)P.sort((a,b)=>a.z-b.z);
  P.forEach(dp);
  S.L.filter(o=>!o.u).forEach(dl);
  S.D.forEach(o=>{const v=map(o.p);ctx.beginPath();ctx.arc(v[0],v[1],o.r,0,TAU);ctx.fillStyle=o.c;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=C.panel;ctx.stroke();if(o.t)label(ctx,v[0]+8,v[1]-9,o.t,o.c)});
  const BX=eaveL(ctx,S.T.filter(o=>o.sg),map).map(k=>[k[0]-15,k[1]-9,k[0]+15,k[1]+9]);
  S.T.forEach(o=>{if(o.sg||o.av)return;const v=map(o.p),x=v[0]+(o.o?o.o[0]:0),y=v[1]+(o.o?o.o[1]:0);label(ctx,x,y,o.t,o.c||C.ink,o.al);const w=ctx.measureText(o.t).width,l=o.al==='right'?x-w:o.al==='center'?x-w/2:x;BX.push([l-2,y-8,l+w+2,y+8])});
  avL(ctx,S,map,BX);
}
function prep(cv){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),W=Math.max(1,r.width),H=Math.max(1,r.height),w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const ctx=cv.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);return{ctx,W,H}}
const cam={yaw:-.6,pitch:.45,z:1};
function r3(cv,S,c,r){const{ctx,W,H}=prep(cv),cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),k=Math.min(W,H-30)/(2*r)*cam.z;
  paint(ctx,S,p=>{const x=p[0]-c[0],y=p[1]-c[1],z=p[2]-c[2],x1=x*cy-y*sy,y1=x*sy+y*cy;return[W/2+x1*k,H/2+14-(z*cp-y1*sp)*k,y1*cp+z*sp]},1)}
function r2(cv,S,b){const{ctx,W,H}=prep(cv),pad=26,tp=40,k=Math.min((W-2*pad)/(b[1]-b[0]),(H-pad-tp)/(b[3]-b[2])),ox=(W-(b[1]-b[0])*k)/2,oy=tp+(H-pad-tp+(b[3]-b[2])*k)/2;S.W=W;
  paint(ctx,S,p=>[ox+(p[0]-b[0])*k,oy-(p[1]-b[2])*k,0],0)}

