
{
const $=s=>document.querySelector(s);
const TAU=Math.PI*2,R=Math.PI/180;
const C={},CV=['bg','ink','mute','line','panel','hz','vt','acc','gr','obj','objd','sh','grid','f1','f2','f3','f4'];
const readC=()=>{const b=$('#cv');b.innerHTML=CV.map(v=>`<i style="color:var(--${v})"></i>`).join('');[...b.children].forEach((e,i)=>{C[CV[i]]=getComputedStyle(e).color})};
const nums=c=>(c.match(/[\d.]+/g)||[0,0,0]).map(Number);
const A=(c,a)=>{const m=nums(c);return `rgba(${m[0]},${m[1]},${m[2]},${a})`};
const mix=(a,b,t)=>{const x=nums(a),y=nums(b);return `rgb(${[0,1,2].map(i=>Math.round(x[i]+(y[i]-x[i])*t)).join(',')})`};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>mul(a,1/(len(a)||1));
const fmt=(n,d=2)=>n.toFixed(d).replace('.',',');
const fl=L=>fmt(L,Math.abs(L-Math.round(L))<1e-9?0:Math.abs(L*2-Math.round(L*2))<1e-9?1:2);
const sub2=(a,b)=>[a[0]-b[0],a[1]-b[1]],d2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),nrm2=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]},add2=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul2=(a,k)=>[a[0]*k,a[1]*k];
const GC={},memo=(k,f)=>GC[k]||(GC[k]=f());
const rng=s=>{s=(Math.abs(s|0)%2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const LF=nrm([-.45,.75,.9]);
let TNT=null;/* color que distingeix un sòlid */
const tone=n=>{const d=dot(nrm(n),LF),c=d>0?mix(C.objd,C.obj,.3+.7*d):C.objd;return TNT?mix(c,TNT,.5):c};

