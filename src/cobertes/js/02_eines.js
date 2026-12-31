/* ---------- eines ---------- */
const GC={},memo=(k,f)=>GC[k]||(GC[k]=f());
const sub2=(a,b)=>[a[0]-b[0],a[1]-b[1]],dot2=(a,b)=>a[0]*b[0]+a[1]*b[1],d2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),nrm2=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]},add2=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul2=(a,k)=>[a[0]*k,a[1]*k];
const rng=s=>{s=(Math.abs(s|0)%2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const sA=P=>P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;
const H2=p=>[p[0],-p[1]];
const LF=nrm([-.45,.75,.9]);
const tone=(n,L=LF)=>{const d=dot(nrm(n),L);return d>0?mix(C.objd,C.obj,.3+.7*d):C.objd};
const CRC=()=>[C.vt,C.hz,C.acc,C.mute];
const fl=L=>fmt(L,Math.abs(L-Math.round(L))<1e-9?0:Math.abs(L*2-Math.round(L*2))<1e-9?1:2);
const deg=t=>Math.atan(t)/R;
const slopeTxt=t=>{const a=deg(t),p=t*100;return Math.abs(a-Math.round(a))<.005?Math.round(a)+'°':fl(Math.round(p*100)/100)+' %'};
const levs=(e,mx)=>{const o=[];for(let L=e;L<mx-1e-6;L+=e)o.push(L);return o};
const clipZ=(P,h)=>{const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],ia=a[2]<=h,ib=b[2]<=h;if(ia)o.push(a);if(ia!==ib){const t=(h-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,h])}});return o};
const cutSeg=(e,h)=>{const a=e.p,b=e.q;if(a[2]<=h+1e-9&&b[2]<=h+1e-9)return[a,b];if(a[2]>h&&b[2]>h)return null;const t=(h-a[2])/(b[2]-a[2]),m=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,h];return a[2]<=h?[a,m]:[m,b]};
function levSeg(R,Ls,f){const o=[];R.forEach(r=>{const z=r.t.map(q=>q[2]);Ls.forEach(L=>{const s=[];for(let k=0;k<3;k++){const a=r.t[k],b=r.t[(k+1)%3],za=z[k],zb=z[(k+1)%3];if((za<L)!==(zb<L)){const t=(L-za)/(zb-za);s.push(f([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],L))}}if(s.length===2)o.push(s)})});return o}
function mergeSeg(L){const M=new Map(),rk=x=>String(Math.round(x*1e4)/1e4+0);
  L.forEach(e=>{let d=nrm(sub(e.q,e.p));const f=Math.abs(d[0])>1e-9?d[0]:Math.abs(d[1])>1e-9?d[1]:d[2];if(f<0)d=mul(d,-1);const t0=dot(e.p,d),t1=dot(e.q,d),ft=sub(e.p,mul(d,t0)),k=e.ty+'|'+d.map(rk)+'|'+ft.map(rk);if(!M.has(k))M.set(k,{d,ft,ty:e.ty,s:[]});M.get(k).s.push([Math.min(t0,t1),Math.max(t0,t1)])});
  const o=[];M.forEach(g=>{g.s.sort((a,b)=>a[0]-b[0]);const run=[];g.s.forEach(s=>{const l=run[run.length-1];if(l&&s[0]<=l[1]+1e-6)l[1]=Math.max(l[1],s[1]);else run.push([s[0],s[1]])});run.forEach(r=>o.push({p:add(g.ft,mul(g.d,r[0])),q:add(g.ft,mul(g.d,r[1])),ty:g.ty}))});return o}

