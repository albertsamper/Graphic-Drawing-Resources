/* ---------- escena i pintura: polígons amb ombres sobreposades ---------- */
const sc=()=>({U:[],P:[],O:[],L:[],D:[],T:[]});
const pg=(S,p,f,s,w=1,u)=>{const o={p,f,s,w};(u===1?S.U:u===2?S.O:S.P).push(o);return o};
const ln=(S,a,b,c,w=1.5,d,u)=>S.L.push({a,b,c,w,d,u});
const pt=(S,p,c,t,r=4.5)=>S.D.push({p,c,t,r});
const tx=(S,p,t,c,o,al)=>S.T.push({p,t,c,o,al});
function label(ctx,x,y,t,c,al){ctx.font='600 13px Inter,system-ui,sans-serif';ctx.textAlign=al||'left';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle=C.panel;ctx.strokeText(t,x,y);ctx.fillStyle=c;ctx.fillText(t,x,y)}
function paint(ctx,S,map,sort){
  ctx.lineJoin='round';ctx.lineCap='round';
  const path=q=>{ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath()};
  const dp=o=>{const q=o.q;
    if(o.f){path(q);ctx.fillStyle=o.f;ctx.fill();ctx.strokeStyle=o.f;ctx.lineWidth=.8;ctx.stroke()}
    if(o.ov)o.ov.forEach(s=>{if(s.l){const a=map(s.l[0]),b=map(s.l[1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=s.f;ctx.lineWidth=s.w||3;ctx.stroke()}else{const sq=s.p.map(map);path(sq);ctx.fillStyle=s.f;ctx.fill();ctx.strokeStyle=s.f;ctx.lineWidth=.8;ctx.stroke();if(s.h)hatch(sq)}});
    if(o.el){ctx.strokeStyle=o.s;ctx.lineWidth=o.w;o.el.forEach(l=>{const a=map(l[0]),b=map(l[1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()})}else if(o.s){path(q);ctx.strokeStyle=o.s;ctx.lineWidth=o.w;ctx.stroke()}};
  const hatch=q=>{const xs=q.map(v=>v[0]),ys=q.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);ctx.save();path(q);ctx.clip();ctx.beginPath();for(let k=Math.ceil((x0+y0)/7)*7;k<x1+y1;k+=7){ctx.moveTo(k-y1,y1);ctx.lineTo(k-y0,y0)}ctx.strokeStyle=A(C.panel,.55);ctx.lineWidth=1.1;ctx.stroke();ctx.restore()};
  const dl=o=>{const a=map(o.a),b=map(o.b);ctx.setLineDash(o.d?(o.d==='dot'?[1.5,4.5]:[7,5]):[]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=o.c;ctx.lineWidth=o.w;ctx.stroke();ctx.setLineDash([])};
  S.U.forEach(o=>{o.q=o.p.map(map);dp(o)});
  S.L.filter(o=>o.u).forEach(dl);
  const P=S.P.map(o=>{o.q=o.p.map(map);o.z=o.q.reduce((s,v)=>s+v[2],0)/o.q.length;return o});
  if(sort)P.sort((a,b)=>((a.rk||0)-(b.rk||0))||a.z-b.z);
  P.forEach(dp);
  S.O.forEach(o=>{o.q=o.p.map(map);dp(o)});
  S.L.filter(o=>!o.u).forEach(dl);
  S.D.forEach(o=>{const v=map(o.p);ctx.beginPath();ctx.arc(v[0],v[1],o.r,0,TAU);ctx.fillStyle=o.c;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=C.panel;ctx.stroke();if(o.t)label(ctx,v[0]+8,v[1]-10,o.t,o.c)});
  S.T.forEach(o=>{const v=map(o.p);label(ctx,v[0]+(o.o?o.o[0]:0),v[1]+(o.o?o.o[1]:0),o.t,o.c||C.ink,o.al)});
}
function prep(cv){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),W=Math.max(1,r.width),H=Math.max(1,r.height),w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const ctx=cv.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,W,H);return{ctx,W,H}}
const cam={yaw:-.6,pitch:.35,z:1};
function r3(cv,S,c,r){const{ctx,W,H}=prep(cv),cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),k=Math.min(W,H-30)/(2*r)*cam.z;
  paint(ctx,S,p=>{const x=p[0]-c[0],y=p[1]-c[1],z=p[2]-c[2],x1=x*cy-y*sy,y1=x*sy+y*cy;return[W/2+x1*k,H/2+14-(z*cp-y1*sp)*k,y1*cp+z*sp]},1)}
const v2={z:1,x:0,y:0};
function r2(cv,S,b){const{ctx,W,H}=prep(cv),pad=26,tp=40,k=Math.min((W-2*pad)/(b[1]-b[0]),(H-pad-tp)/(b[3]-b[2])),ox=(W-(b[1]-b[0])*k)/2,oy=tp+(H-pad-tp+(b[3]-b[2])*k)/2,cx=W/2,cy=H/2;
  paint(ctx,S,p=>[cx+(ox+(p[0]-b[0])*k-cx)*v2.z+v2.x,cy+(oy-(p[1]-b[2])*k-cy)*v2.z+v2.y,p[2]||0],S.srt)}
const flipS=S=>{const f=p=>[p[0],-p[1],p[2]];[S.P,S.U,S.O].forEach(L=>L.forEach(o=>{o.p=o.p.map(f);if(o.el)o.el=o.el.map(l=>l.map(f));if(o.ov)o.ov.forEach(s=>{if(s.p)s.p=s.p.map(f);if(s.l)s.l=s.l.map(f)})}));S.L.forEach(o=>{o.a=f(o.a);o.b=f(o.b)});S.D.forEach(o=>o.p=f(o.p));S.T.forEach(o=>o.p=f(o.p))};
const fitS=S=>{const P=[...S.P,...S.U,...S.O].flatMap(o=>o.p).concat(S.L.flatMap(o=>[o.a,o.b]),S.D.map(o=>o.p));const mn=[0,1,2].map(i=>Math.min(...P.map(p=>p[i]))),mx=[0,1,2].map(i=>Math.max(...P.map(p=>p[i])));return[[0,1,2].map(i=>(mn[i]+mx[i])/2),.5*Math.hypot(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2])*.8]};
const fin3=S=>{flipS(S);return fitS(S)};
const bnd=(S,pad=.8)=>{const P=[...S.U,...S.P,...S.O].flatMap(o=>o.p).concat(S.L.flatMap(o=>[o.a,o.b]),S.D.map(o=>o.p),S.T.map(o=>o.p));const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);return[Math.min(...xs)-pad,Math.max(...xs)+pad*2,Math.min(...ys)-pad,Math.max(...ys)+pad]};

