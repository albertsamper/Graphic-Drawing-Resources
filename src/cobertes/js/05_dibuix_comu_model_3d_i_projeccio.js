/* ---------- dibuix comú: model 3D i projecció horitzontal + projecció vertical ---------- */
function roof3(S,G,o){const st=o.st,hw=o.hw||0,hc=o.hc==null?1e9:o.hc,cl=CRC(),b=G.b,F=q=>[q[0],q[1],0],up=q=>[q[0],q[1],q[2]+hw];
  pg(S,[[b[0]-2,b[2]-2,0],[b[1]+2,b[2]-2,0],[b[1]+2,b[3]+2,0],[b[0]-2,b[3]+2,0]],A(C.ink,.05),0,1,1);
  if(hw)G.ev.forEach(e=>pg(S,[F(e.p),F(e.q),[e.q[0],e.q[1],hw],[e.p[0],e.p[1],hw]],e.tg?tone([-e.n[0],-e.n[1],0]):A(C.mute,.4),A(C.ink,.45),1));
  if(st<2){const c=mix(C.panel,C.f2,.45);G.R.forEach(r=>pg(S,r.t.map(F),c,c,.8,1))}
  else{G.R.forEach(r=>{const P=hc<1e9?clipZ(r.t,hc):r.t;if(P.length>2){const c=rcol(r);pg(S,P.map(up),c,c,.8)}});
    G.WF.forEach(f=>{const P=hc<1e9?clipZ(f.P,hc):f.P;if(P.length>2){const c=mix(C.panel,C.mute,.45);pg(S,P.map(up),c,c,.8)}})}
  G.ev.forEach(e=>ln(S,up(e.p),up(e.q),e.tg?C.ink:C.mute,e.tg?2:3));
  if(st===1)G.b1.forEach(e=>ln(S,F(e.p),F(e.q),cl[e.ty],2.4));
  if(st>=2){G.cr.forEach(e=>{const s=cutSeg(e,hc);if(s)ln(S,up(s[0]),up(s[1]),cl[e.ty],2.4)});if(hc<1e9)levSeg(G.R,[hc],(q,L)=>[q[0],q[1],L+hw]).forEach(s=>ln(S,s[0],s[1],C.ink,2.4,1))}
  if(o.ct&&st>=4)levSeg(G.R,levs(G.eq,G.hm),(q,L)=>[q[0],q[1],L+hw]).forEach(s=>ln(S,s[0],s[1],A(C.ink,.55),1.1));
  if(st===3&&o.k!=null)alt3(S,G,o.k,hw)}
