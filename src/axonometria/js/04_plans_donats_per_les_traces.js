/* ---------- plans donats per les traces ---------- */
function plN(n,o){n=nrm(n);const d=dot(n,o);let u1=cross(n,[0,0,1]);u1=len(u1)<1e-9?[1,0,0]:nrm(u1);if(u1[1]>1e-9||(Math.abs(u1[1])<1e-9&&u1[0]<0))u1=mul(u1,-1);
  let v2=cross(n,[0,1,0]);v2=len(v2)<1e-9?[1,0,0]:nrm(v2);if(v2[2]<-1e-9||(Math.abs(v2[2])<1e-9&&v2[0]<0))v2=mul(v2,-1);
  let m=nrm(cross(n,u1));if(m[2]<0)m=mul(m,-1);let mh=[m[0],m[1],0];mh=len(mh)<1e-6?nrm(cross(u1,[0,0,1])):nrm(mh);if(mh[1]<-1e-9)mh=mul(mh,-1);
  const x0=Math.abs(n[0])>1e-9?d/n[0]:0,pl={n,d,o:[x0,0,0],u1,v2,m,mh};const ph=Math.acos(Math.max(-1,Math.min(1,dot(m,mh))));
  /* el pla s'abat cap endavant: la part alta cau davant de la charnera */
  const a=Math.PI-ph,t=rotAx(add(pl.o,m),pl.o,u1,a);pl.ab=dot(sub(t,pl.o),mh)<-.99?a:-a;pl.ph=ph/R;return pl}
/* pla per un punt de la LT (x0): angle de la traça horitzontal amb la LT (th) i pendent (ph) */
function PLA(x0,th,ph){const t=th*R,f=ph*R,u=[Math.cos(t),-Math.sin(t),0],s=Math.cos(t)>=-1e-9?1:-1,m=[s*Math.sin(t)*Math.cos(f),s*Math.cos(t)*Math.cos(f),Math.sin(f)];return plN(cross(u,m),[x0,0,0])}
/* pla perpendicular al PV (de cantell): passa per (x, 0, z) i la traça vertical forma l'angle ang amb la LT */
const PLC=(x,z,ang)=>plN([-Math.sin(ang*R),0,Math.cos(ang*R)],[x,0,z]);
const ABT=(p,pl,k=1)=>rotAx(p,pl.o,pl.u1,pl.ab*k);
const DAB=p=>p;
const UAB=(p,pl)=>rotAx(p,pl.o,pl.u1,-pl.ab);
/* recta i pla: punt d'intersecció i pla auxiliar projectant vertical (que conté la recta) */
function auxLP(a,b,pl){const d=sub(b,a),dn=dot(pl.n,d),I=Math.abs(dn)<1e-12?null:add(a,mul(d,(pl.d-dot(pl.n,a))/dn));
  if(Math.abs(d[1])<1e-9||Math.hypot(d[0],d[1])<1e-9)return{I};const xb=a[0]+d[0]*(-a[1]/d[1]),H=x2([a[0],a[1]],[d[0],d[1]],[pl.o[0],0],[pl.u1[0],pl.u1[1]]);
  const V=Math.abs(pl.v2[0])<1e-9?null:[xb,0,(xb-pl.o[0])/pl.v2[0]*pl.v2[2]];return{I,xb,H:H?[H[0],H[1],0]:null,V}}
