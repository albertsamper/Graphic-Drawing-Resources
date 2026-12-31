
{
const $=s=>document.querySelector(s);
const TAU=Math.PI*2,R=Math.PI/180;
const C={},CV=['bg','ink','mute','line','panel','hz','vt','acc','ht','obj','objd','sh','grid','f1','f2','f3','f4'];
const readC=()=>{const b=$('#cv');b.innerHTML=CV.map(v=>`<i style="color:var(--${v})"></i>`).join('');[...b.children].forEach((e,i)=>{C[CV[i]]=getComputedStyle(e).color})};
const nums=c=>(c.match(/[\d.]+/g)||[0,0,0]).map(Number);
const A=(c,a)=>{const m=nums(c);return `rgba(${m[0]},${m[1]},${m[2]},${a})`};
const mix=(a,b,t)=>{const x=nums(a),y=nums(b);return `rgb(${[0,1,2].map(i=>Math.round(x[i]+(y[i]-x[i])*t)).join(',')})`};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>mul(a,1/(len(a)||1));
const fmt=(n,d=2)=>n.toFixed(d).replace('.',',');
const area=P=>Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0))/2;

