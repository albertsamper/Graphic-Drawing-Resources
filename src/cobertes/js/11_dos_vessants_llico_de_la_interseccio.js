/* ---------- dos vessants (lliçó de la intersecció) ---------- */
function twoP(v){return memo('2p'+v.th+'|'+v.a1+'|'+v.a2,()=>{const th=v.th*R,t=[Math.tan(v.a1*R),Math.tan(v.a2*R)],u=[[1,0],[Math.cos(th),Math.sin(th)]],n=[[0,1],[Math.sin(th),-Math.cos(th)]];
  const IH=H=>{const y=H/t[0];return[(H/t[1]+Math.cos(th)*y)/Math.sin(th),y]};
  let H=5*Math.min(t[0],t[1]),I=IH(H);const m=Math.hypot(I[0],I[1]);if(m>6.5){H*=6.5/m;I=IH(H)}
  const Lk=[0,1].map(k=>Math.max(0,dot2(I,u[k]))+1.8),hk=[0,1].map(k=>H/t[k]),Ek=[0,1].map(k=>mul2(u[k],Lk[k]));
  const F=[[[0,0],Ek[0],add2(Ek[0],mul2(n[0],hk[0])),I],[[0,0],I,add2(Ek[1],mul2(n[1],hk[1])),Ek[1]]];
  const e=[.25,.5,1,2,5,10].reduce((m,c)=>H/c>=3?c:m,.25);
  const rho=Math.atan2(-.852,.523)-th/2,co=Math.cos(rho),si=Math.sin(rho),rp=p=>[p[0]*co-p[1]*si,p[0]*si+p[1]*co,p[2]];
  return{th,t,u,n,H,I,F,e,lev:levs(e,H+1e-6),z:(k,p)=>t[k]*dot2(n[k],p),phi:Math.atan2(I[1],I[0]),Lk,hk,Ek,rp,RF:F.flat().map(p=>rp([p[0],p[1],0]))}})}
const rotS=(S,f)=>{S.P.forEach(o=>o.p=o.p.map(f));S.U.forEach(o=>o.p=o.p.map(f));S.L.forEach(o=>{o.a=f(o.a);o.b=f(o.b)});S.D.forEach(o=>o.p=f(o.p));S.T.forEach(o=>{o.p=f(o.p);if(o.sg){o.sg=o.sg.map(f);o.ou=f(o.ou)}})};

