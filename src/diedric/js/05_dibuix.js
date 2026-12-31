/* ---------- dibuix ---------- */
const DH=[0,0,1],DV=[0,-1,0],DP=[-1,0,0];
const pH=p=>[p[0],p[1],p[2]],pV=p=>[p[0],p[2],-p[1]];
const fH=p=>[p[0],p[1],0],fV=p=>[p[0],0,p[2]],fL=p=>[p[0],0,0];
const FC=n=>mix(C.panel,tone(n),.5);
const gln=(S,a,b,al=1,d='dot',w=1.1)=>ln(S,a,b,A(C.gr,.9*al),w,d);
const gpt=(S,p,al=1,t='',r=2.4)=>pt(S,p,A(C.gr,al),t,r);
const pip=(q,x,y)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
/* un punt queda amagat si el raig cap a l'observador (direcció d) troba una cara abans */
function mkOcc(F,d){const[e1,e2]=bas(d),G=F.filter(f=>Math.abs(dot(f.n,d))>1e-9).map(f=>{const q=f.p.map(p=>[dot(p,e1),dot(p,e2)]),xs=q.map(a=>a[0]),ys=q.map(a=>a[1]);return{f,q,bb:[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)],dn:dot(f.n,d)}});
  return p=>{const x=dot(p,e1),y=dot(p,e2);for(const g of G){if(x<g.bb[0]-1e-9||x>g.bb[1]+1e-9||y<g.bb[2]-1e-9||y>g.bb[3]+1e-9)continue;const s=dot(g.f.n,sub(g.f.p[0],p))/g.dn;if(s<=1e-6)continue;if(pip(g.q,x,y))return true}return false}}
function runs(oc,a,b,n=36){const st=[];for(let i=0;i<n;i++)st.push(oc(lerp(a,b,(i+.5)/n)));const R=[];let t0=0;
  for(let i=1;i<n;i++)if(st[i]!==st[i-1]){let lo=(i-.5)/n,hi=(i+.5)/n;for(let k=0;k<12;k++){const m=(lo+hi)/2;if(oc(lerp(a,b,m))===st[i-1])lo=m;else hi=m}const t=(lo+hi)/2;R.push([t0,t,st[i-1]]);t0=t}
  R.push([t0,1,st[n-1]]);return R}
function visE(B,key,d,E){B._v=B._v||{};if(!B._v[key]){const oc=mkOcc(B.F,d),R=[];(E||(B.Es?B.E.concat(silE(B,d)):B.E)).forEach(e=>runs(oc,e.a,e.b).forEach(([t0,t1,h])=>{if(t1-t0>1e-4)R.push([lerp(e.a,e.b,t0),lerp(e.a,e.b,t1),h])}));B._v[key]=R}return B._v[key]}
/* sòlid en projecció horitzontal i vertical (i perfil, si cal): cares vistes acolorides, arestes vistes contínues i amagades discontínues */
function sol2(S,B,o={}){const al=o.a==null?1:o.a,V=[['H',DH,pH,f=>f.n[2]>1e-6],['V',DV,pV,f=>f.n[1]<-1e-6]].concat(o.P?[['P',DP,o.P,f=>f.n[0]<-1e-6]]:[]).filter(x=>(o.vw||'HVP').includes(x[0]));
  V.forEach(([k,d,pj,vis])=>{if(o.fill!==false)B.F.forEach(f=>{if(vis(f))pg(S,f.p.map(pj),A(FC(f.n),al),null)});const R=visE(B,k,d);
    if(o.hid!==false)R.forEach(([p,q,h])=>{if(h)ln(S,pj(p),pj(q),A(C.ink,.55*al),1.05,1)});R.forEach(([p,q,h])=>{if(!h)ln(S,pj(p),pj(q),A(C.ink,al),1.8)})})}
/* sòlid a l'espai: la visibilitat es calcula des del punt de vista actual */
function sol3(S,B,o={}){const al=o.a==null?1:o.a,cd=camD();if(B.Es){B.K=B.K||cells(B.F);B.K.forEach(f=>{if(dot(f.n,cd)>0)pg(S,f.p,al<1?A(tone(f.n),al):tone(f.n),null)})}else B.F.forEach(f=>pg(S,f.p,al<1?A(tone(f.n),al):tone(f.n),null));const oc=mkOcc(B.F,cd);
  (B.Es?B.E.concat(silE(B,cd)):B.E).forEach(e=>runs(oc,e.a,e.b,24).forEach(([t0,t1,h])=>{const p=lerp(e.a,e.b,t0),q=lerp(e.a,e.b,t1);if(h)ln(S,p,q,A(C.ink,.3*al),1,1);else ln(S,p,q,A(C.ink,al),1.7)}));
  if(o.pr!==false)[[fH,[0,0,1]],[fV,[0,-1,0]]].forEach(([f,d])=>B.E.concat(silE(B,d)).forEach(e=>ln(S,f(e.a),f(e.b),A(C.ink,.42*al),1,0,1)))}