const cen3=(G,z)=>[(G.b[0]+G.b[1])/2,(G.b[2]+G.b[3])/2,z],rad3=G=>Math.max(G.b[1]-G.b[0],G.b[3]-G.b[2])*.6+1;
function plan2(S,G,o){const st=o.st,b=G.b,cl=CRC(),hc=o.hc==null?1e9:o.hc,al=o.alz,dep=b[3]-b[2],Pq=al?q=>[q[0],-(q[1]-b[2])-2]:H2,full=st>=4,sN=st===3&&o.k!=null?nods(G)[o.k]:null;
  if(al){ln(S,[b[0]-.8,0],[b[1]+.8,0],C.ink,2);tx(S,[b[1]+.8,0],'LT',C.ink,[6,-12])}
  G.R.forEach(r=>{const c=full||(sN&&r.e===sN.e)?rcol(r):mix(C.panel,C.f2,.4);poly2(S,r.t.map(Pq),c,c,.8);if(!full&&st===2&&hc<1e9){const P=clipZ(r.t,hc);if(P.length>2){const c2=rcol(r);poly2(S,P.map(Pq),c2,c2,.6)}}});
  if((o.ct&&full)||sN)levSeg(sN?G.R.filter(r=>r.e===sN.e):G.R,levs(G.eq,G.hm),q=>Pq(q)).forEach(s=>ln(S,s[0],s[1],A(C.ink,sN?.7:.45),1));
  if(st===1){if(!G.uni)G.ev.forEach(e=>{if(!e.tg)return;const i=G.eq/e.tg,d=nrm2(sub2(e.q,e.p)),a=add2(add2(e.p,mul2(e.n,i)),mul2(d,-.5)),c=add2(add2(e.q,mul2(e.n,i)),mul2(d,.5));ln(S,Pq(a),Pq(c),A(C.ink,.6),1.1,1)});
    G.b1.forEach(e=>ln(S,Pq(e.p),Pq(e.q),cl[e.ty],2.4))}
  if(st>=2)G.cr.forEach(e=>{const s=cutSeg(e,hc);if(s)ln(S,Pq(s[0]),Pq(s[1]),sN?A(cl[e.ty],.7):cl[e.ty],sN?1.8:2.4)});
  if(st===2&&hc<1e9)levSeg(G.R,[hc],q=>Pq(q)).forEach(s=>ln(S,s[0],s[1],C.ink,2.4,1));
  G.ev.forEach(e=>{const a=Pq(e.p),q=Pq(e.q);if(e.tg){ln(S,a,q,C.ink,2.2);return}ln(S,a,q,C.mute,3.4);const d=nrm2(sub2(e.q,e.p)),L=d2(e.p,e.q);for(let s=.3;s<L;s+=.55){const p=add2(e.p,mul2(d,s));ln(S,Pq(p),Pq(add2(p,add2(mul2(e.n,-.32),mul2(d,.22)))),C.mute,1.2)}});
  if(o.lab)G.ev.forEach(e=>{if(G.uni&&e.tg)return;S.T.push({p:Pq([(e.p[0]+e.q[0])/2-e.n[0]*.45,(e.p[1]+e.q[1])/2-e.n[1]*.45]),t:e.lb,c:e.tg?C.ink:C.mute,al:'center',sg:[Pq(e.p),Pq(e.q)],ou:Pq([e.p[0]-e.n[0],e.p[1]-e.n[1]]),wl:!e.tg})});
  if(o.ar){const M=new Map();G.R.forEach(r=>{const a=Math.abs(sA(r.t)),c=[(r.t[0][0]+r.t[1][0]+r.t[2][0])/3,(r.t[0][1]+r.t[1][1]+r.t[2][1])/3];if(!M.has(r.e))M.set(r.e,{a:0,x:0,y:0,n:r.n});const m=M.get(r.e);m.a+=a;m.x+=c[0]*a;m.y+=c[1]*a});
    M.forEach(m=>{if(m.a<.6)return;const c=[m.x/m.a,m.y/m.a],k=Math.min(.8,Math.sqrt(m.a)/4);arr(S,Pq(add2(c,mul2(m.n,k))),Pq(add2(c,mul2(m.n,-k))),C.hz,1.8,.3)})}
  if(al&&full){alzT(G).forEach(s=>ln(S,[s.a[0],s.a[2]],[s.b[0],s.b[2]],s.v?(s.ty===3?C.mute:C.ink):A(C.ink,.5),s.v?2:1.2,s.v?0:1));
    const tp=G.cr.flatMap(e=>[e.p,e.q]).reduce((m,p)=>p[2]>m[2]?p:m,[0,0,0]);tx(S,[tp[0],tp[2]],'cota '+fmt(tp[2])+' m',C.mute,[8,-12])}
  if(al&&st>=3)S.T.push({p:[b[0]-.8,0],t:'proj. vertical',c:C.mute,av:3,cs:[[0,14,'left'],[0,14,'right',[b[1]+.8,0]],...(full?[]:[[0,-11,'left']])]});
  const mx=o.lab&&(!G.uni||G.wl)?Math.max(b[1]-b[0],b[3]-b[2])*.2:0;
  const xr=al&&st>=3&&o.k!=null?alt2(S,G,o.k,full,Pq,b[1]+mx+2.4):b[1]+1.8+mx;
  return al?[b[0]-1-mx,xr,-dep-2.6-mx*.3,Math.max(2,G.hm+.8)]:[b[0]-1.3,b[1]+1.3,-b[3]-1.3,-b[2]+1.3]}

