/* ---------- la càmera de fotos ---------- */
const PHB=[[-13,0,0,-5,8,9],[-12,10,0,-5,18,14],[-13,20,0,-5,30,7],[-12,32,0,-5,42,16],[5,2,0,12,10,6],[5,12,0,11,22,18],[5,24,0,12,32,10],[5,34,0,11,44,13],[-15,52,0,15,58,11]];
const boxF=b=>{const[x0,y0,z0,x1,y1,z1]=b;return[{p:[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],n:[0,-1,0]},{p:[[x1,y1,z0],[x0,y1,z0],[x0,y1,z1],[x1,y1,z1]],n:[0,1,0]},{p:[[x0,y1,z0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1]],n:[-1,0,0]},{p:[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],n:[1,0,0]},{p:[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],n:[0,0,1]}]};
function camK(v){const y=v.yw*R,p=v.pt*R,w=[Math.sin(y)*Math.cos(p),Math.cos(y)*Math.cos(p),Math.sin(p)],r=[Math.cos(y),-Math.sin(y),0];return{V:[0,-12,1.6],w,r,u:cross(r,w),f:v.f}}
const camC=(K,p)=>{const q=sub(p,K.V);return[dot(q,K.r),dot(q,K.u),dot(q,K.w)]};
const clipZn=(P,z=.2)=>{const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],ia=a[2]>=z,ib=b[2]>=z;if(ia)o.push(a);if(ia!==ib){const t=(z-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z])}});return o};
const clipR=(P,b)=>{let o=P;[[0,b[0],1],[0,b[1],-1],[1,b[2],1],[1,b[3],-1]].forEach(([ax,v,s])=>{const I=o;o=[];I.forEach((a,i)=>{const c=I[(i+1)%I.length],ia=(a[ax]-v)*s>=0,ic=(c[ax]-v)*s>=0;if(ia)o.push(a);if(ia!==ic){const t=(v-a[ax])/(c[ax]-a[ax]);o.push([a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t,a[2]])}})});return o};
const clipS=(a,b,r)=>{let t0=0,t1=1;const dx=b[0]-a[0],dy=b[1]-a[1];for(const[p,q]of[[-dx,a[0]-r[0]],[dx,r[1]-a[0]],[-dy,a[1]-r[2]],[dy,r[3]-a[1]]]){if(Math.abs(p)<1e-12){if(q<0)return null}else{const t=q/p;if(p<0){if(t>t1)return null;if(t>t0)t0=t}else{if(t<t0)return null;if(t<t1)t1=t}}}return[[a[0]+dx*t0,a[1]+dy*t0],[a[0]+dx*t1,a[1]+dy*t1]]};
const camVP=(K,u)=>{const a=dot(u,K.w);return Math.abs(a)<1e-4?null:[K.f*dot(u,K.r)/a,K.f*dot(u,K.u)/a]};

