/* ---------- vistes (sistema europeu): projecció horitzontal a sota de la projecció vertical; perfil esquerre a la dreta de la projecció vertical, perfil dret a l'esquerra ---------- */
const VG=1;
const VMP={P:()=>p=>[p[0],p[1]],A:m=>p=>[p[0],m.b+VG+p[2]],E:m=>p=>[m.a+VG+m.b-p[1],m.b+VG+p[2]],D:m=>p=>[-VG-m.b+p[1],m.b+VG+p[2]]};
const VDR={P:[0,0,1],A:[0,-1,0],E:[-1,0,0],D:[1,0,0]},VCL=k=>k==='P'?C.hz:k==='A'?C.vt:C.f3;
const VLB={P:'Projecció horitzontal',A:'Projecció vertical',E:'Perfil esquerre',D:'Perfil dret'};
/* línies d'una vista amb una transformació f de l'espai al dibuix (o a una cara de la capsa) */
function vwL(S,B,k,f,o={}){const d=VDR[k],c=VCL(k),al=o.a==null?1:o.a,u=o.u;if(o.fill!==0&&!(o.nc&&B.arcs.some(a=>a.ax===2)))B.F.forEach(q=>{if(dot(q.n,d)>1e-6)pg(S,q.p.map(f),o.pu===2?A(c,(o.fa||.12)*al):mix(C.panel,c,(o.fa||.12)*al+(o.bk||0)),null,1,o.pu==null?1:o.pu)});
  const R0=o.nc?visC(B,'v'+k,d).filter(r=>r[3]==null&&!B.arcs.some(a=>a.ax===2&&Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])<.21*a.r&&[r[0],r[1]].every(p=>Math.abs(len(arW(a,p))-a.r)<.01*a.r))):visC(B,'v'+k,d);R0.forEach(([p,q,h,cv])=>{if(h&&o.hid!==0)hdl(S,f(p),f(q),A(o.ink?C.ink:c,.6*al),1.05,cv,u)});R0.forEach(([p,q,h])=>{if(!h)ln(S,f(p),f(q),A(o.ink?C.ink:c,al),o.w||1.9,0,u)})}
function vws(S,m,T,o={}){(o.v||['P','A',T.sd]).forEach(k=>{const f=VMP[k](m);vwL(S,m,k,f,{ink:1,...o});if(o.lb!==0){const p=k==='P'?[m.a/2,0]:k==='A'?[m.a/2,m.b+VG+m.h]:[k==='E'?m.a+VG+m.b/2:-VG-m.b/2,m.b+VG+m.h];tx(S,p,VLB[k],VCL(k),[0,k==='P'?14:-12],'center')}})}
function arw(S,a,b,c,w=1.4,h=.16){ln(S,a,b,c,w);const u=nrm2(sub2(b,a)),n=[-u[1],u[0]];[1,-1].forEach(s=>ln(S,b,add2(b,add2(mul2(u,-h),mul2(n,s*h*.45))),c,w))}
/* eixos X i Y de la projecció horitzontal: surten sempre del punt p; si l'enunciat no en dona cap, de la cantonada de l'origen */
function vAx(S,m){const p=m.p0||[m.a,m.b,0],o=[p[0],p[1]],L=1.1,dt=p[0]>m.a/2,fr=p[1]<m.b/2;arw(S,o,[o[0]-L,o[1]],C.gr,1.9,.2);arw(S,o,[o[0],o[1]-L],C.gr,1.9,.2);tx(S,[o[0]-L,o[1]],'X',C.gr,[0,fr?11:-10],'center');tx(S,[o[0],o[1]-L],'Y',C.gr,[dt?7:-7,2],dt?'left':'right')}
/* símbol de la terna: eixos amb el coeficient entre parèntesis i, si cal, els angles */
function trn(S,T,c,r,o={}){[['X',T.ex,0,T.k[0]],['Y',T.ey,1,T.k[1]],['Z',T.ez,2,T.k[2]]].forEach(([n,e,i,k])=>{const u=nrm2(e),b=add2(c,mul2(u,r));arw(S,c,b,C.gr,2,.18);tx(S,b,n+' ('+kTx(k)+')',C.gr,[u[0]*13,-u[1]*13],u[0]<-.3?'right':u[0]>.3?'left':'center')});
  const az=90,ax=180+T.gx,ay=-T.gy,dn=o.d5&&T.id.startsWith('din');if(o.an&&!(dn&&o.an===1)){const mk=(a,b,rr,t)=>{arc2(S,c,rr,a*R,b*R,A(C.mute,.95),1.1,0);const q=add2(c,mul2(dir2((a+b)/2),rr+.12)),x=Math.cos((a+b)/2*R);tx(S,q,t,C.mute,[x*6,0],x>.3?'left':x<-.3?'right':'center')},g=t=>fmt(t,Math.abs(t-Math.round(t))<1e-6?0:1)+'°';
    mk(az,ax,r*.42,g(ax-az));if(T.gy>90)mk(ax,360+ay,r*.6,g(360+ay-ax));else mk(ay,az,r*.34,g(az-ay));if(o.an===2&&T.gy<=90){const xy=360+ay-ax;mk(ax,ax+xy,r*.5,g(xy))}}
  /* construcció de la DIN 5 amb tres mides: 1a, 1a i 1,5a */
  if(o.d5&&T.id.startsWith('din')){const a=r*(o.an===2?.86:.62),e1=T.id==='din'?T.ex:T.ey,p=add2(c,mul2(nrm2(e1),a)),q=add2(c,[0,a]);ln(S,p,q,A(C.mute,.9),1.1,1);const m2=mul2(add2(p,q),.5);tx(S,m2,'1,5a',C.mute,[T.id==='din'?-6:6,-6],T.id==='din'?'right':'left');tx(S,mul2(add2(c,q),.5),'1a',C.mute,[T.id==='din'?7:-7,0],T.id==='din'?'left':'right');tx(S,mul2(add2(c,p),.5),'1a',C.mute,[0,11],'center');
    }}
/* el·lipse (o cercle) de centre c i semidiàmetres conjugats u i v, en 2D o en 3D */
function elp(S,f,c,u,v,col,w=2,d=0,t0=0,t1=1,ly){const n=Math.max(8,Math.round(72*(t1-t0)));let q=null;for(let i=0;i<=n;i++){const t=(t0+(t1-t0)*i/n)*TAU,p=f(add(c,add(mul(u,Math.cos(t)),mul(v,Math.sin(t)))));if(q&&!(d&&i%2))ln(S,q,p,col,w,0,ly);q=p}}