const camD=()=>[Math.sin(cam.yaw)*Math.cos(cam.pitch),-Math.cos(cam.yaw)*Math.cos(cam.pitch),Math.sin(cam.pitch)];
/* plans de projecció a l'espai */
function planes3(S,b){const yb=b.Ab==null?0:b.Ab,zb=b.Zb==null?0:b.Zb;
  pg(S,[[b.x0,0,-zb],[b.x1,0,-zb],[b.x1,0,b.Z],[b.x0,0,b.Z]],A(mix(C.panel,C.hz,.3),.4),A(C.hz,.45),1,1);
  pg(S,[[b.x0,-b.A,0],[b.x1,-b.A,0],[b.x1,yb,0],[b.x0,yb,0]],A(mix(C.panel,C.mute,.35),.4),A(C.mute,.45),1,1);
  ln(S,[b.x0,0,0],[b.x1,0,0],A(C.mute,.6),1,0,1);tx(S,[b.x0,0,b.Z],'PV',C.hz,[6,12]);tx(S,[b.x0,-b.A,0],'PH',C.mute,[6,-10])}
function box(P,m=1.2,o={}){const xs=P.map(p=>p[0]),A0=Math.max(2,...P.map(p=>-p[1])),Z0=Math.max(2,...P.map(p=>p[2]));return{x0:Math.min(...xs)-m-(o.l||0),x1:Math.max(...xs)+m+(o.r||0),A:A0+m,Z:Z0+m,...o}}
/* LT en el dibuix, amb els dos traços que indiquen el semiplà de davant */
function lt2(S,x0,x1,nm='LT'){ln(S,[x0,0],[x1,0],C.ink,1.8);const k=Math.min(.6,(x1-x0)*.06);ln(S,[x0,-.14],[x0+k,-.14],C.ink,1.4);ln(S,[x1-k,-.14],[x1,-.14],C.ink,1.4);tx(S,[x1,0],nm,C.ink,[8,0])}
/* punt amb les dues projeccions i la línia de referència */
function lab2(S,p,n,c=C.ink,r=3.2,ref=1){if(ref)gln(S,pH(p),pV(p),.8);pt(S,pH(p),c,n?n+'₁':'',r);pt(S,pV(p),c,n?n+'₂':'',r)}
function proj3(S,p,n,c=C.ink,al=1){const h=fH(p),v=fV(p),l=fL(p);gln(S,p,h,al);gln(S,p,v,al);gln(S,h,l,.6*al);gln(S,v,l,.6*al);pt(S,p,c,n||'',3.6);pt(S,h,c,n?n+'₁':'',2.6);pt(S,v,c,n?n+'₂':'',2.6)}
const ray2=(p,d,r)=>{let t=1e9;if(d[0]>1e-9)t=Math.min(t,(r[1]-p[0])/d[0]);if(d[0]<-1e-9)t=Math.min(t,(r[0]-p[0])/d[0]);if(d[1]>1e-9)t=Math.min(t,(r[3]-p[1])/d[1]);if(d[1]<-1e-9)t=Math.min(t,(r[2]-p[1])/d[1]);return t>1e8?p:[p[0]+d[0]*t,p[1]+d[1]*t]};
/* traces d'un pla: α₁ (horitzontal, blava) i α₂ (vertical, vermella) */
function trE(pl,b){return{a:ray2([pl.o[0],0],[pl.u1[0],pl.u1[1]],[b.x0,b.x1,-b.A,0]),v:ray2([pl.o[0],0],[pl.v2[0],pl.v2[2]],[b.x0,b.x1,0,b.Z])}}
function tr2(S,pl,b,nm='α',al=1){const t=trE(pl,b),o=[pl.o[0],0];ln(S,o,t.a,A(C.hz,al),2);ln(S,o,t.v,A(C.vt,al),2);tx(S,t.a,nm+'₁',A(C.hz,al),[4,12]);tx(S,t.v,nm+'₂',A(C.vt,al),[6,-6])}
function tr3(S,pl,b,nm='α',fc,al=1){const t=trE(pl,b),o=pl.o,a3=[t.a[0],t.a[1],0],v3=[t.v[0],0,t.v[1]],q=plQ(pl,b);if(q.length>=3)pg(S,q,A(fc||C.acc,.16*al),A(fc||C.acc,.35*al),1,2);
  ln(S,o,a3,A(C.hz,al),2.2);ln(S,o,v3,A(C.vt,al),2.2);tx(S,a3,nm+'₁',A(C.hz,al),[4,12]);tx(S,v3,nm+'₂',A(C.vt,al),[6,-6])}
/* part del pla al primer quadrant (fa de pantalla per a la visibilitat) */
function plQ(pl,b){const K=80,P=[[-K,-K],[K,-K],[K,K],[-K,K]].map(([s,t])=>add(pl.o,add(mul(pl.u1,s),mul(pl.m,t))));
  return clipC(P,[{n:[0,1,0],d:0},{n:[0,0,-1],d:0},{n:[-1,0,0],d:-b.x0},{n:[1,0,0],d:b.x1},{n:[0,-1,0],d:b.A},{n:[0,0,1],d:b.Z}])}
const plF=(pl,b)=>{const q=plQ(pl,b);return q.length>=3?[{p:q,n:pl.n},{p:q.slice().reverse(),n:mul(pl.n,-1)}]:[]};
/* recta: tram vist (contínu) i amagat (discontinu) en una projecció */
function line2(S,a,b,F,key,c,w=1.9){const d=key==='H'?DH:DV,pj=key==='H'?pH:pV,oc=mkOcc(F,d);runs(oc,a,b,40).forEach(([t0,t1,h])=>{const p=lerp(a,b,t0),q=lerp(a,b,t1);ln(S,pj(p),pj(q),h?A(c,.6):c,h?1.1:w,h?1:0)})}
function line3(S,a,b,F,c,w=2){const oc=mkOcc(F,camD());runs(oc,a,b,30).forEach(([t0,t1,h])=>{const p=lerp(a,b,t0),q=lerp(a,b,t1);ln(S,p,q,h?A(c,.45):c,h?1.1:w,h?1:0)})}
function arc2(S,c,r,a0,a1,col,w=1.1,d='dot'){const n=Math.max(6,Math.ceil(Math.abs(a1-a0)/.12));let p=[c[0]+r*Math.cos(a0),c[1]+r*Math.sin(a0)];for(let i=1;i<=n;i++){const a=a0+(a1-a0)*i/n,q=[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)];ln(S,p,q,col,w,d);p=q}}
const ang2=(c,p)=>Math.atan2(p[1]-c[1],p[0]-c[0]);
/* construcció per trobar on una aresta talla un pla (en verd); torna el punt o null */
function pierceC(S,a,b,pl,al=1){const d=sub(b,a),dn=dot(pl.n,d);if(Math.abs(dn)<1e-12)return null;const t=(pl.d-dot(pl.n,a))/dn;if(t<-1e-9||t>1+1e-9)return null;const I=add(a,mul(d,t));
  if(Math.abs(pl.n[2])<1e-9||Math.abs(pl.n[1])<1e-9){gln(S,pH(I),pV(I),al);return I}
  if(Math.hypot(d[0],d[1])<1e-9){const u=pl.u1,s=-a[1]/u[1],x=a[0]+u[0]*s,z=(x-pl.o[0])/pl.v2[0]*pl.v2[2];
    gln(S,pH(a),[x,0],al,1);gln(S,[x,0],[x,z],al);gln(S,[x,z],pV(I),al,1);gpt(S,[x,z],al,'',2);gpt(S,[x,0],al,'',2);return I}
  if(Math.abs(d[2])<1e-9){const z=a[2],x=pl.o[0]+z/pl.v2[2]*pl.v2[0];gln(S,[x,z],[x,0],al);gln(S,[x,0],pH(I),al,1);gpt(S,[x,z],al,'',2);gpt(S,[x,0],al,'',2);gln(S,pH(I),pV(I),al);return I}
  /* dos plans auxiliars possibles: el projectant vertical (β₁ = r₁) o el perpendicular al PV (β₂ = r₂); es tria el que dona la construcció més compacta */
  const X=auxLP(a,b,pl),ex=(...v)=>Math.max(...v.map(Math.abs));let cv=1e9,cf=1e9,F=null;
  if(X.H&&X.V&&X.V[2]>-1&&X.H[1]<1)cv=ex(X.xb-I[0],X.H[0]-I[0],X.H[1],X.V[2]);
  if(Math.abs(d[2])>1e-9&&Math.abs(pl.u1[0])>1e-9){const xh=a[0]-d[0]*a[2]/d[2],s=(xh-pl.o[0])/pl.u1[0],Vf=x2([a[0],a[2]],[d[0],d[2]],[pl.o[0],0],[pl.v2[0],pl.v2[2]]);if(Vf&&Vf[1]>-1&&pl.u1[1]*s<1){F={xh,hy:pl.u1[1]*s,Vf};cf=ex(xh-I[0],Vf[0]-I[0],F.hy,Vf[1])}}
  if(Math.min(cv,cf)<7){if(cv<=cf){gln(S,pH(a),[X.xb,0],al*.8,1);gln(S,[X.xb,0],[X.xb,X.V[2]],al);gln(S,pH(X.H),[X.xb,0],al,1);gln(S,[X.H[0],0],[X.xb,X.V[2]],al,1);gln(S,pH(X.H),[X.H[0],0],al);gpt(S,pH(X.H),al,'',2);gpt(S,[X.xb,X.V[2]],al,'',2)}
    else{gln(S,pV(a),[F.xh,0],al*.8,1);gln(S,pV(a),F.Vf,al*.8,1);gln(S,[F.xh,0],[F.xh,F.hy],al);gln(S,[F.xh,F.hy],[F.Vf[0],0],al,1);gln(S,[F.xh,0],F.Vf,al,1);gln(S,F.Vf,[F.Vf[0],0],al);gpt(S,[F.xh,F.hy],al,'',2);gpt(S,F.Vf,al,'',2)}}
  gln(S,pH(I),pV(I),al);return I}

